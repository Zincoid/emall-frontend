import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (_to, _from, saved) => saved ?? { top: 0 },
  routes: [
    { path: '/', name: 'home', component: () => import('@/views/homePage/homeIndex.vue') },
    { path: '/searchResult', component: () => import('@/views/homePage/searchResult.vue') },
    { path: '/productDetails/:id', component: () => import('@/views/userBuy/productDetails.vue') },
    { path: '/userShop/:id', component: () => import('@/views/userPage/userShop/userShop.vue') },
    {
      path: '/purchaseDetails/:id/amount/:amount',
      component: () => import('@/views/userBuy/purchaseDetails.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/login',
      component: () => import('@/views/login.vue'),
      children: [
        { path: '', component: () => import('@/components/userLogin/userLogin.vue') },
        { path: 'userRegister', component: () => import('@/components/userLogin/userRegister.vue') }
      ]
    },
    { path: '/register', redirect: '/login/userRegister' },
    {
      path: '/userHomePage',
      component: () => import('@/views/userPage/userHomePage.vue'),
      meta: { requiresAuth: true },
      children: [
        { path: '', component: () => import('@/views/userPage/userHome/userHome.vue') },
        { path: 'userShopCart', component: () => import('@/views/userPage/userShopCart/userShopCart.vue') },
        { path: 'userAddress', component: () => import('@/views/userPage/userAddress/userAddress.vue') },
        { path: 'userAccount', component: () => import('@/views/userPage/userAccount/userAccount.vue') },
        { path: 'userHistory', component: () => import('@/views/userPage/userHistory/userHistory.vue') },
        { path: 'userMessage', component: () => import('@/views/userPage/userMessage/userMessage.vue') },
        {
          path: 'userData',
          component: () => import('@/views/userPage/userData/userData.vue'),
          children: [
            { path: '', component: () => import('@/components/userData/userBasic.vue') },
            { path: 'userImg', component: () => import('@/components/userData/userImg.vue') }
          ]
        },
        {
          path: 'userOrder',
          component: () => import('@/views/userPage/userOrder/userOrder.vue'),
          children: [
            { path: '', component: () => import('@/components/userOrder/userAllOrder.vue') },
            { path: 'userObligation', component: () => import('@/components/userOrder/userObligation.vue') },
            { path: 'userNoSend', component: () => import('@/components/userOrder/userNoSend.vue') },
            { path: 'userNoTakeOver', component: () => import('@/components/userOrder/userNoTakeOver.vue') },
            { path: 'userAfterSales', component: () => import('@/components/userOrder/userAfterSales.vue') },
            { path: 'userCompleted', component: () => import('@/components/userOrder/userCompleted.vue') }
          ]
        }
      ]
    },
    {
      path: '/busHome',
      component: () => import('@/views/businessViews/busHome.vue'),
      meta: { requiresAuth: true },
      children: [
        { path: '', component: () => import('@/views/businessViews/busHomePage.vue') },
        { path: 'busShop', component: () => import('@/views/businessViews/busShop.vue') },
        { path: 'shopDetails/:id', component: () => import('@/views/businessViews/shopDetails.vue') },
        { path: 'busAccount', component: () => import('@/views/businessViews/busAccount.vue') },
        {
          path: 'busOrder',
          component: () => import('@/views/businessViews/busOrder.vue'),
          children: [
            { path: '', component: () => import('@/components/busOrder/busAll.vue') },
            { path: 'busObligation', component: () => import('@/components/busOrder/busObligation.vue') },
            { path: 'busNoSend', component: () => import('@/components/busOrder/busNoSend.vue') },
            { path: 'busNoTakeOver', component: () => import('@/components/busOrder/busNoTakeOver.vue') },
            { path: 'busAfterSales', component: () => import('@/components/busOrder/busAfterSales.vue') },
            { path: 'busCompleted', component: () => import('@/components/busOrder/busCompleted.vue') }
          ]
        }
      ]
    },
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ]
})

router.beforeEach(to => {
  if (to.meta.requiresAuth && !localStorage.getItem('token')) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }
})

export default router
