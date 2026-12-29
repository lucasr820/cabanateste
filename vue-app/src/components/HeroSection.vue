<template>
  <section id="hero" class="hero">
    <VideoFundo class="hero-foto" celular="topo-celular" computador="topo-computador"><img
      src="/assets/images/pilarentrada-960.webp"
      srcset="/assets/images/pilarentrada-960.webp 960w, /assets/images/pilarentrada-1920.webp 1920w"
      sizes="(max-width: 860px) 100vw, 66vw"
      width="1920" height="1280" fetchpriority="high"
      alt="Fachada triangular de vidro da Cabana Pilar, cercada de árvores"
    /></VideoFundo>
    <div class="hero-painel">
      <div class="hero-texto">
        <h1>Refúgio perfeito para relaxar e se desconectar</h1>
        <p>Conforto, privacidade e tranquilidade a poucos minutos de Campo Grande</p>
        <div class="hero-acoes">
          <a href="#calendario" class="botao botao-ouro">Reservar agora</a>
          <a href="#galeria" class="botao botao-linha">Ver fotos</a>
        </div>

        <div v-if="!semAgenda" class="hero-livres">
          <h2>Próximo fim de semana livre</h2>
          <ul>
            <li v-for="(c, id) in CABANAS" :key="id">
              <a v-if="fimDeSemana(id)" href="#agenda" @click="escolherPeriodo(id, fimDeSemana(id))">
                <span>{{ c.nome }}</span>
                <strong>{{ periodoCurto(fimDeSemana(id).entrada, fimDeSemana(id).saida) }}</strong>
              </a>
              <a v-else href="#agenda">
                <span>{{ c.nome }}</span>
                <strong>{{ reserva.agendas[id].mapa || reserva.agendas[id].erro ? 'Ver calendário' : 'Consultando a agenda' }}</strong>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <ul class="fatos">
    <li><strong>4,5</strong> de avaliação no Google</li>
    <li><strong>100%</strong> de privacidade</li>
    <li><strong>10 km</strong> do centro</li>
  </ul>
</template>

<script setup>
import { computed } from 'vue'
import VideoFundo from './VideoFundo.vue'
import { CABANAS, escolherPeriodo, fimDeSemana, reserva } from '../reserva.js'
import { periodoCurto } from '../lib/datas.js'

const semAgenda = computed(() => Object.values(reserva.agendas).every((a) => a.erro))
</script>
