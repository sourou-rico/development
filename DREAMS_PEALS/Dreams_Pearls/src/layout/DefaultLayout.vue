<script setup>
import FooterView from '@/components/FooterView.vue'
import HeaderView from '@/components/HeaderView.vue'
import { ref, provide } from 'vue'

// Panier partagé
const cart = ref([])

// Fournir le panier à tous les composants enfants
provide('cart', cart)
</script>

<template>
  <HeaderView></HeaderView>
  <main>
    <slot></slot>
  </main>
  <FooterView></FooterView>
</template>

<style scoped></style>
