<script setup>
import { computed, ref, watch } from 'vue'
import axios from 'axios'
import HomeNav from '@/components/homePage/homeNav.vue'
import HomeHeader from '@/components/homePage/homeHeader.vue'
import HomeFooter from '@/components/homePage/homeFooter.vue'
import fallback from '@/assets/img/categoryImg.png'
import { useUserStore } from '@/stores/user'

const props = defineProps({ keyword: String, shopId: String })
const session = useUserStore()
const items = ref([])
const category = ref('')
const error = ref(false)
const loading = ref(true)
const retry = ref(0)
const categories = computed(() => [...new Set(items.value.map(item => item.category).filter(Boolean))])
const products = computed(() => category.value
  ? items.value.filter(item => item.category === category.value) : items.value)
const isHome = computed(() => !props.keyword && !props.shopId)
const featured = computed(() => categories.value.map(key =>
  items.value.find(item => item.category === key)).slice(0, 4))

watch([() => props.keyword, () => props.shopId, retry], async ([keyword, shopId], _, onCleanup) => {
  const controller = new AbortController()
  onCleanup(() => controller.abort())
  loading.value = true
  error.value = false
  category.value = ''
  items.value = []
  try {
    const { data } = await axios.get('/api/item/itemSearch', {
      params: { currentPage: 1, pageSize: 999, keyword, shopId },
      signal: controller.signal,
      timeout: 10000
    })
    if (data.code !== 200 || !Array.isArray(data.data?.itemPages?.rows)) throw new Error()
    items.value = data.data.itemPages.rows
  } catch {
    if (!controller.signal.aborted) error.value = true
  } finally {
    if (!controller.signal.aborted) loading.value = false
  }
}, { immediate: true })

function useFallback(event) {
  const image = event.target
  if (image.getAttribute('src') !== fallback) image.src = fallback
}
</script>

<template>
  <HomeNav />
  <HomeHeader />
  <main class="mall-width storefront">
    <div v-if="isHome" class="homeHead">
      <section class="spotlight">
        <el-carousel v-if="featured.length" height="264px" :interval="6500" :autoplay="featured.length > 1">
          <el-carousel-item v-for="item in featured" :key="item.id">
            <RouterLink class="feature" :to="'/productDetails/' + item.id">
              <div>
                <strong>{{ item.category }}</strong>
                <h2>{{ item.name }}</h2>
                <span>查看商品 →</span>
              </div>
              <img :src="item.image || fallback" @error="useFallback" alt="">
            </RouterLink>
          </el-carousel-item>
        </el-carousel>
        <div v-else class="intro">
          <img src="@/assets/img/logo.png" width="78" alt="">
          <h1>EMall 网上商城</h1>
        </div>
      </section>
      <section class="userInfo">
        <img src="@/assets/img/userImg.png" width="72" height="72" alt="">
        <strong>{{ session.token ? '你好，' + (session.userInfo?.nickname || '商城用户') : '欢迎来到 EMall' }}</strong>
        <template v-if="session.token">
          <RouterLink class="enter" :to="session.isSeller ? '/busHome' : '/userHomePage'">
            {{ session.isSeller ? '商家中心' : '个人中心' }}
          </RouterLink>
          <RouterLink :to="session.isSeller ? '/busHome/busOrder' : '/userHomePage/userOrder'">我的订单</RouterLink>
        </template>
        <template v-else>
          <RouterLink class="enter" to="/login">立即登录</RouterLink>
          <RouterLink to="/login/userRegister">注册账号</RouterLink>
        </template>
      </section>
    </div>
    <div class="catalog-heading">
      <h2>{{ keyword ? '搜索结果 · ' + keyword : shopId ? '店铺商品' : '全部商品' }}</h2>
      <div v-if="categories.length" class="filters" aria-label="商品分类">
        <button v-for="key in ['', ...categories]" :key="key" type="button"
                :aria-pressed="key === category" @click="category = key">{{ key || '全部' }}</button>
      </div>
    </div>
    <p v-if="loading" class="state" role="status">正在加载商品…</p>
    <div v-else-if="error" class="state" role="alert">
      商品暂时无法加载，请检查商城后端和数据库连接。
      <el-button @click="retry++">重新加载</el-button>
    </div>
    <p v-else-if="!products.length" class="state">暂无符合条件的商品</p>
    <div v-else class="categoryBox1">
      <RouterLink v-for="item in products" :key="item.id" class="category" :to="'/productDetails/' + item.id">
        <img :src="item.image || fallback" @error="useFallback" alt="" loading="lazy">
        <p>{{ item.name }}</p>
        <strong>￥{{ item.price }}</strong>
      </RouterLink>
    </div>
  </main>
  <HomeFooter />
</template>

<style scoped>
.storefront { min-height: 60vh; padding-top: 24px; }
.homeHead { display: grid; grid-template-columns: 1fr 245px; gap: 20px; }
.spotlight { background: #ffebd6; border-radius: 14px; min-width: 0; overflow: hidden; }
.feature, .intro { box-sizing: border-box; height: 264px; display: flex; align-items: center; justify-content: center; gap: 5%; }
.feature { padding: 22px 8% 32px; }
.feature h2, .category p { overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; }
.feature strong { color: #ae4814; }
.feature h2 { line-height: 1.4; font-size: clamp(18px, 2vw, 26px); margin: 14px 0 22px; }
.feature span, .enter { font-size: 14px; padding: 9px 18px; display: inline-block; border-radius: 8px; color: white; background: var(--mall-accent); }
.feature img { object-fit: contain; width: 38%; height: 94%; mix-blend-mode: multiply; }
.userInfo { display: flex; flex-direction: column; gap: 14px; justify-content: center; align-items: center; background: white; font-size: 14px; border-radius: 14px; }
.userInfo img { border-radius: 50%; }
.userInfo strong { font-size: 17px; }
.enter { text-align: center; min-width: 108px; }
.catalog-heading { margin: 28px 0 16px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; }
.catalog-heading h2 { font-size: 22px; margin: 0; overflow-wrap: anywhere; }
.filters { display: flex; flex-wrap: wrap; gap: 6px; }
.filters button { border: 0; background: transparent; cursor: pointer; border-radius: 18px; padding: 7px 17px; font-size: 14px; }
.filters [aria-pressed=true] { color: white; background: var(--mall-accent); }
.categoryBox1 { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(210px, 45%), 1fr)); gap: 16px; }
.category { display: flex; flex-direction: column; border-radius: 12px; background: white; padding: 14px; border: 1px solid var(--mall-border); }
.category:hover { border-color: #f39b63; }
.category img { width: 100%; aspect-ratio: 1; object-fit: contain; }
.category p { font-size: 14px; height: 3em; line-height: 1.5; }
.category strong { color: var(--mall-accent); font-size: 19px; }
.state { padding: 42px 16px; background: white; border-radius: 12px; text-align: center; }
@media(max-width: 760px) {
  .homeHead { grid-template-columns: 1fr; }
  .userInfo { display: none; }
  .categoryBox1 { gap: 8px; }
  .category { padding: 10px; }
  .feature { padding: 12px 6% 25px; }
}
</style>
