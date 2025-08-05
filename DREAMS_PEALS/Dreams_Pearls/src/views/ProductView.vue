<script setup>
import { ref, inject } from 'vue'

const bracelets = [
  { name: 'Bracelet en perles roses', prix: '12.90', path: 'https://unsplash.it/300/200?image=101' },
  { name: 'Bracelet chic doré', prix: '15.50', path: 'https://unsplash.it/300/200?image=102' },
  { name: 'Bracelet bohème blanc', prix: '11.00', path: 'https://unsplash.it/300/200?image=103' },
  { name: 'Bracelet noir élégant', prix: '13.30', path: 'https://unsplash.it/300/200?image=104' },
  { name: 'Bracelet ethnique multicolore', prix: '16.80', path: 'https://unsplash.it/300/200' },
  { name: 'Bracelet minimaliste argenté', prix: '14.20', path: 'https://unsplash.it/300/200?image=106' },
  { name: 'Bracelet pendentif cœur', prix: '17.00', path: 'https://unsplash.it/300/200?image=107' },
  { name: 'Bracelet perles de bois', prix: '10.90', path: 'https://unsplash.it/300/200?image=108' },
  { name: 'Bracelet turquoise', prix: '12.50', path: 'https://unsplash.it/300/200?image=109' },
  { name: 'Bracelet Dream Pearls', prix: '18.00', path: 'https://unsplash.it/300/200?image=110' },
]

const colliers = [
  { name: 'Collier perles d\’eau douce', prix: '24.90', path: 'https://unsplash.it/300/200?image=201' },
  { name: 'Collier chaîne dorée', prix: '29.50', path: 'https://unsplash.it/300/200?image=202' },
  { name: 'Collier style bohème', prix: '22.00', path: 'https://unsplash.it/300/200?image=203' },
  { name: 'Collier pierre naturelle', prix: '26.30', path: 'https://unsplash.it/300/200?image=204' },
  { name: 'Collier minimaliste', prix: '19.80', path: 'https://unsplash.it/300/200?image=205' },
  { name: 'Collier double rang', prix: '28.20', path: 'https://unsplash.it/300/200?image=206' },
  { name: 'Collier lune et étoiles', prix: '25.00', path: 'https://unsplash.it/300/200?image=207' },
  { name: 'Collier pendentif cœur', prix: '30.90', path: 'https://unsplash.it/300/200?image=208' },
  { name: 'Collier Dream Pearls', prix: '27.50', path: 'https://unsplash.it/300/200?image=209' },
  { name: 'Collier artisanal doré', prix: '31.00', path: 'https://unsplash.it/300/200?image=210' },
]

const boucles = [
  { name: 'Boucles pendantes or', prix: '14.90', path: 'https://unsplash.it/300/200?image=301' },
  { name: 'Créoles argentées', prix: '13.50', path: 'https://unsplash.it/300/200?image=302' },
  { name: 'Boucles perles nacrées', prix: '15.00', path: 'https://unsplash.it/300/200?image=303' },
  { name: 'Boucles bohèmes', prix: '11.30', path: 'https://unsplash.it/300/200?image=304' },
  { name: 'Boucles minimalistes', prix: '12.80', path: 'https://unsplash.it/300/200?image=305' },
  { name: 'Boucles dorées fantaisie', prix: '16.20', path: 'https://unsplash.it/300/200?image=306' },
  { name: 'Boucles florales', prix: '10.00', path: 'https://unsplash.it/300/200?image=307' },
  { name: 'Boucles Dream Pearls', prix: '18.90', path: 'https://unsplash.it/300/200?image=308' },
  { name: 'Clous d\’oreilles simples', prix: '9.50', path: 'https://unsplash.it/300/200?image=309' },
  { name: 'Boucles longues élégantes', prix: '17.00', path: 'https://unsplash.it/300/200?image=310' },
]

const collections = [
  { nom: 'Bracelets', produits: bracelets },
  { nom: 'Colliers', produits: colliers },
  { nom: "Boucles d'oreilles", produits: boucles },
]

const cart = inject('cart')
const currentIndex = ref(0)

const estDansLePanier = (produit) => {
  return cart.value.some(p => p.name === produit.name)
}

const ajouterAuPanier = (produit) => {
  if (!estDansLePanier(produit)) {
    cart.value.push(produit)
  }
}

const retirerDuPanier = (produit) => {
  cart.value = cart.value.filter(p => p.name !== produit.name)
}

const nextCollection = () => {
  currentIndex.value = (currentIndex.value + 1) % collections.length
}

const prevCollection = () => {
  currentIndex.value = (currentIndex.value - 1 + collections.length) % collections.length
}
</script>

<template>
  <div class="relative p-6">
    <div class="flex justify-between items-center mb-6">
      <button @click="prevCollection" class="text-3xl px-4 hover:text-pink-600">‹</button>
      <h2 class="text-3xl font-bold text-pink-600 uppercase tracking-wide">
        {{ collections[currentIndex].nom }}
      </h2>
      <button @click="nextCollection" class="text-3xl px-4 hover:text-pink-600">›</button>
    </div>

    <transition name="fade" mode="out-in">
      <div :key="collections[currentIndex].nom" class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div
          v-for="produit in collections[currentIndex].produits"
          :key="produit.name"
          class="border p-4 rounded shadow"
        >
          <img :src="produit.path" class="w-full h-48 object-cover rounded mb-2" />
          <h3 class="text-lg font-semibold">{{ produit.name }}</h3>
          <p class="text-pink-600 font-bold">{{ produit.prix }} €</p>

          <button
            v-if="!estDansLePanier(produit)"
            @click="ajouterAuPanier(produit)"
            class="mt-2 bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600"
          >
            Ajouter au panier
          </button>

          <button
            v-else
            @click="retirerDuPanier(produit)"
            class="mt-2 bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-600"
          >
            Retirer du panier
          </button>
        </div>
      </div>
    </transition>

    <!-- Points indicateurs -->
    <div class="flex justify-center mt-6 space-x-2">
      <span
        v-for="(col, index) in collections"
        :key="col.nom"
        class="w-3 h-3 rounded-full cursor-pointer"
        :class="{
          'bg-pink-500': index === currentIndex,
          'bg-gray-300': index !== currentIndex
        }"
        @click="currentIndex = index"
      ></span>
    </div>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.4s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
