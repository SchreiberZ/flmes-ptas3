import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const app = express()

// Habilita CORS e suporte a JSON no body
app.use(cors())
app.use(express.json())

// Listar filmes (com busca via query ?q=)
app.get('/api/v1/filmes', async (req, res) => {
  try {
    const { q } = req.query
    const where = q
      ? {
          OR: [
            { titulo: { contains: q, mode: 'insensitive' } },
            { genero: { contains: q, mode: 'insensitive' } }
          ]
        }
      : {}

    const filmes = await prisma.filme.findMany({ where, orderBy: { criadoEm: 'desc' } })
    return res.json({ data: filmes })
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao buscar filmes' })
  }
})

// Cadastrar filme
app.post('/api/v1/filmes', async (req, res) => {
  try {
    const { titulo, genero, ano } = req.body
    if (!titulo || !genero || !ano) {
      return res.status(400).json({ error: 'Campos obrigatórios: titulo, genero e ano.' })
    }

    const novoFilme = await prisma.filme.create({
      data: { titulo, genero, ano: Number(ano) }
    })
    return res.status(201).json({ data: novoFilme })
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao criar filme' })
  }
})

// Editar filme
app.put('/api/v1/filmes/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { titulo, genero, ano } = req.body
    const filmeAtualizado = await prisma.filme.update({
      where: { id },
      data: { titulo, genero, ano: Number(ano) }
    })
    return res.json({ data: filmeAtualizado })
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao atualizar filme' })
  }
})

// Excluir filme
app.delete('/api/v1/filmes/:id', async (req, res) => {
  try {
    const { id } = req.params
    await prisma.filme.delete({ where: { id } })
    return res.json({ message: 'Filme excluído com sucesso' })
  } catch (error) {
    return res.status(500).json({ error: 'Erro ao excluir filme' })
  }
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`API do PTAS3 rodando em http://localhost:${PORT}`)
})