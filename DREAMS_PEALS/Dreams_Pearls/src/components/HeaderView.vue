<script setup>
import { inject } from 'vue'

const cart = inject('cart')
</script>

<template>
  <nav class="flex items-center justify-between bg-white shadow-lg px-10 py-2 mx-auto">
    <div>
      <img src="/logo_perl.png" alt="Dreams-Pearls-logo" class=" rounded-full w-20 mr-2 " />
    </div>
    <div class="flex justify-center gap-6 ">
      <RouterLink :to="'/'" class="hover:text-pink-400">Accueil</RouterLink>
      <RouterLink to="/product" class="hover:text-pink-400">Produit</RouterLink>
      <RouterLink to='/about' class="hover:text-pink-400">A propos</RouterLink>
      <RouterLink to='/contact'class="hover:text-pink-400">Contact</RouterLink>
    </div>
    <RouterLink :to="'/panier'" class="flex gap-3 hover:text-pink-400">
      
        <svg
          fill="#000000"
          width="24px"
          height="24px"
          viewBox="0 0 1024 1024"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
          <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
          <g id="SVGRepo_iconCarrier">
            <path
              d="M1015.66 284a31.82 31.82 0 0 0-25.998-13.502H310.526l-51.408-177.28c-20.16-69.808-68.065-77.344-87.713-77.344H34.333c-17.569 0-31.777 14.224-31.777 31.776S16.78 79.425 34.332 79.425h137.056c4.336 0 17.568 0 26.593 31.184l176.848 649.936c3.84 13.712 16.336 23.183 30.591 23.183h431.968c13.409 0 25.376-8.4 29.905-21.024l152.256-449.68c3.504-9.744 2.048-20.592-3.888-29.024zM815.026 720.194H429.539L328.387 334.066h616.096zM752.003 848.13c-44.192 0-80 35.808-80 80s35.808 80 80 80 80-35.808 80-80-35.808-80-80-80zm-288 0c-44.192 0-80 35.808-80 80s35.808 80 80 80 80-35.808 80-80-35.808-80-80-80z"
            ></path>
          </g>
        </svg>
      
      <span class="text-xl">Panier</span>
      <span class="font-bold text-pink-600">({{ cart.length }})</span>
    </RouterLink>
  </nav>
</template>

<style scoped>

</style>