<script setup>
import HomeIndex from '@/views/homePage/homeIndex.vue'
</script>

<template>
  <HomeIndex :shop-id="$route.params.id" />
</template>
