<script setup>
// Pas de logique JavaScript nécessaire ici pour le moment.
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
    <!-- Bloc image avec texte au centre -->
    <div class="relative h-96 shadow-xl rounded overflow-hidden">
      <img
        src="https://unsplash.it/600/400 "
        alt="Contact Visual"
        class="absolute inset-0 w-full h-full object-cover opacity-80"
      />
      <div class="absolute inset-0 flex items-center justify-center">
        <h2 class="text-3xl md:text-4xl text-white font-bold text-center drop-shadow-lg">
          Une question ? <br />Contactez-nous dès maintenant !
        </h2>
      </div>
    </div>

    <!-- Bloc formulaire -->
    <div class="bg-white shadow-lg rounded p-6">
      <h3 class="text-2xl font-bold mb-4 text-pink-600">Formulaire de contact</h3>
      <form class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700">Nom</label>
          <input
            type="text"
            class="mt-1 block w-full px-4 py-2 border rounded shadow-sm focus:ring-pink-500 focus:border-pink-500"
            placeholder="Votre nom"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            class="mt-1 block w-full px-4 py-2 border rounded shadow-sm focus:ring-pink-500 focus:border-pink-500"
            placeholder="Votre adresse email"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700">Message</label>
          <textarea
            rows="4"
            class="mt-1 block w-full px-4 py-2 border rounded shadow-sm focus:ring-pink-500 focus:border-pink-500"
            placeholder="Votre message..."
          ></textarea>
        </div>
        <button
          type="submit"
          class="bg-pink-500 text-white px-6 py-2 rounded hover:bg-pink-600 shadow-md"
        >
          Envoyer
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped></style>
