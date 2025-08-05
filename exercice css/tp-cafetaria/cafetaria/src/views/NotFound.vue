<script setup>

</script>

<template >

  <div  class="text-red-500 flex flex-col justify-center text-[20px]  font-sans items-center h-screen">
      <h1 class="text-[20rem]">404</h1>
      <h1>Page non trouvée</h1>
      <p>Oups ! La page que vous recherchez n'existe pas.</p>
      <RouterLink :to="'/'">Retour à l'accueil</RouterLink>
  </div>

</template>

<style scoped>


</style>
