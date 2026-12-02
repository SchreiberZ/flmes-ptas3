import express from 'express'
import cors from 'cors'
import routes from './src/routes/index.js'
import { errorHandler } from './src/middlewares/errorHandler.js'

const app = express()

app.use(cors())
app.use(express.json())
app.use(routes)

app.use((req, res) => {
  res.status(404).json({
    type: 'NOT_FOUND',
    message: 'Rota não encontrada.'
  })
})

app.use(errorHandler)

export default app
