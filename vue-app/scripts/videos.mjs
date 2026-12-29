// Gera os vídeos do site a partir dos dois originais (que não ficam no repositório).
// Uso: node scripts/videos.mjs <pasta com videoraiz.MOV e videopilar.MOV> [caminho do ffmpeg]
// H.264, que toca em qualquer celular. Os de fundo saem sem áudio; os completos, com.
// Para refazer só os completos: SO_COMPLETOS=1
import { spawn } from 'node:child_process'
import { mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const [pasta, ffmpeg = 'ffmpeg'] = process.argv.slice(2)
if (!pasta) throw new Error('Informe a pasta dos vídeos originais')
const raiz = path.join(pasta, 'videoraiz.MOV')
const pilar = path.join(pasta, 'videopilar.MOV')
const destino = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/assets/videos')
await mkdir(destino, { recursive: true })

const rodar = (args) => new Promise((ok, erro) => {
  spawn(ffmpeg, ['-v', 'error', '-y', ...args], { stdio: ['ignore', 'inherit', 'inherit'] })
    .on('error', erro).on('exit', (c) => (c ? erro(new Error('ffmpeg saiu com ' + c)) : ok()))
})
const saida = (nome, crf, som = ['-an']) => [...som, '-map_metadata', '-1', '-c:v', 'libx264', '-profile:v', 'high', '-pix_fmt', 'yuv420p',
  '-preset', 'slow', '-crf', String(crf), '-movflags', '+faststart', path.join(destino, nome + '.mp4')]

// Junta trechos [arquivo, início, duração, recorte vertical no original de 1440x2560].
function montar(nome, trechos, largura, altura, crf) {
  const fusao = 0.4
  const alto = Math.round(1440 * altura / largura)
  const entradas = trechos.flatMap(([arq, ini, dur]) => ['-ss', String(ini), '-t', String(dur), '-i', arq])
  const filtros = trechos.map(([, , , y], i) =>
    `[${i}:v]fps=30,crop=1440:${alto}:0:${Math.min(y, 2560 - alto)},scale=${largura}:${altura},setsar=1,settb=AVTB,setpts=PTS-STARTPTS[v${i}]`)
  let ultimo = 'v0'
  let tempo = trechos[0][2]
  for (let i = 1; i < trechos.length; i++) {
    filtros.push(`[${ultimo}][v${i}]xfade=transition=fade:duration=${fusao}:offset=${(tempo - fusao).toFixed(2)}[x${i}]`)
    ultimo = 'x' + i
    tempo += trechos[i][2] - fusao
  }
  return rodar([...entradas, '-filter_complex', filtros.join(';'), '-map', `[${ultimo}]`, ...saida(nome, crf)])
}

// Topo: Pilar entre as árvores, passeio pela banheira da Raízes e a varanda da Pilar.
const topo = (y1, y2, y3) => [[pilar, 15.25, 2.3, y1], [raiz, 3.9, 5, y2], [pilar, 4.3, 2.4, y3]]
if (!process.env.SO_COMPLETOS) await Promise.all([
  montar('topo-celular', topo(480, 760, 420), 720, 900, 30),
  montar('topo-computador', topo(620, 1000, 520), 1080, 1080, 29),
  // Fogueira: o vinho, o brinde e o marshmallow.
  montar('fogueira', [[pilar, 20.95, 1.5, 400], [pilar, 22.58, 1.1, 400], [pilar, 24.88, 2.1, 400]], 720, 1080, 28),
])
await Promise.all([['raizes', raiz, 1.9], ['pilar', pilar, 5]].flatMap(([nome, arq, capa]) => [
  rodar(['-i', arq, '-vf', 'fps=30,scale=720:-2', ...saida('cabana-' + nome, 28, ['-c:a', 'aac', '-b:a', '128k'])]),
  rodar(['-ss', String(capa), '-i', arq, '-frames:v', '1', '-vf', 'scale=720:-2', '-quality', '70', path.join(destino, `cabana-${nome}.webp`)]),
]))
