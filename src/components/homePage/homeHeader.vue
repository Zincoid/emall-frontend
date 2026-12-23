<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search, ShoppingCart } from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()
const productSearch = ref('')
watch(() => route.query.keyword, keyword => {
  productSearch.value = typeof keyword === 'string' ? keyword : ''
}, { immediate: true })
function search() {
  const keyword = productSearch.value.trim()
  router.push(keyword ? { path: '/searchResult', query: { keyword } } : '/')
}
</script>

<template>
  <header class="headerBody">
    <div class="mall-width header-inner">
      <RouterLink class="brand" to="/"><img src="@/assets/img/logo.png" alt="">EMall</RouterLink>
      <form class="productSearch" role="search" @submit.prevent="search">
        <input v-model="productSearch" type="search" aria-label="搜索商品" placeholder="搜索商品" />
        <button type="submit" aria-label="搜索"><el-icon><Search /></el-icon></button>
      </form>
      <RouterLink class="cart" to="/userHomePage/userShopCart">
        <el-icon><ShoppingCart /></el-icon>购物车
      </RouterLink>
    </div>
  </header>
</template>

<style scoped>
.headerBody { background: white; border-bottom: 1px solid var(--mall-border); }
.header-inner, .brand, .cart, button { display: flex; align-items: center; }
.header-inner { min-height: 92px; justify-content: space-between; gap: 20px; }
.brand { font-size: 30px; color: var(--mall-accent); font-weight: 750; gap: 9px; }
.brand img { width: 44px; }
.productSearch { display: flex; width: 46%; border: 2px solid #ea711d; border-radius: 8px; overflow: hidden; }
input { flex: 1; padding: 10px 16px; min-width: 0; border: none; }
button { justify-content: center; width: 62px; font-size: 21px; border: none; background: #ea711d; color: white; cursor: pointer; }
.cart { gap: 8px; font-size: 15px; border: 1px solid var(--mall-border); padding: 10px 18px; border-radius: 8px; }
.cart .el-icon { font-size: 20px; color: var(--mall-accent); }
@media (max-width: 680px) {
  .header-inner { flex-wrap: wrap; padding: 14px 0; gap: 12px; }
  .productSearch { width: 100%; order: 3; }
}
</style>
