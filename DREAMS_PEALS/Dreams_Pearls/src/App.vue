<script setup>
import {  RouterView, useRoute } from 'vue-router'


import DefaultLayout from './layout/DefaultLayout.vue';
import { computed } from 'vue';
import NoLayout from './layout/NoLayout.vue';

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