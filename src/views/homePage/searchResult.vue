<script setup>
import HomeIndex from './homeIndex.vue'
</script>

<template>
  <HomeIndex :keyword="String($route.query.keyword || '')" />
</template>
