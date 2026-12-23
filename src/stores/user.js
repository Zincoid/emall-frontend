import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { getUser, login } from '@/apis/user'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(null)
  const isSeller = computed(() => Number(userInfo.value?.userType) === 2)

  function setProfile(user) {
    // Only keep the fields needed for navigation.
    const { username, nickname, userType, icon } = user
    userInfo.value = { username, nickname, userType, icon }
  }

  async function signIn(credentials) {
    const result = await login(credentials)
    setProfile(result.user || await getUser(result.token))
    token.value = result.token
    localStorage.setItem('token', result.token)
  }

  async function restore() {
    const current = token.value
    if (!current || userInfo.value) return
    const user = await getUser(current)
    if (token.value === current) setProfile(user)
  }

  function logout() {
    localStorage.removeItem('token')
    token.value = ''
    userInfo.value = null
  }

  return { token, userInfo, isSeller, signIn, restore, logout }
})
