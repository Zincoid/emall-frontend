<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const session = useUserStore()
const router = useRouter()
onMounted(() => session.restore().catch(() => {
  // Public catalog pages can still be used if the profile request fails.
}))
function signOut() {
  session.logout()
  router.replace('/')
}
</script>

<template>
  <nav class="navBody">
    <div class="mall-width nav-inner">
      <RouterLink to="/">商城首页</RouterLink>
      <div class="nav-actions">
        <template v-if="session.token">
          <RouterLink :to="session.isSeller ? '/busHome' : '/userHomePage'">
            {{ session.userInfo?.nickname || '个人中心' }}
          </RouterLink>
          <RouterLink v-if="session.isSeller" to="/busHome/busShop">我的店铺</RouterLink>
          <RouterLink v-else to="/userHomePage/userOrder">我的订单</RouterLink>
          <button type="button" @click="signOut">退出登录</button>
        </template>
        <template v-else>
          <RouterLink to="/login">登录</RouterLink>
          <RouterLink to="/login/userRegister">注册</RouterLink>
        </template>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navBody { background: #302e2b; color: #fff; font-size: 13px; }
.nav-inner, .nav-actions { display: flex; align-items: center; gap: 22px; }
.nav-inner { min-height: 38px; justify-content: space-between; }
button { background: transparent; color: inherit; border: 0; padding: 0; cursor: pointer; }
a:hover, button:hover { color: #ffb377; }
</style>
