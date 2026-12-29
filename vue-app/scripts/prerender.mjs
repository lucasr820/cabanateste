// Grava o conteúdo da página dentro do dist/index.html, para Google, prévias de
// link e assistentes de IA lerem os textos sem executar JavaScript.
import { readFile, writeFile, rm } from 'node:fs/promises'

const { render } = await import('../dist-ssr/entry-server.js')
const arquivo = new URL('../dist/index.html', import.meta.url)
const html = await readFile(arquivo, 'utf8')
const marca = '<!--conteudo-->'
if (!html.includes(marca)) throw new Error(`Marca ${marca} não encontrada em dist/index.html`)
const conteudo = await render()
await writeFile(arquivo, html.replace(marca, () => conteudo))
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true })
