<template>
  <section id="localizacao" class="secao localizacao">
    <div>
      <h2>Fácil acesso, perto de tudo</h2>
      <p class="abertura">Localizado na Chácara dos Poderes, em Campo Grande, um refúgio natural a poucos minutos da cidade. Acesso fácil e indicações fornecidas no momento da reserva.</p>
      <dl>
        <div><dt>Endereço</dt><dd>Estr. Né Oito, 362, Chácara dos Poderes, Campo Grande, MS</dd></div>
        <div><dt>WhatsApp e telefone</dt><dd><a :href="WA_BASE" target="_blank" rel="noopener">(67) 99982-6656</a></dd></div>
        <div><dt>Instagram</dt><dd><a href="https://instagram.com/cabanadopark" target="_blank" rel="noopener">@cabanadopark</a></dd></div>
      </dl>
      <a href="https://www.google.com/maps/search/?api=1&query=Cabana+Do+Park+Campo+Grande+MS" target="_blank" rel="noopener" class="botao botao-verde">Traçar rota no Google Maps</a>
    </div>
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3739.0414847627057!2d-54.52598932476001!3d-20.4223739810795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9486e989bb26f78b%3A0xd4b6fc4258a10f18!2sCabana%20Do%20park!5e0!3m2!1spt-BR!2sbr!4v1774374507666!5m2!1spt-BR!2sbr"
      title="Mapa com a localização da Cabana do Park" allowfullscreen loading="lazy"
    ></iframe>
  </section>
</template>

<script setup>
import { WA_BASE } from '../config.js'
</script>
