import { Router } from 'express'
import type { SearchSuggestion } from '../../types'
import { db } from '../db'
import { fail, ok } from '../http'
import { matchesText } from '../query'

export const catalogRouter = Router()

// Liste ve "slug ile tek kayıt" uçlarını birlikte tanımlar.
function resource<T extends { slug: string }>(path: string, items: T[], label: string): void {
  catalogRouter.get(path, (_req, res) => ok(res, items))
  catalogRouter.get(`${path}/:slug`, (req, res) => {
    const item = items.find((entry) => entry.slug === req.params.slug)
    if (!item) return fail(res, 404, 'NOT_FOUND', `${label} bulunamadı`)
    ok(res, item)
  })
}

resource('/categories', db.categories, 'Kategori')
resource('/brands', db.brands, 'Marka')
resource('/stores', db.stores, 'Mağaza')
resource('/campaigns', db.campaigns, 'Kampanya')

catalogRouter.get('/banners', (_req, res) => ok(res, db.banners))
catalogRouter.get('/shipping-options', (_req, res) => ok(res, db.shipping))
catalogRouter.get('/coupons', (_req, res) => ok(res, db.coupons))

catalogRouter.get('/search/suggestions', (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : ''
  if (q.length < 2) return fail(res, 400, 'QUERY_TOO_SHORT', 'En az 2 karakter girin')
  const needle = q.toLocaleLowerCase('tr')
  const has = (name: string) => name.toLocaleLowerCase('tr').includes(needle)
  const suggestions: SearchSuggestion[] = [
    ...db.categories.filter((c) => has(c.name)).slice(0, 3).map((c): SearchSuggestion => ({ type: 'category', label: c.name, to: `/kategori/${c.slug}` })),
    ...db.brands.filter((b) => has(b.name)).slice(0, 3).map((b): SearchSuggestion => ({ type: 'brand', label: b.name, to: `/marka/${b.slug}` })),
    ...db.products.filter((p) => matchesText(p, q)).slice(0, 6).map((p): SearchSuggestion => ({ type: 'product', label: `${p.brandName} ${p.name}`, to: `/urun/${p.id}` })),
  ]
  ok(res, suggestions)
})
