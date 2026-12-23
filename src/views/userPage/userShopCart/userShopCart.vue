<script setup>
import axios from 'axios';
import { ref, onMounted, computed } from 'vue'
import fallback from '@/assets/img/categoryImg.png'
import router from '@/router';
import { ElMessage } from 'element-plus'
const userAdd = ref([]);
const cartShopList = ref([])
const loading = ref(true)
const failed = ref(false)
const shopSelectGroup = ref([])
const addSelect = ref(null)
const settlementDialog = ref(false)
const busy = ref(false)
const selectedShops = computed(() => cartShopList.value.map(shop => ({
  ...shop,
  items: shop.items.filter(item => shopSelectGroup.value.includes(item.cartId))
})).filter(shop => shop.items.length))
const payAmount = computed(() => selectedShops.value.reduce((total, shop) =>
  total + shop.items.reduce((sum, item) => sum + item.price * item.amount, 0), 0))

async function request(config) {
  const { data } = await axios({ ...config, headers: { token: localStorage.getItem('token') } })
  if (data.code !== 200) throw new Error(data.message)
  return data.data
}

async function loadCart() {
  loading.value = true
  failed.value = false
  try {
    const { cartList } = await request({ url: '/api/cart/getCart' })
    cartShopList.value = cartList || []
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}

async function updateCart(cart, amount) {
  if (busy.value) return
  busy.value = true
  try {
    if (amount === 0) {
      await request({ method: 'delete', url: '/api/cart/deleteCart/' + cart.cartId })
      shopSelectGroup.value = shopSelectGroup.value.filter(id => id !== cart.cartId)
      await loadCart()
    } else {
      await request({ method: 'put', url: '/api/cart/modifyCartAmount', params: { cartId: cart.cartId, amount } })
      cart.amount = amount
    }
  } catch {
    ElMessage.error('购物车修改失败，请稍后重试')
  } finally {
    busy.value = false
  }
}

async function cartSettlement() {
  if (!selectedShops.value.length) return ElMessage.warning('请先选择商品')
  if (busy.value) return
  busy.value = true
  try {
    const { addressList } = await request({ url: '/api/address/getAddress' })
    userAdd.value = addressList || []
    settlementDialog.value = true
  } catch {
    ElMessage.error('暂时无法加载收货地址')
  } finally {
    busy.value = false
  }
}

async function subOrder() {
  if (busy.value || !selectedShops.value.length) return
  if (!addSelect.value) return ElMessage.warning('请先选择收货地址')
  busy.value = true
  try {
    const data = selectedShops.value.map(shop => ({
      shopId: shop.shopId, addressId: addSelect.value, cartIds: shop.items.map(item => item.cartId)
    }))
    await request({ method: 'post', url: '/api/order/createOrder', data })
    settlementDialog.value = false
    ElMessage.success('订单已生成')
    await router.push('/userHomePage/userOrder')
  } catch {
    ElMessage.error('未能确认全部订单，请先查看我的订单')
  } finally {
    busy.value = false
  }
}

function useFallback({ target }) {
  if (target.getAttribute('src') !== fallback) target.src = fallback
}

onMounted(loadCart)
</script>
<template>

    <div class="cart-mainBox">
        <div class="leftBox">
            <p v-if="loading" class="cart-status">正在读取购物车…</p>
            <p v-else-if="failed" class="cart-status" role="alert">购物车加载失败，请稍后再试。</p>
            <p v-else-if="!cartShopList.length" class="cart-status">购物车还是空的，<RouterLink to="/">去逛逛</RouterLink></p>
            <el-checkbox-group v-else v-model="shopSelectGroup">
              <section v-for="shop in cartShopList" :key="shop.shopId">
                <h4 class="categoryTop">{{ shop.shopName }}</h4>
                <div class="categoryBottom" v-for="cart in shop.items" :key="cart.cartId">
                  <el-checkbox :value="cart.cartId" :aria-label="cart.name" />
                  <RouterLink class="cart-product" :to="'/productDetails/' + cart.itemId">
                    <img :src="cart.image || fallback" alt="" @error="useFallback">
                    <span>{{ cart.name }}</span>
                  </RouterLink>
                  <div class="stepper">
                    <el-button :disabled="busy || cart.amount <= 1" @click="updateCart(cart, cart.amount - 1)" plain>−</el-button>
                    <output>{{ cart.amount }}</output>
                    <el-button :disabled="busy || cart.amount >= 99" @click="updateCart(cart, cart.amount + 1)" plain>+</el-button>
                  </div>
                  <strong>￥{{ cart.price * cart.amount }}</strong>
                  <el-button type="danger" :disabled="busy" plain @click="updateCart(cart, 0)">删除</el-button>
                </div>
              </section>
            </el-checkbox-group>
        </div>
        <div class="rightBox">
            <h2 style="margin: 15px;">结算明细</h2>
            <div class="settlement" v-for="shop in selectedShops" :key="shop.shopId">
                <h4 style="margin: 10px;">{{ shop.shopName }}</h4>
                <div style="display: flex;flex-direction: row;flex-wrap: wrap;">
                    <div v-for="item in shop.items" :key="item.cartId">
                        <div v-if="item.image">
                            <img :src="item.image" alt="" @error="useFallback" style="height: 100px;">
                        </div>
                        <div v-else><img src="@/assets/img/categoryImg.png" style="height: 100px;"></div>
                    </div>
                </div>
            </div>
            <div class="amount">
                <h4 style="margin: 4px;">合计：</h4>
                <h4 style="color: rgb(255, 162, 0);margin: 4px;">￥{{payAmount}}</h4>
                <el-button type="danger"
                size="large"
                style="margin: 4px;margin-left: 10px;"
                plain
                @click="cartSettlement()">
                去结算
                </el-button>
            </div>
        </div>
    </div>
    <!-- 结算窗口 -->
  <el-dialog :close-on-click-modal ="false" v-model="settlementDialog" title="确认订单" width="min(900px, 96%)"
   v-if="settlementDialog"><hr>
   <div style="display: flex;flex-direction: row;">
    <!-- 左侧商品浏览 -->
    <el-scrollbar height="500px">
        <div v-for="shop of selectedShops" :key="shop.shopId" class="shopBox">
            <div style=" border: 1px solid ;border-radius: 10px;margin: 5px;padding: 5px;"><h3 style="margin: 0px;">{{ shop.shopName }}</h3></div>
            <div v-for="item in shop.items" :key="item.cartId" class="itemBox">
                <div style="display: flex;flex-direction: row;align-items: center;">
                    <div v-if="item.image">
                        <img :src="item.image" alt="" @error="useFallback" style="height: 50px;">
                    </div>
                    <div v-else><img src="@/assets/img/categoryImg.png" style="height: 50px;"></div>
                    <h4>{{ item.name }}</h4>
                </div>
                <div style="margin-top: 20px;">
                    <h4 style="margin: 5px;">数量：{{ item.amount }}</h4>
                    <h4 style="margin: 5px;">单价：￥{{ item.price }}</h4>
                    <h4 style="margin: 5px;">总价：￥{{ item.price * item.amount }}</h4>
                </div>
            </div>
        </div>
    </el-scrollbar>
    <!-- 右侧地址选择 -->
    <div style="width: 700px;margin-left: 10px;">
    <p style="margin: 10px;font-size: 25px;">地址选择</p>
    <hr>
    <RouterLink v-if="!userAdd.length" to="/userHomePage/userAddress">去添加收货地址 →</RouterLink>
    <el-radio-group v-else v-model="addSelect">
        <el-radio-button v-for="address in userAdd" :key="address.id" :value="address.id" style="margin: 10px;">
            <div style="display: flex;flex-direction: row;">
            <h4 style="margin: 5px;">{{ address.receiver }}</h4>
            <h4 style="margin: 5px;margin-left: 20px;"> {{ address.mobile }} </h4>
            </div>
            <p style="margin: 5px;line-height: 20px;">{{ address.province }}&nbsp;{{ address.city }}<br/>
                {{ address.town }}&nbsp;{{ address.street }}</p>
        </el-radio-button>
    </el-radio-group>
    </div>
    </div>
    <hr>
    <div style="display: flex;flex-direction: row;justify-content: center;margin-top: 20px;align-items: center ;">
        <h1 style="margin: 10px;"> 合计：￥{{ payAmount }} </h1>
        <el-button type="danger" plain style="width: 160px;height: 40px;font-size: 20px;margin-left: 30px;" :loading="busy" :disabled="!addSelect" @click="subOrder()">生成订单</el-button>
    </div>
  </el-dialog>
</template>
<style scoped>
.cart-status { padding: 40px 20px; text-align: center; }
.cart-status a { color: var(--mall-accent); }
.cart-mainBox{
    display: flex;
    flex-direction: row;
}
.leftBox{
    margin: 20px;
    min-width: 0;
    flex: 1;
    background-color: #fafafa;
}
.rightBox{

    width: 285px;
    margin: 20px;
    background-color: #fafafa;
}
.settlement{
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
}
.amount, .categoryBottom, .cart-product, .stepper { display: flex; align-items: center; }
.amount { flex-wrap: wrap; justify-content: center; }
.categoryTop { background: #ffebd6; padding: 14px; margin: 0; font-size: 15px; line-height: 1.5; }
.categoryBottom { gap: 14px; flex-wrap: wrap; padding: 14px; font-size: 14px; background: white; border-bottom: 1px solid var(--mall-border); }
.cart-product { flex: 1 1 230px; gap: 10px; line-height: 1.6; }
.cart-product img, .settlement img { width: 85px; height: 85px; object-fit: contain; }
.stepper output { min-width: 40px; text-align: center; }
.categoryBottom strong { color: var(--mall-accent); }
.settlement { padding: 0 10px; }
.shopBox{
    display: flex;
    flex-direction: column;
    margin: 10px;
}
.itemBox{
    margin: 10px;
}
@media(max-width:1100px){.cart-mainBox{flex-direction:column}.rightBox{width:auto}}
</style>
