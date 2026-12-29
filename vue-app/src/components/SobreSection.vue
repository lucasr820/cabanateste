<template>
  <section id="sobre" class="secao sobre">
    <FotoSite nome="natureza" class="sobre-foto" tamanhos="(max-width: 860px) 100vw, 45vw"
      alt="Fachada da cabana vista do jardim, com duas cadeiras de madeira entre as árvores" />
    <div>
      <h2>Um lugar onde o tempo para</h2>
      <p class="abertura">
        A Cabana do Park foi criada para quem busca um refúgio íntimo e exclusivo.
        Aqui, cada detalhe foi pensado para proporcionar uma experiência única,
        longe do barulho, perto do que realmente importa.
      </p>
      <ul class="lista-telhado">
        <li>Ambiente completamente cercado pela natureza, proporcionando paz e silêncio absolutos</li>
        <li>Ideal para casais que desejam renovar os momentos especiais com privacidade total</li>
        <li>Localizado na Chácara dos Poderes, a apenas minutos do centro de Campo Grande</li>
        <li>Ambiente decorado com requinte, limpeza impecável e conforto de alto padrão</li>
      </ul>
      <a :href="link" target="_blank" rel="noopener" class="botao botao-verde">Falar com a gente</a>
    </div>
  </section>
</template>

<script setup>
import FotoSite from './FotoSite.vue'
import { waLink } from '../config.js'
const link = waLink('Olá! Gostaria de saber mais sobre a Cabana do Park.')
</script>
