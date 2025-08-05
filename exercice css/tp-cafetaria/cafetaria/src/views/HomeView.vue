<script setup>


</script>

<template>
  <section class="text-white text-center bg-[url(../assets/banner-bg.png)] bg-blend-darken bg-cover py-12 px-4 lg:py-24 lg:px-6 rounded-lg" style="background-color: rgba(0, 0, 0, 0.5)">
    <!-- Image de fond -->

    <!-- Texte centré par-dessus -->

      <h1 class="text-3xl lg:text-5xl font-bold mb-4">Bienvenue au CaféDélice</h1>
        <p class="text-lg lg:text-xl mb-8">
          Savourez l'instant avec un bon café, une ambiance chaleureuse et des produits artisanaux.
        </p>
        <button class="bg-[#8B4513] hover:bg-[#6e3611] px-6 py-3 rounded-full text-white">
          <RouterLink to="/menu">Jetez un œil à notre menu et régalez-vous !</RouterLink>
        </button>
  </section>


  <section class="py-16 bg-white text-center ]" >
  <h2 class="text-3xl font-bold text-brown-700 mb-6">Nos Spécialités</h2>
  <p class="max-w-2xl mx-auto text-gray-600 mb-10">
    Découvrez nos cafés soigneusement sélectionnés, nos pâtisseries artisanales et nos boissons réconfortantes. Un moment d’exception vous attend à chaque gorgée.
  </p>

  <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto px-4">
    <div class="p-6 shadow-md rounded-2xl  hover:scale-105 ease-in duration-400">
      <img src="/expresso_cafe.jpg" alt="Espresso" class="w-full h-48 object-cover rounded-xl mb-4" />
      <h3 class="text-xl font-semibold text-brown-700 mb-2">Espresso Intense</h3>
      <p class="text-gray-600">Un café corsé, parfait pour démarrer votre journée avec énergie.</p>
    </div>

    <div class="p-6 shadow-md rounded-2xl hover:scale-105 ease-in duration-400">
      <img src="/croissant_beurre.jpg" alt="Croissant" class="w-full h-48 object-cover rounded-xl mb-4" />
      <h3 class="text-xl font-semibold text-brown-700 mb-2">Croissant Beurre</h3>
      <p class="text-gray-600">Fait maison tous les matins, croustillant et fondant à souhait.</p>
    </div>

    <div class="p-6 shadow-md rounded-2xl hover:scale-105 ease-in duration-400">
      <img src="/latte_douceur.jpg" alt="Latte" class="w-full h-48 object-cover rounded-xl mb-4" />
      <h3 class="text-xl font-semibold text-brown-700 mb-2">Latte Douceur</h3>
      <p class="text-gray-600">Une mousse légère sur un café doux, parfait pour l’après-midi.</p>
    </div>
  </div>
</section>

<!-- publicité -->
<section class="bg-[url(../assets/BG-12.png)]  flex ">
  <div class="w-[50%] rounded-lg p-[5%]">
    <div class="rounded-lg">
      <img src="../assets/boulangerie_2.jpg" alt="image" class=" inline-block rounded-lg w-[100%] h-[100%]">
    </div>
  </div>

<p class="w-[50%] p-[10%] text-[2em] pl-5  text-black text-3xl text-center"  >
  Dans une ambiance chaleureuse et conviviale, nous vous invitons à savourer nos cafés d'exception,
 nos viennoiseries maison et nos spécialités du jour.
</p>
</section>

<section class="bg-[url(../assets/BG-12.png)]  flex flex-row-reverse">

  <div class="w-[50%] rounded-lg p-[5%]">
    <div class="rounded-lg">
      <img src="../assets/saveur.jpg" alt="image" class=" inline-block rounded-lg w-[100%] h-[100%]">
    </div>
  </div>

  <p class="w-[50%] p-[10%] text-[2em] pl-5  text-black text-3xl text-center">
     Des saveurs authentiques, un accueil souriant, et une atmosphère qui fait du bien.
  </p>

</section>

<section class="bg-[url(../assets/BG-12.png)]  flex ">

  <div class="w-[50%] rounded-lg p-[5%]">
    <div class="rounded-lg">
      <img src="../assets/cafe.jpeg" alt="image" class=" inline-block rounded-lg w-[100%] h-[100%]">
    </div>
  </div>

<p class="w-[50%] p-[10%] text-[2em] pl-5  text-black text-3xl text-center">
  Prenez place, détendez-vous, et laissez-vous porter par les arômes envoûtants du café fraîchement moulu.
Que ce soit pour une pause rapide ou un moment de partage, CaféDélice est l’endroit parfait pour se retrouver.
</p>
</section>



</template>

<style scoped>

</style>

