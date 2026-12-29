<template>
  <div class="cal" role="group" :aria-label="`${CABANAS[id].nome}, ${MESES[mes]} de ${ano}`">
    <h4>{{ MESES[mes] }} <span>{{ ano }}</span></h4>

    <div v-if="agenda.erro" class="cal-recado">
      <p>Não foi possível carregar a agenda agora. Pergunte pelo WhatsApp quais datas estão livres.</p>
      <button type="button" class="botao botao-linha" @click="atualizarAgendas">Tentar de novo</button>
    </div>
    <p v-else-if="!agenda.mapa" class="cal-recado">Carregando datas</p>

    <template v-else>
      <div class="cal-semana" aria-hidden="true">
        <span v-for="s in ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']" :key="s">{{ s[0] }}<i>{{ s.slice(1) }}</i></span>
      </div>
      <div class="cal-dias">
        <button
          v-for="(d, i) in dias" :key="d.data" type="button" class="dia"
          :class="[d.tipo, { entrada: d.entrada, saida: d.saida, meio: d.meio, hoje: d.data === reserva.hoje }]"
          :style="i ? null : { gridColumnStart: diaDaSemana(d.data) + 1 }"
          :disabled="!podeEscolher(id, d.data)"
          :aria-pressed="d.entrada || d.saida"
          :aria-label="`${CABANAS[id].nome}, ${porExtenso(d.data)}, ${ROTULOS[d.tipo]}`"
          @click="escolherDia(id, d.data)"
        >{{ d.numero }}</button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { CABANAS, atualizarAgendas, escolherDia, podeEscolher, reserva, tipoDoDia } from '../reserva.js'
import { MESES, diaDaSemana, iso, porExtenso, somarDias } from '../lib/datas.js'

const props = defineProps({
  id: { type: String, required: true },
  ano: { type: Number, required: true },
  mes: { type: Number, required: true },
})

const ROTULOS = { livre: 'disponível', procurada: 'disponível, data muito procurada', ocupada: 'indisponível', incompleta: 'indisponível, fim de semana incompleto', passada: 'data passada' }

const agenda = computed(() => reserva.agendas[props.id])
const dias = computed(() => {
  const { ano, mes, id } = props
  const { cabana, entrada, saida, hoje } = reserva
  const minha = cabana === id
  // No mês atual, as semanas que já passaram não aparecem.
  const domingo = somarDias(hoje, -diaDaSemana(hoje))
  return Array.from({ length: new Date(ano, mes + 1, 0).getDate() }, (_, i) => {
    const data = iso(ano, mes, i + 1)
    return {
      data,
      numero: i + 1,
      tipo: tipoDoDia(id, data),
      entrada: minha && data === entrada,
      saida: minha && data === saida,
      meio: Boolean(minha && saida && data > entrada && data < saida),
    }
  }).filter((d) => d.data >= domingo)
})
</script>
