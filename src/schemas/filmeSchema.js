import { z } from 'zod'

export const criarFilmeSchema = z.object({
  titulo: z.string().trim().min(1, 'O título é obrigatório.'),
  genero: z.string().trim().min(1, 'O gênero é obrigatório.'),
  ano: z
    .number({ invalid_type_error: 'O ano deve ser um número.' })
    .int('O ano deve ser um número inteiro.')
    .min(1895, 'Ano inválido (mínimo 1895).')
    .max(2030, 'Ano inválido (máximo 2030).')
})

export const atualizarFilmeSchema = criarFilmeSchema.partial()