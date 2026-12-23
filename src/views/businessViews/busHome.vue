<script setup lang="ts">
import homeNav from "@/components/homePage/homeNav.vue"
import homeFooter from "@/components/homePage/homeFooter.vue"
import homeHeader from "@/components/homePage/homeHeader.vue"
import busNav from '@/components/busPage/busNav.vue'
</script>
<template>
    <homeNav></homeNav>
    <homeHeader></homeHeader>
      <div class="homePage">
        <busNav></busNav>
      <!-- 左侧导航栏 -->
      <div >
        <router-view></router-view>
      </div>
    </div>
    <homeFooter></homeFooter>
</template>
