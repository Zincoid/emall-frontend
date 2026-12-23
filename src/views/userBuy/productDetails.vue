<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import axios from 'axios'
import fallback from '@/assets/img/categoryImg.png'
import HomeNav from '@/components/homePage/homeNav.vue'
import HomeFooter from '@/components/homePage/homeFooter.vue'
import HomeHeader from '@/components/homePage/homeHeader.vue'
import { useUserStore } from '@/stores/user'

const route = useRoute()
const router = useRouter()
const session = useUserStore()
const item = ref(null)
const error = ref(false)
const amount = ref(1)
const maxAmount = computed(() => Math.min(item.value?.stock ?? 0, 99))
const adding = ref(false)
const added = ref(false)

watch(() => route.params.id, async (id, _, onCleanup) => {
  const controller = new AbortController()
  onCleanup(() => controller.abort())
  item.value = null
  error.value = false
  amount.value = 1
  added.value = false
  try {
    const { data } = await axios.get('/api/item/getItem/' + encodeURIComponent(id), {
      signal: controller.signal, timeout: 10000
    })
    if (data.code !== 200 || !data.data?.item) throw new Error()
    item.value = data.data.item
  } catch {
    if (!controller.signal.aborted) error.value = true
  }
}, { immediate: true })

async function addCart() {
  if (!session.token) return router.push({ path: '/login', query: { redirect: route.fullPath } })
  if (adding.value || !maxAmount.value) return
  adding.value = true
  try {
    const { data } = await axios.post('/api/cart/addCart', {
      itemId: item.value.id, specId: 1, amount: amount.value
    }, { headers: { token: session.token } })
    if (data.code === 200) added.value = true
    else ElMessage.warning(data.message || '加入购物车失败')
  } catch {
    ElMessage.error('加入购物车失败，请稍后再试')
  } finally {
    adding.value = false
  }
}
</script>

<template>
  <HomeNav />
  <HomeHeader />
  <main class="mall-width">
    <p v-if="error" role="alert">暂时无法加载该商品，<RouterLink to="/">返回首页</RouterLink></p>
    <p v-else-if="!item" role="status">正在加载商品…</p>
    <article v-else>
      <el-image :src="item.image || fallback" :alt="item.name" fit="contain">
        <template #error><img :src="fallback" alt="暂无商品图片"></template>
      </el-image>
      <section>
        <div class="row">
          <span>{{ item.category }} · {{ item.brand }}</span>
          <RouterLink v-if="item.shopId" :to="'/userShop/' + item.shopId">进入店铺 →</RouterLink>
        </div>
        <h1>{{ item.name }}</h1>
        <strong>￥{{ item.price }}</strong>
        <div class="row quantity">
          <span>数量</span>
          <el-button aria-label="减少数量" :disabled="amount <= 1" @click="amount--">−</el-button>
          <output>{{ amount }}</output>
          <el-button aria-label="增加数量" :disabled="amount >= maxAmount" @click="amount++">+</el-button>
          <small>{{ maxAmount ? '库存 ' + item.stock + ' 件' : '暂时缺货' }}</small>
        </div>
        <div class="row">
          <el-button type="warning" size="large" plain :loading="adding" :disabled="!maxAmount" @click="addCart">加入购物车</el-button>
          <el-button type="danger" size="large" :disabled="!maxAmount"
            @click="router.push('/purchaseDetails/' + item.id + '/amount/' + amount)">立即购买</el-button>
        </div>
      </section>
    </article>
  </main>
  <el-dialog v-model="added" title="成功加入购物车" width="min(440px, 92%)">
    要去购物车查看吗？
    <template #footer>
      <el-button @click="added = false">继续购物</el-button>
      <el-button type="primary" @click="router.push('/userHomePage/userShopCart')">前往购物车页面</el-button>
    </template>
  </el-dialog>
  <HomeFooter />
</template>

<style scoped>
main { margin-block: 28px; min-height: 50vh; }
article { display: grid; grid-template-columns: 42% 1fr; background: white; gap: 5%; padding: 4%; border-radius: 14px; align-items: center; }
.el-image { width: 100%; aspect-ratio: 1; max-height: 412px; }
.row { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; }
section > :first-child { color: #71645d; justify-content: space-between; }
h1 { font-size: clamp(21px, 2vw, 28px); margin: 22px 0; }
strong, a { color: var(--mall-accent); }
strong { font-size: 30px; }
.quantity { margin: 28px 0; }
output { min-width: 24px; text-align: center; }
@media (max-width: 740px) {
  article { grid-template-columns: 1fr; gap: 24px; padding-block: 28px; }
  .el-image { max-height: 270px; }
}
</style>
