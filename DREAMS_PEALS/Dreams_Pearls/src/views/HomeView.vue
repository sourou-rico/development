<script setup></script>

<template>
  <!-- SECTION D’ACCUEIL -->
<section class="relative h-[50vh]">
  <!-- Image de fond -->
  <img
    src="/image_home.jpg"
    alt="Dreams Pearls"
    class="absolute inset-0 w-full h-full object-cover opacity-80"
  />

  <!-- Message centré -->
  <div class="relative z-10 flex items-center justify-center h-full">
    <div class="bg-white bg-opacity-90 p-8 rounded-2xl shadow-lg text-center max-w-xl">
      <h1 class="text-4xl font-bold text-pink-500 mb-4">Bienvenue chez Dreams Pearls</h1>
      <p class="text-gray-700 text-lg mb-6">
        Découvrez l'élégance des perles faites à la main, inspirées par vos rêves.
      </p>
      <RouterLink to="/boutique" class="inline-block bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600 transition">
        Explorer la boutique
      </RouterLink>
    </div>
  </div>
</section>


<!-- Suite de la page -->
<section class="py-16 px-6 bg-gray-100 text-center">
  <h2 class="text-2xl font-semibold text-gray-800 mb-4">Nos Collections</h2>
  <p class="text-gray-600 max-w-xl mx-auto mb-10">
    Des perles sélectionnées avec soin, montées à la main pour sublimer chaque instant de votre vie.
  </p>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
    <!-- Carte 1 : Bracelets -->
    <div class="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      <img src="/home_bracelet.jpg" alt="Bracelets" class="w-full h-48 object-cover">
      <div class="p-6">
        <h3 class="text-lg font-bold text-pink-500 mb-2">Bracelets</h3>
        <p class="text-gray-600 text-sm">Des créations uniques pour sublimer votre poignet.</p>
        <RouterLink to="/boutique#bracelets" class="text-pink-500 mt-4 inline-block hover:underline">Voir plus</RouterLink>
      </div>
    </div>

    <!-- Carte 2 : Colliers -->
    <div class="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      <img src="/home_collier.jpg" alt="Colliers" class="w-full h-48 object-cover">
      <div class="p-6">
        <h3 class="text-lg font-bold text-pink-500 mb-2">Colliers</h3>
        <p class="text-gray-600 text-sm">Des perles élégantes pour chaque occasion.</p>
        <RouterLink to="/boutique#colliers" class="text-pink-500 mt-4 inline-block hover:underline">Voir plus</RouterLink>
      </div>
    </div>

    <!-- Carte 3 : Boucles d'oreilles -->
    <div class="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      <img src="/home_boucle.jpg" alt="Boucles d'oreilles" class="w-full h-48 object-cover">
      <div class="p-6">
        <h3 class="text-lg font-bold text-pink-500 mb-2">Boucles d'oreilles</h3>
        <p class="text-gray-600 text-sm">Raffinement et légèreté en un seul bijou.</p>
        <RouterLink to="/boutique#boucles" class="text-pink-500 mt-4 inline-block hover:underline">Voir plus</RouterLink>
      </div>
    </div>
  </div>
</section>

   
</template>

<style scoped></style>
