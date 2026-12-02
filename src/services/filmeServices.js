import prisma from '../config/prisma.js'

const toDTO = (item) => {
  if (!item) return null
  return {
    id: item.id,
    titulo: item.titulo,
    genero: item.genero,
    ano: item.ano,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt
  }
}

export const listarFilmes = async (query = {}) => {
  const page = Math.max(1, Number(query.page) || 1)
  const limit = Math.max(1, Number(query.limit) || 10)
  const skip = (page - 1) * limit
  const search = query.q?.trim() || ''

  const where = {
    deletedAt: null,
    ...(search && {
      OR: [
        { titulo: { contains: search, mode: 'insensitive' } },
        { genero: { contains: search, mode: 'insensitive' } }
      ]
    })
  }

  let orderBy = { createdAt: 'desc' }
  if (query.sort) {
    const isDesc = query.sort.startsWith('-')
    const field = isDesc ? query.sort.slice(1) : query.sort
    if (['titulo', 'genero', 'ano', 'createdAt'].includes(field)) {
      orderBy = { [field]: isDesc ? 'desc' : 'asc' }
    }
  }

  const [total, items] = await Promise.all([
    prisma.filme.count({ where }),
    prisma.filme.findMany({ where, skip, take: limit, orderBy })
  ])

  return {
    data: items.map(toDTO),
    meta: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1
    }
  }
}

export const buscarFilmePorId = async (id) => {
  const filme = await prisma.filme.findFirst({
    where: { id, deletedAt: null }
  })

  if (!filme) {
    const err = new Error('Filme não encontrado.')
    err.status = 404
    err.type = 'NOT_FOUND'
    throw err
  }

  return toDTO(filme)
}

export const criarFilme = async (payload) => {
  const filme = await prisma.filme.create({ data: payload })
  return toDTO(filme)
}

export const atualizarFilme = async (id, payload) => {
  await buscarFilmePorId(id)

  const atualizado = await prisma.filme.update({
    where: { id },
    data: payload
  })

  return toDTO(atualizado)
}

export const removerFilme = async (id) => {
  await buscarFilmePorId(id)

  await prisma.filme.update({
    where: { id },
    data: { deletedAt: new Date() }
  })
}