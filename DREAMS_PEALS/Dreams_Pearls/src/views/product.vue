<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const produits = ref([])

onMounted(async () => {
  const res = await axios.get('http://localhost:3000/api/produits')
  produits.value = res.data
})
</script>

<template>
  <div class="p-6">
    <h2 class="text-2xl font-bold mb-4 text-pink-600">Produits</h2>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div v-for="produit in produits" :key="produit.id" class="border p-4 rounded shadow">
        <img :src="produit.image" class="w-full h-48 object-cover mb-2" />
        <h3 class="text-lg font-semibold">{{ produit.nom }}</h3>
        <p class="text-pink-600 font-bold">{{ produit.prix }} €</p>
      </div>
    </div>
  </div>
</template>
