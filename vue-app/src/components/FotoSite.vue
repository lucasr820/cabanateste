<template>
  <img
    :src="`/assets/images/${nome}-480.webp`"
    :srcset="`/assets/images/${nome}-480.webp 480w, /assets/images/${nome}-1200.webp 1200w`"
    :sizes="tamanhos"
    :alt="alt"
    width="3"
    height="4"
    loading="lazy"
    decoding="async"
  />
</template>

<script setup>
defineProps({
  nome: { type: String, required: true },
  alt: { type: String, required: true },
  tamanhos: { type: String, default: '100vw' },
})
</script>
