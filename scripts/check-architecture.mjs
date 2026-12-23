// Gereksinim sayılarını, Atomic Design bağımlılık yönünü ve "any" yasağını denetler.
import { readdirSync, readFileSync } from 'node:fs'
import { join, basename } from 'node:path'

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))
const names = (dir) => walk(dir).map((f) => basename(f).replace(/\.(vue|ts)$/, ''))
const layers = ['atoms', 'molecules', 'organisms']
const problems = []

const count = (label, actual, min) => {
  console.log(`${actual >= min ? '✔' : '✘'} ${label}: ${actual} (en az ${min})`)
  if (actual < min) problems.push(label)
}
const types = walk('types').flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/^export (interface|type) (\w+)/gm)])
const endpoints = walk('server-api/routes').concat('server-api/index.ts').reduce((sum, f) => {
  const source = readFileSync(f, 'utf8')
  // resource() her çağrıda iki uç tanımlar
  return sum + (source.match(/(Router|app)\.get\('/g)?.length ?? 0) + (source.match(/^resource\('/gm)?.length ?? 0) * 2
}, 0)

count('Sayfa', walk('pages').length, 15)
count('Layout', walk('layouts').length, 4)
count('Atom', walk('components/atoms').length, 15)
count('Molecule', walk('components/molecules').length, 12)
count('Organism', walk('components/organisms').length, 8)
count('Pinia store', walk('stores').length, 5)
count('Composable', walk('composables').length, 6)
count('Middleware', walk('middleware').length, 3)
count('Express ucu', endpoints, 12)
count('TypeScript tipi', types.length, 12)

layers.forEach((layer, level) => {
  const upper = layers.slice(level + 1).flatMap((l) => names(`components/${l}`))
  for (const file of walk(`components/${layer}`)) {
    const source = readFileSync(file, 'utf8')
    for (const name of upper) if (new RegExp(`<${name}[\\s/>]`).test(source)) problems.push(`${file}: üst katman kullanımı (${name})`)
    if (layer !== 'organisms' && /use\w+Store\(|useApi\(|\$fetch|useFetch|useAsyncData/.test(source)) problems.push(`${file}: store/API erişimi`)
  }
})

for (const file of ['components', 'composables', 'pages', 'stores', 'types', 'utils', 'plugins', 'middleware', 'layouts', 'server-api'].flatMap(walk)) {
  if (/\.(ts|vue)$/.test(file) && /(:\s*any\b|\bas any\b|<any>)/.test(readFileSync(file, 'utf8'))) problems.push(`${file}: açık any`)
}

if (problems.length) {
  console.error('\nSorunlar:\n' + problems.join('\n'))
  process.exit(1)
}
console.log('✔ Katman yönü doğru, açık any yok')
