<script setup>
import FooterView from '@/components/FooterView.vue';
import HeaderView from '@/components/HeaderView.vue';


</script>

<template>
  <HeaderView></HeaderView>
  <main>
    <slot></slot>
  </main>
  <FooterView/>
</template>

<style scoped>

</style>
