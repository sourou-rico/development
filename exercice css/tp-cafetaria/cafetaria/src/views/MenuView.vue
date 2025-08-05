<script setup>
import MenuSection from '@/components/MenuSection.vue'

const coffees = [
  { name: 'Espresso', description: 'Espresso intense.', price: 1300, image: '/expresso-intense.jpg' },
  { name: 'Cappuccino', description: 'Cappuccino onctueux.', price: 2300, image: '/capuccino.jpg' },
  { name: 'Latte', description: 'Latte douceur.', price: 2200, image: '/latte.jpg' },
  { name: 'Macchiato Caramel', description: 'Caramel fondant sur mousse de lait.', price: 2700, image: '/Macchiato.jpg' },
  { name: 'Café glacé', description: 'Fraîcheur intense et caféine.', price: 2000, image: '/Café_glacé_maison.jpg' }
]

const pastries = [
  { name: 'Croissant', description: 'Pur beurre, croustillant et doré.', price: 1000, image: '/croissants_pur_beurre.jpeg' },
  { name: 'Pain au chocolat', description: 'Artisanal et généreux.', price: 1200, image: '/pain_chocolat.jpg' },
  { name: 'Muffin aux fruits', description: 'Moelleux et fruité.', price: 2100, image: '/muffins_moelleux.jpg' },
  { name: 'Tartelette aux fruits', description: 'Fruits de saison, pâte sablée.', price: 2500, image: '/tartelette.jpg' },
  { name: 'Cookie géant', description: 'Chocolat fondant et croustillant.', price: 1300, image: '/cookies_geants.jpg' }
]

const coldDrinks = [
  { name: 'Smoothie maison', description: 'Fruits mixés à la minute.', price: 1800, image: '/smoothie_maison.jpg' },
  { name: 'Jus pressé', description: 'Orange, pomme ou carotte.', price: 1750, image: '/jus_presses.jpg' },
  { name: 'Thé glacé', description: 'Citron-menthe rafraîchissant.', price: 1850, image: '/the_citron_menthe.jpg' },
  { name: 'Limonade artisanale', description: 'Maison et pétillante.', price: 1700, image: '/limonade.jpg' }
]

const snacks = [
  { name: 'Tartine salée', description: 'Pain grillé, garniture du jour.', price: 3000, image: '/tartine_sale.jpg' },
  { name: 'Quiche maison', description: 'Aux légumes ou lardons.', price: 3500, image: '/quiche.jpeg' },
  { name: 'Salade fraîche', description: 'Croquante et équilibrée.', price: 3000, image: '/salades_fraiches.jpg' }
]
</script>

<template>
  <div class="py-16 bg-gray-50 min-h-screen">
    <MenuSection title="Nos Cafés" :items="coffees" />
    <MenuSection title="Viennoiseries & Gourmandises" :items="pastries" />
    <MenuSection title="Boissons fraîches" :items="coldDrinks" />
    <MenuSection title="Petite restauration" :items="snacks" />
  </div>

  <!-- contenu menu -->








</template>

<style scoped>

</style>
