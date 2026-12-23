import express, { type ErrorRequestHandler } from 'express'
import cors from 'cors'
import { fail, ok } from './http'
import { productRouter } from './routes/products'
import { catalogRouter } from './routes/catalog'

const app = express()
const port = Number(process.env.API_PORT ?? 3001)

app.use(cors())
app.get('/api/health', (_req, res) => ok(res, { status: 'ok' }))
app.use('/api', productRouter, catalogRouter)
app.use((_req, res) => fail(res, 404, 'ENDPOINT_NOT_FOUND', 'Böyle bir uç yok'))

const onError: ErrorRequestHandler = (error, _req, res, _next) => {
  console.error(error)
  fail(res, 500, 'SERVER_ERROR', 'Beklenmeyen bir hata oluştu')
}
app.use(onError)

app.listen(port, () => console.log(`API hazır: http://localhost:${port}/api`))
