<script setup>
// rien à ajouter ici pour le moment
</script>


<template>
   <div>
    <!-- Barre d'ouverture -->
    <div class="bg-gray-900 text-white text-sm text-center py-2">
      Nous sommes ouverts tous les jours de 9h à 21h
    </div>

    <!-- Header principal -->
    <header class="p-4 shadow-md bg-white">
      <div class="flex flex-col items-center justify-center space-y-4 sm:space-y-0 sm:flex-row sm:justify-between">
        <!-- Logo -->
        <div class="text-2xl font-bold text-brown-700">
          CaféDélice
        </div>

        <!-- Navigation -->
        <nav class="flex flex-col items-center space-y-2 sm:space-y-0 sm:flex-row sm:space-x-6">
          <RouterLink to="/" class="text-gray-700 hover:text-brown-700">Accueil</RouterLink>
          <RouterLink to="/apropos" class="text-gray-700 hover:text-brown-700">À propos</RouterLink>
          <RouterLink to="/menu" class="text-gray-700 hover:text-brown-700">Menu</RouterLink>
          <RouterLink to="/reservation" class="text-gray-700 hover:text-brown-700">Réservation</RouterLink>
        </nav>
      </div>
    </header>
  </div>
</template>




