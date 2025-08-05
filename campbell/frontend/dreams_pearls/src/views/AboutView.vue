<script setup>
import FooterComponent from '@/components/FooterComponent.vue';
import HeaderComponent from '@/components/HeaderComponent.vue';
import slideComponent from '@/components/slideComponent.vue'
import {ref, onMounted, onUnmounted} from 'vue';

const images = ref([
  { href: new URL('@/assets/images/fond1.jpg', import.meta.url).href, alt: "fond d'écran 1" },
  { href: new URL('@/assets/images/fond5.jpg', import.meta.url).href, alt: "fond d'écran 2" },
  { href: new URL('@/assets/images/fond4.jpg', import.meta.url).href, alt: "fond d'écran 3" },
  { href: new URL('@/assets/images/fond3.jpg', import.meta.url).href, alt: "fond d'écran 6" },
]);

let currentIndex = ref(0);

function nextSlide() {
  currentIndex.value = (currentIndex.value + 1) % images.value.length;
}


let interval;
onMounted(() => {
  interval = setInterval(nextSlide, 2000);
});

onUnmounted(() => {
  clearInterval(interval);
});

function goToSlide(index) {
  currentIndex.value = index;
}

</script>

<template>
  <!-- About -->
  <HeaderComponent/>

  <div>
    <slideComponent/>

    <!-- Présentation 1 : image gauche, texte droite -->
    <div class="flex flex-col md:flex-row items-stretch bg-indigo-100">
      <!-- SLIDER -->
      <div class="slider w-full md:w-1/2 relative">
        <transition name="fade" mode="out-in">
          <div class="slide-container" :key="currentIndex">
            <img
              :src="images[currentIndex].href"
              :alt="images[currentIndex].alt"
              class="w-full object-cover shadow"
            />
            <div class="overlay absolute inset-0 bg-black opacity-20"></div> <!-- superposition noire -->
          </div>
        </transition>

        <!-- Pagination -->
        <div class="pagination absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          <span
            v-for="(image, index) in images"
            :key="index"
            :class="['w-3 h-3 rounded-full bg-gray-300 cursor-pointer', currentIndex === index ? 'bg-indigo-500' : '']"
            @click="goToSlide(index)">
          </span>
        </div>
      </div>

      <!-- TEXTE -->
      <div class="w-full md:w-1/2 flex items-center">
        <div class="text-center md:text-left max-w-md text-gray-800 p-6">
          <h3 class="text-md sm:text-3xl font-semibold italic font-serif text-indigo-700 mb-4">
            <span class="text-black">A propos de</span> Dreams Pearls
          </h3>
          <p class="text-xl mb-6">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Corrupti modi nisi quidem dicta dolorum enim itaque facere, pariatur maiores ratione quibusdam atque eveniet doloribus molestias quia inventore placeat soluta dolore.
          </p>
          <span class="underline underline-offset-8 text-xl hover:text-indigo-500 cursor-pointer">
            Read more
          </span>
        </div>
      </div>
    </div>
  </div>
    <FooterComponent/>
</template>

<style scoped>

</style>
