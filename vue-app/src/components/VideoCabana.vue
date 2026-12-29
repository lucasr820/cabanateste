<template>
  <dialog ref="caixa" class="ampliada video-cabana" :aria-label="id ? `Vídeo da Cabana ${CABANAS[id].nome}` : 'Vídeo'" @click.self="caixa.close()" @close="id = null">
    <template v-if="id">
      <!-- Aqui o som vem ligado: a pessoa tocou para ver. -->
      <video ref="video" :key="id" :src="`/assets/videos/cabana-${id}.mp4`" :poster="`/assets/videos/cabana-${id}.webp`" controls controlslist="nodownload" playsinline></video>
      <button type="button" class="fechar" @click="caixa.close()">Fechar</button>
      <button type="button" class="outra" @click="mostrar(outra)">Ver a {{ CABANAS[outra].nome }}</button>
    </template>
  </dialog>
</template>

<script setup>
import { computed, nextTick, ref } from 'vue'
import { CABANAS } from '../reserva.js'

const caixa = ref(null)
const video = ref(null)
const id = ref(null)
const outra = computed(() => Object.keys(CABANAS).find((c) => c !== id.value))

async function mostrar(cabana) {
  id.value = cabana
  await nextTick()
  if (!caixa.value.open) caixa.value.showModal()
  // Precisa partir do toque para o iPhone liberar o som. Se ele recusar,
  // os controles do vídeo continuam na tela.
  video.value.play().catch(() => {})
}

defineExpose({ abrir: mostrar })
</script>
