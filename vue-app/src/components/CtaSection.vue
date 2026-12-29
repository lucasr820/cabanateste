<template>
  <section id="cta" class="noite">
    <VideoFundo class="noite-foto" celular="fogueira"><img
      src="/assets/images/fogueira-800.webp"
      srcset="/assets/images/fogueira-800.webp 800w, /assets/images/fogueira-1800.webp 1800w"
      sizes="(max-width: 860px) 100vw, 60vw" width="1800" height="2473" loading="lazy" decoding="async"
      alt="Fogueira acesa e vinho sendo servido à noite, com a cabana iluminada ao fundo"
    /></VideoFundo>
    <div class="noite-texto">
      <h2>Garanta sua experiência inesquecível agora</h2>
      <p>Desconecte-se da rotina. Reconecte-se com quem você ama. Reserve sua cabana com um toque.</p>
      <a :href="link" target="_blank" rel="noopener" class="botao botao-wa"><IconeWhatsApp /> Reservar pelo WhatsApp</a>
    </div>
  </section>
</template>

<script setup>
import VideoFundo from './VideoFundo.vue'
import IconeWhatsApp from './IconeWhatsApp.vue'
import { waLink } from '../config.js'
const link = waLink('Olá! Gostaria de fazer uma reserva na Cabana do Park. Podem me informar disponibilidade e valores?')
</script>
