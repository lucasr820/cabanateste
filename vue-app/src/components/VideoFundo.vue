<template>
  <!-- A foto (slot) aparece na hora; o vídeo só cobre a foto quando está tocando. -->
  <div ref="caixa" class="fundo">
    <slot />
    <video
      v-if="src" ref="video" :class="{ tocando }" :src="src" autoplay muted loop playsinline preload="auto"
      disablepictureinpicture tabindex="-1" aria-hidden="true"
      @playing="comecou" @pause="rodando = false" @error="falhou"
    ></video>
    <img v-if="animada" :src="src" alt="" aria-hidden="true" @load="rodando = true" @error="animada = false" />
    <button v-if="pronto" type="button" class="fundo-pausa" :aria-label="rodando ? 'Pausar vídeo' : 'Tocar vídeo'" @click.stop="alternar">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="rodando ? 'M7 5h3.5v14H7zM13.5 5H17v14h-3.5z' : 'M8 5v14l11-7z'" fill="currentColor" /></svg>
    </button>
  </div>
</template>

<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({
  celular: { type: String, required: true },
  computador: { type: String, default: '' },
})

const caixa = ref(null)
const video = ref(null)
const src = ref('')
const pronto = ref(false) // o botão de tocar e pausar já pode aparecer
const tocando = ref(false) // já tocou ao menos uma vez, então cobre a foto
const rodando = ref(false)
const animada = ref(false) // o mesmo arquivo exibido como imagem, só no iPhone
let observador
let naTela = false
let parado = false // o visitante pausou, ou o aparelho pede para não tocar sozinho

// Quem pediu menos movimento ou economia de dados, ou está em rede lenta, fica
// com a foto e o botão de tocar.
function dispensar() {
  const rede = navigator.connection
  return matchMedia('(prefers-reduced-motion: reduce)').matches || rede?.saveData || /2g|3g/.test(rede?.effectiveType ?? '')
}

async function tocar() {
  if (parado || !naTela || document.hidden) return
  if (!src.value) {
    const nome = props.computador && matchMedia('(min-width: 861px)').matches ? props.computador : props.celular
    src.value = `/assets/videos/${nome}.mp4`
    await nextTick()
  }
  const v = video.value
  if (!v || !v.paused) return
  // O iPhone só toca sozinho com o som desligado pela propriedade e pelo atributo.
  v.muted = v.defaultMuted = true
  v.play().catch((e) => {
    if (e.name !== 'NotAllowedError' || !v.paused) return
    // Ele ainda recusa no Modo Pouca Energia. O Safari, porém, aceita um mp4 como
    // imagem animada; e o próximo toque na página libera o vídeo de verdade.
    if (CSS.supports('-webkit-touch-callout', 'none')) animada.value = true
    TOQUES.forEach((t) => document.addEventListener(t, tocar))
  })
}

// O iPhone só avisa "click" fora de botões e links em alguns casos; "touchend" sempre.
const TOQUES = ['touchend', 'click']
const soltarToques = () => TOQUES.forEach((t) => document.removeEventListener(t, tocar))

function comecou() {
  tocando.value = rodando.value = true
  animada.value = false
  soltarToques()
}

function alternar() {
  parado = rodando.value
  if (parado) {
    video.value.pause()
    animada.value = rodando.value = false
  } else {
    naTela = true
    tocar()
  }
}

function falhou() {
  src.value = ''
  tocando.value = rodando.value = animada.value = pronto.value = false
  parado = true
}

function observar() {
  parado = dispensar()
  pronto.value = true
  observador = new IntersectionObserver(([item]) => {
    naTela = item.isIntersecting
    if (naTela) tocar()
    else video.value?.pause()
  }, { rootMargin: '200px 0px' })
  observador.observe(caixa.value)
  // O celular pausa os vídeos ao trocar de aplicativo.
  document.addEventListener('visibilitychange', tocar)
}

onMounted(() => {
  // Espera a página terminar de carregar para não disputar a rede com as fotos.
  if (document.readyState === 'complete') observar()
  else window.addEventListener('load', observar, { once: true })
})
onUnmounted(() => {
  window.removeEventListener('load', observar)
  document.removeEventListener('visibilitychange', tocar)
  soltarToques()
  observador?.disconnect()
})
</script>
