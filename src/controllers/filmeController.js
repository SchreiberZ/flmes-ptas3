import * as filmeService from '../services/filmeServices.js'
import { criarFilmeSchema, atualizarFilmeSchema } from '../schemas/filmeSchema.js'

export const listar = async (req, res, next) => {
  try {
    const filmes = await filmeService.listarFilmes(req.query)
    return res.status(200).json(filmes)
  } catch (err) {
    next(err)
  }
}

export const buscarPorId = async (req, res, next) => {
  try {
    const filme = await filmeService.buscarFilmePorId(req.params.id)
    return res.status(200).json(filme)
  } catch (err) {
    next(err)
  }
}

export const criar = async (req, res, next) => {
  try {
    const payload = criarFilmeSchema.parse(req.body)
    const novoFilme = await filmeService.criarFilme(payload)
    return res.status(201).json(novoFilme)
  } catch (err) {
    next(err)
  }
}

export const atualizar = async (req, res, next) => {
  try {
    const payload = atualizarFilmeSchema.parse(req.body)
    const atualizado = await filmeService.atualizarFilme(req.params.id, payload)
    return res.status(200).json(atualizado)
  } catch (err) {
    next(err)
  }
}

export const remover = async (req, res, next) => {
  try {
    await filmeService.removerFilme(req.params.id)
    return res.status(204).send()
  } catch (err) {
    next(err)
  }
}