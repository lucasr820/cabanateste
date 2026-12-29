<template>
  <a v-show="visivel" :href="linkReserva" target="_blank" rel="noopener" class="wa-fixo" aria-label="Falar pelo WhatsApp">
    <IconeWhatsApp />
  </a>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import IconeWhatsApp from './IconeWhatsApp.vue'
import { linkReserva } from '../reserva.js'

// Some nas seções que já têm o próprio botão do WhatsApp, para não cobrir o calendário.
const visivel = ref(true)
const naTela = new Set()
let observador
onMounted(() => {
  observador = new IntersectionObserver((itens) => {
    for (const i of itens) i.isIntersecting ? naTela.add(i.target) : naTela.delete(i.target)
    visivel.value = naTela.size === 0
  }, { rootMargin: '-25% 0px -25% 0px' })
  for (const id of ['hero', 'calendario', 'cta']) observador.observe(document.getElementById(id))
})
onUnmounted(() => observador?.disconnect())
</script>
