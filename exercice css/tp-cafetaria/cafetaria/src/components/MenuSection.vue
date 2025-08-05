<script setup>
defineProps({
  title: String,
  items: Array
})
</script>

<template>
 <section class="mb-16">
    <h2 class="text-3xl font-bold text-center bg-gradient-to-r from-brown-700 via-amber-600 to-yellow-500 bg-clip-text text-transparent mb-10">
      {{ title }}
    </h2>
    <!-- class="bg-white shadow-md rounded-2xl p-4 transform transition duration-300 hover:scale-105 hover:shadow-2xl hover:ring-1 hover:ring-amber-400" -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
      <div v-for="(item, index) in items" :key="index" class="bg-white p-5 rounded-2xl shadow-lg hover:scale-105 ease-in duration-500 hover:shadow-2xl hover:ring-1 hover:ring-amber-400">
        <div class="h-48 w-full bg-gray-100 rounded-xl mb-4 overflow-hidden shadow-inner">
          <img :src="item.image" alt="" class="object-cover w-full h-full rounded-xl" />
        </div>
        <h4 class="text-xl font-semibold text-brown-700 mb-1">{{ item.name }}</h4>
        <p class="text-gray-600 mb-2">{{ item.description }}</p>
        <p class="text-amber-600 font-bold">{{ item.price }} FCFA</p>
      </div>
    </div>
  </section>
</template>

<style scoped>

</style>
