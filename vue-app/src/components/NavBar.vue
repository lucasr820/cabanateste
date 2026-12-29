<template>
  <header class="topo" :class="{ rolou: rolou || aberto }" @keydown.esc="fechar">
    <MarcaCabana @click="fechar" />
    <button class="menu-botao" :aria-expanded="aberto" aria-controls="menu" @click="aberto = !aberto">
      {{ aberto ? 'Fechar' : 'Menu' }}
    </button>
    <nav id="menu" :class="{ aberto }" aria-label="Principal">
      <a v-for="[id, texto] in LINKS" :key="id" :href="'#' + id" @click="fechar">{{ texto }}</a>
      <a href="#calendario" class="botao botao-ouro" @click="fechar">Reservar</a>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import MarcaCabana from './MarcaCabana.vue'

const LINKS = [
  ['sobre', 'Sobre'],
  ['diferenciais', 'Diferenciais'],
  ['galeria', 'Galeria'],
  ['avaliacoes', 'Avaliações'],
  ['localizacao', 'Localização'],
]
const rolou = ref(false)
const aberto = ref(false)
const fechar = () => { aberto.value = false }
const aoRolar = () => { rolou.value = window.scrollY > 40 }

onMounted(() => {
  aoRolar()
  window.addEventListener('scroll', aoRolar, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', aoRolar))
</script>
