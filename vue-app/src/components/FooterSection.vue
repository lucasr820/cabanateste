<template>
  <footer class="rodape">
    <div>
      <MarcaCabana />
      <p>Um refúgio exclusivo para momentos inesquecíveis em Campo Grande, MS.</p>
    </div>
    <nav aria-label="Rodapé">
      <a href="#sobre">Sobre</a>
      <a href="#calendario">Calendário</a>
      <a href="#diferenciais">Diferenciais</a>
      <a href="#galeria">Galeria</a>
      <a href="#avaliacoes">Avaliações</a>
      <a href="#localizacao">Localização</a>
    </nav>
    <div class="rodape-contato">
      <a :href="WA_BASE" target="_blank" rel="noopener">(67) 99982-6656</a>
      <a href="https://instagram.com/cabanadopark" target="_blank" rel="noopener">@cabanadopark</a>
      <a href="#localizacao">Chácara dos Poderes, Campo Grande, MS</a>
    </div>
    <p class="direitos">© 2026 Cabana do Park. Todos os direitos reservados.</p>
  </footer>
</template>

<script setup>
import MarcaCabana from './MarcaCabana.vue'
import { WA_BASE } from '../config.js'
</script>
