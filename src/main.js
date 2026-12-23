import { createApp } from 'vue'
import { createPinia } from 'pinia'
import {
  ElButton, ElCarousel, ElCarouselItem, ElCheckbox, ElCheckboxGroup, ElCol,
  ElDialog, ElForm, ElFormItem, ElIcon, ElImage, ElInput, ElLink, ElMenu,
  ElMenuItem, ElRadio, ElRadioButton, ElRadioGroup, ElScrollbar, ElSubMenu
} from 'element-plus'
import 'element-plus/dist/index.css'
import './assets/main.css'
import axios from 'axios'
import App from './App.vue'
import router from './router'
import { useUserStore } from './stores/user'

const app = createApp(App)
app.use(createPinia())
for (const component of [
  ElButton, ElCarousel, ElCarouselItem, ElCheckbox, ElCheckboxGroup, ElCol,
  ElDialog, ElForm, ElFormItem, ElIcon, ElImage, ElInput, ElLink, ElMenu,
  ElMenuItem, ElRadio, ElRadioButton, ElRadioGroup, ElScrollbar, ElSubMenu
]) {
  app.component(component.name, component)
}

// The backend reports an expired login in the JSON body, even on HTTP 200.
const session = useUserStore()
axios.interceptors.response.use(response => {
  const { config, data } = response
  if (data?.code === 401 && session.token && config.headers.token === session.token) {
    session.logout()
    const route = router.currentRoute.value
    if (route.meta.requiresAuth) {
      router.replace({ path: '/login', query: { redirect: route.fullPath } })
    }
    throw new Error('登录已过期')
  }
  return response
})
app.use(router)
app.mount('#app')
