import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const app = express()

// Libera CORS para o front-end (localhost:5173) e habilita parsing de JSON
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

// LISTAR (GET /api/v1/filmes com suporte a busca e paginação)
app.get('/api/v1/filmes', async (req, res) => {
  try {
    const { q, page = 1, limit = 10 } = req.query
    const pageNum = parseInt(page)
    const limitNum = parseInt(limit)

    const where = {
      deletedAt: null,
      ...(q
        ? {
            OR: [
              { titulo: { contains: q, mode: 'insensitive' } },
              { genero: { contains: q, mode: 'insensitive' } }
            ]
          }
        : {})
    }

    const [total, filmes] = await Promise.all([
      prisma.filme.count({ where }),
      prisma.filme.findMany({
        where,
        skip: (pageNum - 1) * limitNum,
        take: limitNum,
        orderBy: { criadoEm: 'desc' }
      })
    ])

    return res.json({
      data: filmes,
      meta: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum) || 1
      }
    })
  } catch (error) {
    return res.status(500).json({
      type: 'InternalServerError',
      message: 'Erro interno ao buscar a lista de filmes.'
    })
  }
})

// OBTER POR ID (GET /api/v1/filmes/:id)
app.get('/api/v1/filmes/:id', async (req, res) => {
  try {
    const { id } = req.params
    const filme = await prisma.filme.findFirst({ where: { id, deletedAt: null } })
    if (!filme) {
      return res.status(404).json({ type: 'NotFoundError', message: 'Filme não encontrado.' })
    }
    return res.json({ data: filme })
  } catch (error) {
    return res.status(500).json({ type: 'InternalServerError', message: 'Erro ao buscar o filme.' })
  }
})

// CRIAR (POST /api/v1/filmes)
app.post('/api/v1/filmes', async (req, res) => {
  try {
    const { titulo, genero, ano } = req.body
    if (!titulo || !genero || !ano) {
      return res.status(400).json({
        type: 'ValidationError',
        message: 'Os campos titulo, genero e ano são obrigatórios.'
      })
    }

    const novoFilme = await prisma.filme.create({
      data: { titulo, genero, ano: Number(ano) }
    })
    return res.status(201).json({ data: novoFilme })
  } catch (error) {
    return res.status(500).json({ type: 'InternalServerError', message: 'Erro ao criar o filme.' })
  }
})

// ATUALIZAR (PUT /api/v1/filmes/:id)
app.put('/api/v1/filmes/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { titulo, genero, ano } = req.body

    const existe = await prisma.filme.findFirst({ where: { id, deletedAt: null } })
    if (!existe) {
      return res.status(404).json({ type: 'NotFoundError', message: 'Filme não encontrado.' })
    }

    const filmeAtualizado = await prisma.filme.update({
      where: { id },
      data: { titulo, genero, ano: Number(ano) }
    })
    return res.json({ data: filmeAtualizado })
  } catch (error) {
    return res.status(500).json({ type: 'InternalServerError', message: 'Erro ao atualizar o filme.' })
  }
})

// EXCLUIR - Soft Delete (DELETE /api/v1/filmes/:id)
app.delete('/api/v1/filmes/:id', async (req, res) => {
  try {
    const { id } = req.params
    const existe = await prisma.filme.findFirst({ where: { id, deletedAt: null } })
    if (!existe) {
      return res.status(404).json({ type: 'NotFoundError', message: 'Filme não encontrado.' })
    }

    await prisma.filme.update({
      where: { id },
      data: { deletedAt: new Date() }
    })
    return res.status(204).send()
  } catch (error) {
    return res.status(500).json({ type: 'InternalServerError', message: 'Erro ao excluir o filme.' })
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`API do PTAS3 rodando em http://localhost:${PORT}`)
})