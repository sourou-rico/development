<script setup>
import { inject, ref, computed, watch } from 'vue'

// 🔌 Récupération du panier depuis le contexte
const cart = inject('cart')

// 🧮 Liste locale réactive des produits groupés avec quantité
const produitsAffichés = ref([])

// 🔄 Synchronisation automatique avec le panier
watch(
  cart,
  () => {
    const map = new Map()
    cart.value.forEach((produit) => {
      if (!map.has(produit.name)) {
        map.set(produit.name, { ...produit, quantité: 1 })
      } else {
        map.get(produit.name).quantité++
      }
    })
    produitsAffichés.value = Array.from(map.values())
  },
  { immediate: true } // exécute dès le montage
)

// 💰 Calcul du sous-total
const sousTotal = computed(() =>
  produitsAffichés.value.reduce(
    (total, produit) => total + produit.quantité * parseFloat(produit.prix),
    0
  )
)

const fraisLivraison = 5.0
const total = computed(() => sousTotal.value + fraisLivraison)

// 🔁 Met à jour le panier global en fonction des quantités locales
const mettreAJourQuantité = () => {
  cart.value = []
  produitsAffichés.value.forEach((produit) => {
    for (let i = 0; i < produit.quantité; i++) {
      cart.value.push({
        name: produit.name,
        prix: produit.prix,
        path: produit.path,
      })
    }
  })
}

// 🎉 Popup de confirmation
const showPopup = ref(false)
const commander = () => {
  showPopup.value = true
  setTimeout(() => {
    showPopup.value = false
    cart.value = [] // vide le panier après confirmation
  }, 3000)
}
</script>

<template>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
    <!-- 🛒 Bloc 1 : Liste des produits -->
    <div>
      <h2 class="text-xl font-bold mb-4">Votre panier</h2>
      <div
        v-for="produit in produitsAffichés"
        :key="produit.name + produit.prix"
        class="flex items-center justify-between border-b py-3"
      >
        <div>
          <p class="font-semibold">{{ produit.name }}</p>
          <label class="text-sm text-gray-600">Quantité :</label>
          <select
            v-model.number="produit.quantité"
            @change="mettreAJourQuantité"
            class="ml-2 border rounded px-2 py-1 text-sm"
          >
            <option v-for="n in 10" :key="n" :value="n">{{ n }}</option>
          </select>
        </div>
        <p class="text-pink-600 font-bold">
          {{ (produit.quantité * parseFloat(produit.prix)).toFixed(2) }} €
        </p>
      </div>
    </div>

    <!-- 🧾 Bloc 2 : Résumé et total -->
    <div class="p-6 bg-gray-100 rounded shadow">
      <h2 class="text-xl font-bold mb-4">Résumé</h2>
      <div class="flex justify-between mb-2">
        <span>Sous-total :</span>
        <span>{{ sousTotal.toFixed(2) }} €</span>
      </div>
      <div class="flex justify-between mb-2">
        <span>Livraison :</span>
        <span>{{ fraisLivraison.toFixed(2) }} €</span>
      </div>
      <div class="flex justify-between font-bold text-lg mt-4 border-t pt-2">
        <span>Total :</span>
        <span>{{ total.toFixed(2) }} €</span>
      </div>

      <button
        @click="commander"
        class="mt-6 w-full bg-pink-600 hover:bg-pink-700 text-white py-2 rounded shadow"
      >
        Commander
      </button>
    </div>
  </div>

  <!-- ✅ Popup de confirmation -->
  <div
    v-if="showPopup"
    class="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center z-50"
  >
    <div class="bg-white p-8 rounded shadow-lg text-center">
      <h2 class="text-xl font-bold text-green-600 mb-2">🎉 Commande réussie !</h2>
      <p class="text-gray-700">Votre commande est prise en charge.</p>
    </div>
  </div>
</template>
