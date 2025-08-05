<script setup>
import FooterComponent from '@/components/FooterComponent.vue';
import HeaderComponent from '@/components/HeaderComponent.vue';
import ProductComponent from '@/components/ProductComponent.vue';

const images = [
  { image: new URL(`@/assets/images/accessoires/a1.jpg`, import.meta.url).href },
  { image: new URL(`@/assets/images/accessoires/a2.jpg`, import.meta.url).href },
  { image: new URL(`@/assets/images/accessoires/a3.jpg`, import.meta.url).href },
  { image: new URL(`@/assets/images/accessoires/a4.jpg`, import.meta.url).href },
  { image: new URL(`@/assets/images/accessoires/a5.jpg`, import.meta.url).href },
  { image: new URL(`@/assets/images/accessoires/a6.jpg`, import.meta.url).href },
  { image: new URL(`@/assets/images/accessoires/a7.jpg`, import.meta.url).href },
  { image: new URL(`@/assets/images/accessoires/a9.jpg`, import.meta.url).href },
].map(i => i.image);
</script>
<template>
  <HeaderComponent/>
  <ProductComponent/>
  <div class="container mx-auto px-4 py-10">
    <h2 class="text-3xl font-serif text-center text-indigo-700 mb-10 italic">Nos Accessoires en perles pour nos réalisations</h2>

    <!-- Grid avec 4 éléments par ligne et espace entre les hexagones -->
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 justify-items-center">
      <div
        v-for="(image, index) in images"
        :key="index"
        class="group w-64 h-64 relative"
      >
        <!-- Hexagone avec bordure indigo -->
        <div class="clip-hexagon w-full h-full group-hover:border-indigo-600 transition-all duration-300 overflow-hidden shadow-lg group-hover:shadow-2xl">
          <img
            :src="image"
            alt="Produit hexagonal"
            class="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </div>
  <FooterComponent/>
</template>


<style scoped>
/* Applique la forme hexagonale avec une bordure douce et une couleur de bordure indigo */
.clip-hexagon {
  clip-path: polygon(
    25% 6.7%,
    75% 6.7%,
    100% 50%,
    75% 93.3%,
    25% 93.3%,
    0% 50%
  );
  border-radius: 1rem;
}
</style>
