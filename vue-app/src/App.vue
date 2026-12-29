<template>
  <a class="pular" href="#conteudo">Pular para o conteúdo</a>
  <NavBar />
  <main id="conteudo">
    <HeroSection />
    <SobreSection />
    <ReservaSection />
    <DiferenciaisSection />
    <GaleriaSection />
    <AvaliacoesSection />
    <LocalizacaoSection />
    <CtaSection />
  </main>
  <FooterSection />
  <WaFloat />
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import SobreSection from './components/SobreSection.vue'
import ReservaSection from './components/ReservaSection.vue'
import DiferenciaisSection from './components/DiferenciaisSection.vue'
import GaleriaSection from './components/GaleriaSection.vue'
import AvaliacoesSection from './components/AvaliacoesSection.vue'
import LocalizacaoSection from './components/LocalizacaoSection.vue'
import CtaSection from './components/CtaSection.vue'
import FooterSection from './components/FooterSection.vue'
import WaFloat from './components/WaFloat.vue'
import { atualizarAgendas } from './reserva.js'

let relogio
onMounted(() => {
  atualizarAgendas()
  relogio = setInterval(atualizarAgendas, 60 * 1000)
})
onUnmounted(() => clearInterval(relogio))
</script>
