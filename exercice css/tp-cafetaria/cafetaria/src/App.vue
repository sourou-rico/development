<script setup>
import {  RouterView, useRoute } from 'vue-router'


import DefaultLayout from '../layout/DefaultLayout.vue';
import { computed } from 'vue';
import NoLayout from '../layout/NoLayout.vue';
// import router from './router';
// import HelloWorld from './components/HelloWorld.vue'
// const route = useRoute();
const route=useRoute()
const layout = computed(()=>{
  return route.meta.layout==='DefaultLayout' ?DefaultLayout:NoLayout
})


</script>

<template>



  <component :is="layout">
    <RouterView :key="$route.fullPath"/>
  </component>


</template>

<style scoped>

</style>

