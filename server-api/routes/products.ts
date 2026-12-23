import { Router, type Request } from 'express'
import type { ProductQuery, SortKey } from '../../types'
import { db } from '../db'
import { fail, ok } from '../http'
import { queryProducts } from '../query'

export const productRouter = Router()

const text = (value: unknown): string | undefined => (typeof value === 'string' && value !== '' ? value : undefined)
const num = (value: unknown): number | undefined => {
  const parsed = Number(text(value))
  return Number.isFinite(parsed) ? parsed : undefined
}

export function parseQuery(query: Request['query']): ProductQuery {
  return {
    q: text(query.q),
    category: text(query.category),
    brand: text(query.brand),
    store: text(query.store),
    campaign: text(query.campaign),
    ids: text(query.ids),
    size: text(query.size),
    minPrice: num(query.minPrice),
    maxPrice: num(query.maxPrice),
    rating: num(query.rating),
    freeShipping: query.freeShipping === '1' ? '1' : undefined,
    sort: text(query.sort) as SortKey | undefined,
    page: num(query.page),
    limit: num(query.limit),
  }
}

productRouter.get('/products', (req, res) => ok(res, queryProducts(db.products, parseQuery(req.query))))

productRouter.get('/products/:id', (req, res) => {
  const product = db.products.find((p) => p.id === req.params.id)
  if (!product) return fail(res, 404, 'PRODUCT_NOT_FOUND', 'Ürün bulunamadı')
  ok(res, product)
})

productRouter.get('/products/:id/similar', (req, res) => {
  const product = db.products.find((p) => p.id === req.params.id)
  if (!product) return fail(res, 404, 'PRODUCT_NOT_FOUND', 'Ürün bulunamadı')
  ok(res, db.products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 10))
})

productRouter.get('/recommendations', (_req, res) => {
  const items = [...db.products].filter((p) => p.oldPrice !== null).sort((a, b) => b.rating - a.rating).slice(0, 12)
  ok(res, items)
})
