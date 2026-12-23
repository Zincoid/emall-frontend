<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/stores/user'

const session = useUserStore()
const route = useRoute()
const router = useRouter()
const username = ref('')
const password = ref('')
const busy = ref(false)

async function submitForm() {
  if (busy.value) return
  if (!username.value || !password.value) return ElMessage.warning('请输入账号和密码')
  busy.value = true
  try {
    await session.signIn({ username: username.value, password: password.value })
    ElMessage.closeAll()
    const next = route.query.redirect
    const target = typeof next === 'string' && next.startsWith('/') && !next.startsWith('//') &&
      (router.resolve(next).meta.requiresAuth || next.startsWith('/productDetails/'))
    await router.replace(session.isSeller ? '/busHome' : target ? next : '/')
  } catch (error) {
    ElMessage.error(error.isAxiosError ? '登录服务不可用，请稍后重试' : error.message)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <form class="login-wrapper" @submit.prevent="submitForm">
    <label>账号<el-input v-model.trim="username" size="large" placeholder="请输入账户" autocomplete="username" clearable /></label>
    <label>密码<el-input v-model="password" size="large" type="password" placeholder="请输入密码" autocomplete="current-password" show-password /></label>
    <el-button size="large" native-type="submit" :loading="busy">登录</el-button>
  </form>
</template>
