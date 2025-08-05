<script setup>

</script>

<template>
  <footer class="bg-gray-900 text-white py-8">
    <div class="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- Colonne 1 : Logo ou nom -->
      <div>
        <h2 class="text-2xl font-bold text-pink-300">Dreams pearls</h2>
        <p class="text-sm mt-2">Bijoux faits main avec passion et raffinement.</p>
      </div>

      <!-- Colonne 2 : Liens rapides -->
      <div>
        <h3 class="font-semibold text-lg mb-2">Liens</h3>
        <ul class="space-y-1 text-sm">
          <li><RouterLink to="/" class="hover:text-pink-400">Accueil</RouterLink></li>
          <li><RouterLink to="/" class="hover:text-pink-400">Produit</RouterLink></li>
          <li><RouterLink to="/" class="hover:text-pink-400">À propos</RouterLink></li>
          <li><RouterLink to="/" class="hover:text-pink-400">Contact</RouterLink></li>
        </ul>
      </div>

      <!-- Colonne 3 : Réseaux sociaux -->
      <div>
        <h3 class="font-semibold text-lg mb-2">Suivez-nous</h3>
        <div class="flex space-x-4">
          <a href="#" class="hover:text-pink-400">Facebook</a>
          <a href="#" class="hover:text-pink-400">Instagram</a>
          <a href="#" class="hover:text-pink-400">TikTok</a>
        </div>
      </div>
    </div>
    <hr class="m-8">
    <!-- Ligne de bas de page -->
    <div class="mt-8 text-center text-xs text-gray-400">
      &copy; {{ new Date().getFullYear() }} Perles Élégance. Tous droits réservés.
    </div>
  </footer>
</template>

<style scoped>

</style>