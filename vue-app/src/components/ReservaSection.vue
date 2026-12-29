<template>
  <section id="calendario" class="reserva">
    <div class="reserva-topo">
      <h2>Verifique a disponibilidade</h2>
      <p>As agendas das duas cabanas, lado a lado. Toque no dia da entrada e depois no dia da saída.</p>
      <p class="regra"><strong>Fim de semana só completo.</strong> Ao tocar na sexta, no sábado ou no domingo, a reserva já vai de sexta até domingo à noite.</p>
    </div>

    <div id="agenda" class="agenda">
      <div v-if="opcoes.length" ref="faixa" class="meses" role="group" aria-label="Escolha o mês">
        <button
          v-for="(m, i) in opcoes" :key="i" type="button"
          :class="{ visivel: i === passo || i === passo + 1 }"
          :aria-pressed="i === passo || i === passo + 1"
          :aria-label="`${MESES[m.mes]} de ${m.ano}`"
          @click="passo = Math.min(i, ULTIMO)"
        >{{ MESES[m.mes].slice(0, 3) }}<span v-if="!m.mes"> {{ m.ano }}</span></button>
      </div>

      <div class="casas">
        <div v-for="(c, id) in CABANAS" :key="id" class="casa" :class="[id, { apagada: reserva.cabana && reserva.cabana !== id }]">
          <button type="button" class="casa-foto" :aria-label="`Ver vídeo da Cabana ${c.nome}`" @click="video.abrir(id)">
            <FotoSite :nome="c.foto" :alt="c.alt" tamanhos="(max-width: 860px) 50vw, 560px" />
            <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>Ver vídeo</span>
          </button>
          <div class="casa-agenda">
            <h3>{{ c.nome }}</h3>
            <p class="casa-resumo">{{ c.resumo }}</p>
            <a class="casa-link" :href="`#fotos-${id}`" :aria-label="`Ver fotos da Cabana ${c.nome}`">Ver fotos</a>
            <CalendarioMes v-for="(m, i) in meses" :key="i" :id="id" :ano="m.ano" :mes="m.mes" />
            <p v-if="!meses.length" class="cal-recado">Carregando datas</p>
          </div>
        </div>
      </div>

      <button v-if="meses.length && passo < ULTIMO" type="button" class="botao botao-linha mais-meses" @click="avancar">
        Ver {{ MESES[opcoes[proximo].mes] }} e {{ MESES[opcoes[proximo + 1].mes] }}
      </button>

      <ul class="cal-legenda">
        <li><i class="livre"></i>Disponível</li>
        <li><i class="procurada"></i>Mais procurado 🔥</li>
        <li><i class="ocupada">8</i>Indisponível</li>
      </ul>

      <aside class="resumo" :class="{ escolhendo: reserva.entrada || reserva.aviso }" aria-label="Sua escolha">
        <div role="status">
          <h3>{{ reserva.cabana ? titulo : 'Escolha um dia livre' }}</h3>
          <p v-if="reserva.saida" class="resumo-datas">
            <strong>{{ diaBreve(reserva.entrada) }}</strong> até <strong>{{ diaBreve(reserva.saida) }}</strong>
          </p>
          <p v-else-if="reserva.entrada" class="resumo-datas">
            Entrada <strong>{{ diaCurto(reserva.entrada) }}</strong>. Agora toque no dia da saída.
          </p>
          <p v-else class="resumo-datas">Se preferir, pergunte direto pelo WhatsApp.</p>
        </div>
        <div class="resumo-acoes">
          <button v-if="reserva.entrada" type="button" class="botao-texto" @click="limparDatas">Limpar</button>
          <a :href="linkReserva" target="_blank" rel="noopener" class="botao botao-wa">
            <IconeWhatsApp />
            {{ reserva.entrada ? 'Reservar pelo WhatsApp' : 'Perguntar pelo WhatsApp' }}
          </a>
        </div>
        <p v-if="reserva.aviso" class="resumo-aviso" role="status">{{ reserva.aviso }}</p>
      </aside>
    </div>

    <VideoCabana ref="video" />

    <p class="reserva-nota">A reserva só vale depois da nossa confirmação no WhatsApp.</p>
    <div class="reserva-textos">
      <div v-for="(c, id) in CABANAS" :key="id">
        <h3>Cabana {{ c.nome }}</h3>
        <p>{{ c.texto }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import CalendarioMes from './CalendarioMes.vue'
import FotoSite from './FotoSite.vue'
import IconeWhatsApp from './IconeWhatsApp.vue'
import VideoCabana from './VideoCabana.vue'
import { CABANAS, limparDatas, linkReserva, reserva } from '../reserva.js'
import { MESES, contarNoites, diaBreve, diaCurto, textoNoites } from '../lib/datas.js'

const video = ref(null)
const titulo = computed(() => {
  const { cabana, entrada, saida } = reserva
  const nome = `Cabana ${CABANAS[cabana].nome}`
  return saida ? `${nome}, ${textoNoites(contarNoites(entrada, saida))}` : nome
})

// As duas agendas andam juntas: sempre o mesmo mês e o seguinte.
const ULTIMO = 16
const passo = ref(0) // meses à frente do atual
const faixa = ref(null)
const base = computed(() => reserva.hoje && reserva.hoje.split('-').map(Number))
const opcoes = computed(() => {
  if (!base.value) return []
  return Array.from({ length: ULTIMO + 2 }, (_, n) => {
    const d = new Date(base.value[0], base.value[1] - 1 + n, 1)
    return { ano: d.getFullYear(), mes: d.getMonth() }
  })
})
const meses = computed(() => opcoes.value.slice(passo.value, passo.value + 2))
const proximo = computed(() => Math.min(passo.value + 2, ULTIMO))

function avancar() {
  passo.value = proximo.value
  document.getElementById('agenda').scrollIntoView()
}

// Mantém o par de meses à vista na faixa, sem mexer na rolagem da página.
watch(passo, async () => {
  await nextTick()
  const botao = faixa.value?.querySelector('.visivel')
  if (botao) faixa.value.scrollTo({ left: botao.offsetLeft - 16 })
})

// Quando a entrada é definida fora dos meses visíveis (atalho do topo), vai até ela.
watch(() => reserva.entrada, (data) => {
  if (!data || !base.value) return
  const [a, m] = data.split('-').map(Number)
  const alvo = (a - base.value[0]) * 12 + (m - base.value[1])
  if (alvo < passo.value || alvo > passo.value + 1) passo.value = Math.min(alvo, ULTIMO)
})
</script>
