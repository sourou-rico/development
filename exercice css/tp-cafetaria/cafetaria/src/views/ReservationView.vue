<script setup>
import { ref } from 'vue'

const sectionIndex = ref(0)

const nextSection = () => {
  sectionIndex.value = (sectionIndex.value + 1) % 3
}
</script >

<template>
  <div class="relative min-h-screen flex flex-col items-center justify-center bg-amber-50 p-6 font-sans">
    <!-- Section dynamique -->
    <transition name="fade" mode="out-in">
      <div :key="sectionIndex" class="max-w-xl text-center space-y-6 bg-white p-6 rounded-2xl shadow-lg">
        <template v-if="sectionIndex === 0">
          <h2 class="text-3xl font-bold text-brown-700 font-serif tracking-wide">Réserver un moment privilégié</h2>
          <p class="text-lg text-gray-700 leading-relaxed">
            Vous souhaitez réserver une table pour un moment privilégié entre amis, en famille ou pour une réunion conviviale ?
          </p>
          <p class="text-sm text-gray-600 tracking-wide">Nous sommes ouverts tous les jours de 9h à 21h</p>
        </template>

        <template v-else-if="sectionIndex === 1">
          <h2 class="text-3xl font-bold text-brown-700 mb-2 font-serif tracking-wide">Réservez en toute simplicité</h2>
          <p class="text-lg text-gray-700 leading-relaxed">
            Réservations par téléphone ou directement en ligne. Remplissez le formulaire ci-dessous :
          </p>

          <form class="flex flex-col space-y-4 text-left text-gray-800" @submit.prevent="">
            <div>
              <label for="name" class="block text-sm font-semibold text-gray-700 mb-1">Nom</label>
              <input id="name" type="text" class="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="Votre nom" />
            </div>

            <div>
              <label for="email" class="block text-sm font-semibold text-gray-700 mb-1">Email</label>
              <input id="email" type="email" class="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="exemple@mail.com" />
            </div>

            <div>
              <label for="contact" class="block text-sm font-semibold text-gray-700 mb-1">Téléphone</label>
              <input id="contact" type="tel" class="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="Votre numéro" />
            </div>

            <div>
              <label for="date" class="block text-sm font-semibold text-gray-700 mb-1">Date</label>
              <input id="date" type="date" class="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>

            <div>
              <label for="time" class="block text-sm font-semibold text-gray-700 mb-1">Heure</label>
              <input id="time" type="time" class="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500" />
            </div>

            <div>
              <label for="people" class="block text-sm font-semibold text-gray-700 mb-1">Nombre de personnes</label>
              <input id="people" type="number" min="1" class="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500" placeholder="Ex: 4" />
            </div>

            <button class="bg-amber-500 hover:bg-brown-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md transition duration-300 ease-in-out">
              Réserver maintenant
            </button>
          </form>

          <p class="text-sm text-gray-600 pt-4 tracking-wide leading-relaxed">
            Nous vous contacterons rapidement pour confirmer votre réservation.<br />
            Nous avons hâte de vous accueillir autour d’un bon café !
          </p>
        </template>

        <template v-else-if="sectionIndex === 2">
          <h2 class="text-3xl font-bold text-brown-700 font-serif tracking-wide">Événement spécial ?</h2>
          <p class="text-lg text-gray-700 leading-relaxed">
            Pour des événements (anniversaires, brunchs, petits déjeuners pros), n’hésitez pas à nous contacter directement pour un service personnalisé.
          </p>
        </template>
      </div>
    </transition>

    <!-- Image incitative pour passer à la section suivante -->
    <img
      src="/main_indication.jpg"
      alt="Suivant"
      class="w-10 mt-6 cursor-pointer animate-bounce hover:scale-110 transition"
      @click="nextSection"
    />
  </div>
</template>




<style scoped>
/* .input {
  @apply p-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500;
} */

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
