// Verilen komutu Express API açıkken çalıştırır (statik üretim sırasında veriler hazır olsun diye).
import { spawn } from 'node:child_process'

const url = `http://localhost:${process.env.API_PORT ?? 3001}/api/health`
const healthy = () => fetch(url).then((r) => r.ok, () => false)

let api
if (!(await healthy())) {
  api = spawn(process.execPath, ['--import', 'tsx', 'server-api/index.ts'], { stdio: 'inherit' })
  for (let i = 0; i < 50 && !(await healthy()); i++) await new Promise((r) => setTimeout(r, 200))
}

const child = spawn(process.argv.slice(2).join(' '), { stdio: 'inherit', shell: true })
child.on('exit', (code) => {
  api?.kill()
  process.exit(code ?? 1)
})
