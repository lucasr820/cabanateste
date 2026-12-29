// Gera as fotos do site a partir dos originais em ../assets/images.
// Rode com "npm run fotos" quando trocar ou acrescentar uma foto.
// O sharp descarta os metadados (inclusive a localização do GPS).
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const origem = path.join(raiz, '../assets/images')
const destino = path.join(raiz, 'public/assets/images')

const galeria = [
  'cozinharaiz', 'foraraiz', 'banheiraaquecida', 'externaraiz', 'IMG_2330',
  'camapilar', 'pilarbanheira', 'cozinhapilar', 'interiorpilar', 'aconchegantepilar',
  'natureza', 'IMG_2329',
  'raizfachada', 'raizjardim', 'raizarea',
  'pilarfachada', 'pilarsala', 'pilarcama', 'pilarhidro', 'pilarvaranda', 'pilarjardim',
]

const abrir = (nome) => sharp(path.join(origem, nome + '.webp')).rotate()
const salvar = (img, nome, largura) =>
  img.resize({ width: largura, withoutEnlargement: true }).webp({ quality: 76 })
    .toFile(path.join(destino, `${nome.toLowerCase()}-${largura}.webp`))

await mkdir(destino, { recursive: true })

const tarefas = galeria.flatMap((n) => [480, 1200].map((l) => () => salvar(abrir(n), n, l)))
tarefas.push(...[960, 1920].map((l) => () => salvar(abrir('pilarentrada'), 'pilarentrada', l)))
// A fogueira é cortada à esquerda para não mostrar o rosto de quem aparece na foto.
tarefas.push(...[800, 1800].map((l) => () =>
  salvar(abrir('fogueirapilar').extract({ left: 0, top: 500, width: 3640, height: 5000 }), 'fogueira', l)))
tarefas.push(() => abrir('pilarentrada').resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82 })
  .toFile(path.join(destino, 'compartilhar.jpg')))

// Quatro por vez: rápido sem ocupar a memória toda com fotos de 24 MP.
await Promise.all(Array.from({ length: 4 }, async () => { while (tarefas.length) await tarefas.shift()() }))
