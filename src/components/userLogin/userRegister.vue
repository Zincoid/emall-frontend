<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { register } from '@/apis/user'

const username = ref('')
const password = ref('')
const verifyPwd = ref('')
const userType = ref(1)
const busy = ref(false)
const router = useRouter()
async function determine() {
  if (busy.value) return
  if (!username.value || !password.value) return ElMessage.warning('用户名和密码不能为空')
  if (password.value !== verifyPwd.value) return ElMessage.warning('两次输入的密码不一致')
  busy.value = true
  try {
    await register({ username: username.value, password: password.value, userType: userType.value })
    ElMessage.success('注册成功，请登录')
    await router.replace('/login')
  } catch (error) {
    ElMessage.error(error.isAxiosError ? '注册服务不可用，请稍后重试' : error.message)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <form class="register-wrapper" @submit.prevent="determine">
    <label>账号<el-input v-model.trim="username" size="large" placeholder="请输入账户" autocomplete="username" clearable /></label>
    <label>密码<el-input v-model="password" size="large" type="password" placeholder="请输入密码" autocomplete="new-password" show-password /></label>
    <label>确认密码<el-input v-model="verifyPwd" size="large" type="password" placeholder="请再次输入密码" autocomplete="new-password" show-password /></label>
    <el-radio-group v-model="userType" aria-label="账户类型">
      <el-radio :value="1">我是买家</el-radio>
      <el-radio :value="2">我是卖家</el-radio>
    </el-radio-group>
    <el-button size="large" native-type="submit" :loading="busy">注册</el-button>
  </form>
</template>
