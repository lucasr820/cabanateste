<template>
  <section id="avaliacoes" class="secao avaliacoes">
    <div class="nota">
      <h2>O que nossos hóspedes dizem</h2>
      <p><strong>4,5</strong> 15 avaliações no Google</p>
    </div>
    <ul>
      <li v-for="review in reviews" :key="review.name">
        <blockquote>{{ review.text }}</blockquote>
        <p>{{ review.name }}, <span aria-label="5 estrelas">★★★★★</span></p>
      </li>
    </ul>
  </section>
</template>

<script setup>
const reviews = [
  {
    name: 'Ana Paula S.',
    text: 'Lugar aconchegante, limpo, silencioso e romântico. Banheira quentinha e cama muito confortável! Superou todas as nossas expectativas.',
  },
  {
    name: 'Marcos R.',
    text: 'Perfeito para relaxar e ficar em paz. A privacidade é total, o ambiente é lindo. Nos sentimos em outro mundo estando tão perto da cidade.',
  },
  {
    name: 'Camila F.',
    text: 'Tudo muito lindo e maravilhoso. A decoração é impecável e a estrutura do lugar é de dar inveja. Com certeza voltaremos em breve!',
  },
  {
    name: 'Rafael & Ju',
    text: 'Experiência incrível! O atendimento é excelente, muito atenciosos. A cabana é gostosa, limpa e com tudo que precisamos para relaxar.',
  },
]
</script>
