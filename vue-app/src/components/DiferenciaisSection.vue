<template>
  <section id="diferenciais" class="secao diferenciais">
    <div>
      <h2>Por que escolher a Cabana do Park?</h2>
      <p class="abertura">Uma experiência pensada em cada detalhe para que você só precise se preocupar em curtir o momento.</p>
      <dl>
        <div v-for="[titulo, texto] in ITENS" :key="titulo">
          <dt>{{ titulo }}</dt>
          <dd>{{ texto }}</dd>
        </div>
      </dl>
    </div>
    <FotoSite nome="img_2329" class="diferenciais-foto" tamanhos="(max-width: 860px) 100vw, 40vw"
      alt="Banheira ao ar livre da Cabana Raízes, ao lado do deck de madeira" />
  </section>
</template>

<script setup>
import FotoSite from './FotoSite.vue'

const ITENS = [
  ['Banheira aquecida', 'Relaxe em nossa banheira com água quente, aromáticos e toda a ambientação para um momento inesquecível.'],
  ['Ambiente romântico', 'Iluminação suave, decoração cuidadosa e atmosfera criada para encantar em cada canto da cabana.'],
  ['Silêncio e paz', 'Longe do barulho urbano. Aqui o som é só da natureza: pássaros, brisa e tranquilidade total.'],
  ['Conforto e limpeza', 'Cama premium, enxoval de qualidade, cozinha equipada e limpeza rigorosa a cada hospedagem.'],
  ['Privacidade total', 'Seu momento é só seu. Entrada exclusiva, área privativa e total discrição durante toda a estadia.'],
]
</script>
