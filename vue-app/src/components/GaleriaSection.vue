<template>
  <section id="galeria" class="secao galeria">
    <h2>Veja o paraíso que te espera</h2>
    <div v-for="g in GRUPOS" :key="g.nome" class="grupo" :class="g.classe" :id="`fotos-${g.classe}`">
      <h3>{{ g.nome }}</h3>
      <div class="fotos">
        <button v-for="(f, i) in g.fotos" :key="f.nome" type="button" :class="{ larga: f.larga }" :aria-label="`Ampliar: ${f.alt}`" @click="abrir(posicao(f))">
          <FotoSite :nome="f.nome" :alt="f.alt" :tamanhos="i && !f.larga ? '(max-width: 860px) 50vw, 300px' : '(max-width: 860px) 100vw, 600px'" />
          <span>{{ f.legenda }}</span>
        </button>
      </div>
    </div>

    <dialog ref="caixa" class="ampliada" aria-label="Foto ampliada" @click.self="caixa.close()" @keydown="aoTeclar"
      @touchstart.passive="inicioX = $event.changedTouches[0].clientX" @touchend.passive="aoSoltar">
      <template v-if="atual !== null">
        <img :src="`/assets/images/${TODAS[atual].nome}-1200.webp`" :alt="TODAS[atual].alt" />
        <p>{{ TODAS[atual].legenda }}</p>
        <button type="button" class="ant" aria-label="Anterior" @click="mover(-1)">‹</button>
        <button type="button" class="prox" aria-label="Próxima" @click="mover(1)">›</button>
        <button type="button" class="fechar" @click="caixa.close()">Fechar</button>
      </template>
    </dialog>
  </section>
</template>

<script setup>
import { nextTick, ref } from 'vue'
import FotoSite from './FotoSite.vue'

const GRUPOS = [
  { nome: 'Cabana Raízes', classe: 'raizes', fotos: [
    { nome: 'raizfachada', legenda: 'Cabana Raízes', alt: 'Fachada de madeira da Raízes ao sol, com mesa no deck e banheira' },
    { nome: 'raizarea', legenda: 'Jardim com churrasqueira', larga: true, alt: 'Jardim da Raízes com mesa de madeira, churrasqueira, espreguiçadeira e a cabana ao fundo' },
    { nome: 'raizjardim', legenda: 'Espreguiçadeira no gramado', alt: 'Espreguiçadeira no gramado em frente à Raízes' },
    { nome: 'foraraiz', legenda: 'Grande área externa', alt: 'Gramado da Raízes com mesa e a cabana ao fundo' },
    { nome: 'cozinharaiz', legenda: 'Cozinha da Raízes', alt: 'Cozinha e escada do mezanino, com paredes de madeira' },
    { nome: 'banheiraaquecida', legenda: 'Banheira aquecida', alt: 'Banheira ao ar livre no jardim' },
    { nome: 'img_2330', legenda: 'Mesa no deck', alt: 'Mesa de vidro no deck, ao lado da banheira' },
    { nome: 'externaraiz', legenda: 'Jardim e deck', alt: 'Jardim com guarda-sol, deck e banheira' },
  ] },
  { nome: 'Cabana Pilar', classe: 'pilar', fotos: [
    { nome: 'pilarfachada', legenda: 'Cabana Pilar', alt: 'Fachada branca triangular da Pilar, com porta de vidro e deck' },
    { nome: 'pilarvaranda', legenda: 'Varanda para a mata', larga: true, alt: 'Varanda coberta da Pilar aberta para as árvores' },
    { nome: 'pilarhidro', legenda: 'Banheira com vista', alt: 'Banheira branca na varanda, de frente para a mata' },
    { nome: 'pilarsala', legenda: 'Sala e quarto', alt: 'Ambiente claro com sofá, mesa de centro, TV e cama' },
    { nome: 'pilarjardim', legenda: 'Jardim da Pilar', larga: true, alt: 'Jardim com cadeiras de madeira e a Pilar ao fundo' },
    { nome: 'pilarcama', legenda: 'Cama e TV', alt: 'Cama de casal com TV e parede de vidro com cortinas' },
    { nome: 'camapilar', legenda: 'Interior aconchegante', alt: 'Cama de casal sob o teto triangular branco' },
    { nome: 'pilarbanheira', legenda: 'Banheira quentinha', alt: 'Banheira interna com tábua de frios e vinho' },
    { nome: 'cozinhapilar', legenda: 'Utensílios para cozinha', alt: 'Bancada escura da cozinha com utensílios e taças' },
    { nome: 'interiorpilar', legenda: 'Interior da cabana', alt: 'Bancada da Pilar com pratos servidos' },
    { nome: 'aconchegantepilar', legenda: 'Cama e bancada', alt: 'Cama ao lado da parede de vidro e bancada posta' },
  ] },
]
const TODAS = GRUPOS.flatMap((g) => g.fotos)
const posicao = (f) => TODAS.indexOf(f)

const caixa = ref(null)
const atual = ref(null)
let inicioX = 0

async function abrir(i) {
  atual.value = i
  await nextTick()
  caixa.value.showModal()
}
function mover(n) { atual.value = (atual.value + n + TODAS.length) % TODAS.length }
function aoTeclar(e) {
  if (e.key === 'ArrowLeft') mover(-1)
  if (e.key === 'ArrowRight') mover(1)
}
function aoSoltar(e) {
  const dx = e.changedTouches[0].clientX - inicioX
  if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1)
}
</script>
