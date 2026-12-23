<script setup>
import homeNav from "@/components/homePage/homeNav.vue"
import homeFooter from "@/components/homePage/homeFooter.vue"
import homeHeader from "@/components/homePage/homeHeader.vue"
import axios from "axios"
import { useRoute } from "vue-router"
import router from "@/router"
import { onMounted,ref,reactive } from 'vue'
import { ElMessage } from 'element-plus'
import fallback from '@/assets/img/categoryImg.png'
const formLabelWidth = '140px'
const busy = ref(false)
const cateData = ref({})
const addFormVisible = ref(false)
const addressData = ref([])
const route = useRoute();
const cateID = route.params.id;
const itemAmount = route.params.amount
const radio1 = ref(null)
const paymentDialog = ref(false)

const addform = reactive({
    province: '',
    city: '',
    town: '',
    street: '',
    mobile: '',
    receiver:''
})
const orderForm = reactive({
    itemId:'',
    specId:1,
    amount:itemAmount
})
onMounted(() =>{
    getCateInfo()
    getAddressInfo()
})
//获取商品信息（通过路由传递的商品id获取）
const getCateInfo = async() => {
    await axios({
        method:'get',
        url:'/api/item/getItem/'+ cateID,
    })
    .then(res=> {
        cateData.value = res.data.data.item

    })
    .catch(error => {
        console.error(error.message)
    })
}
//获取地址信息
const getAddressInfo = async() => {
    await axios({
        method:'get',
        url:'/api/address/getAddress',
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {addressData.value = res.data.data.addressList })
    .catch(error =>{console.error(error.message)})
}
//新增地址
const addAddress = async() => {
    await axios({
        method:'post',
        url:'/api/address/addAddress',
        data:addform,
        headers:{'token':localStorage.getItem("token")},
    })
    .then(res => {window.location.reload()})
    .catch(error => {console.error(error.message)})
}
//返回上一级
const backto = () => {
    router.back();
}
async function createOrder() {
    if (busy.value || !cateData.value.id) return
    if (!radio1.value) return ElMessage.warning('请选择收货地址')
    busy.value = true
    orderForm.itemId = cateData.value.id
    try {
        const { data } = await axios.post('/api/order/createOrderAtOnce/' + radio1.value, orderForm, {
            headers: { token: localStorage.getItem('token') }
        })
        if (data.code !== 200) return ElMessage.error(data.message || '订单创建失败')
        paymentDialog.value = true
    } catch {
        ElMessage.error('未能确认订单，请先查看我的订单')
    } finally {
        busy.value = false
    }
}
</script>
<template>
    <homeNav></homeNav>
    <homeHeader></homeHeader>
    <div>
        <div style="border-radius:10px;border-width: 1px;border-color: black;border-style: solid; margin: 10px;padding: 15px;">
        <div style="display: flex;flex-direction: row;">
            <img @click="backto()" src="@/assets/img/back.png" style="height: 40px;margin-right: 50px;margin-top: 20PX;">
            <h1>确认收货地址</h1>
            <el-button plain style="margin-top: 20px;width: 100px;height: 40px;margin-left: auto;" @click="addFormVisible = true">新增地址</el-button>
            <el-button @click="router.push('/userHomePage/userAddress')" plain style="margin-top: 20px;width: 100px;height: 40px;margin-left: 30px;">管理地址</el-button>
        </div>
       <div>
            <el-radio-group v-model="radio1" size="large" >
            <el-radio-button
            style="margin-right:15px ;"

            :value="address.id" v-for="address in addressData"
            :key="address.id">

                <div style="display: flex;flex-direction: row;">
                <h4>{{ address.receiver }}</h4><h4 style="margin-left: 15px;">{{ address.mobile }}</h4>
                </div>
                <div style="display: flex;flex-direction: row;width: 200px;">
                    <p>{{ address.province }}</p><p>{{ address.city }}</p>
                </div>
                <div style="display: flex;flex-direction: row;width: 200px;">
                    <p>{{ address.town }}</p><p>{{ address.street }}</p>
                </div>
            </el-radio-button>
            </el-radio-group>
        </div>
        </div>
        <div style="display: flex;flex-direction: row;">
            <div style="width: 1000px;border-radius:10px;border-width: 1px;border-color: black;border-style: solid; margin: 10px;padding: 15px;">
                <h1>确认订单信息</h1>
                <div style="background-color: aliceblue; padding: 5px;">
                    <p>{{ cateData.brand }}</p>
                    <div style="display: flex;flex-direction: row;margin-top: 10px;justify-content: space-between;">
                    <img :src="cateData.image || fallback" style="height: 100px;">
                    <div style="flex-wrap: wrap;font-size: 15px;margin: 5px;width: 350px;"><p>{{cateData.name}}</p></div>
                    <div style="flex-wrap: wrap;font-size: 15px;"><p>商品分类</p><p>{{ cateData.category }}</p></div>
                    <div style="font-size: 15px;"><p>单价</p><p style="color: rgb(255, 162, 0);" >{{ cateData.price }}</p></div>
                    <div style="font-size: 15px;"><p>数量</p>{{ itemAmount }}</div>
                    <div style="font-size: 15px;"><p>总价</p>{{cateData.price*itemAmount}}</div>
                    </div>
                </div >
                <div style="display: flex;flex-direction: row;margin-top: 10px;margin-left: 600px;">
                    <h1 >合计</h1>
                    <p style="color: rgb(255, 162, 0);margin-top: 30px;margin-left: 50px;">￥</p>
                    <h1 style="color: rgb(255, 162, 0);font-size: 30px;margin-left: 5px;margin-right: 5px;">{{cateData.price*itemAmount}}</h1>
                </div>
            </div>
            <div style="width: 500px;margin: 30px;border-radius:10px;border-width: 1px;border-color: black;border-style: solid; margin: 10px;padding: 15px;">
                <div style="display: flex;flex-direction: row;">
                    <h1>付款详情</h1>
                    <h3 style="margin-left: 30px;margin-top: 40px;">共{{ itemAmount }}件商品</h3>
                </div>
                <div style="display: flex;flex-direction: row;">
                    <h3>商品总价</h3>
                    <p style="color: rgb(255, 162, 0);margin-top: 30px;margin-left: 200px;">￥</p>
                    <h3 style="color: rgb(255, 162, 0);font-size: 25px;margin-left: 5px;margin-right: 5px;">{{cateData.price*itemAmount}}</h3>
                </div>
                <div style="display: flex;flex-direction: row;">
                    <h3>实付款</h3>
                    <p style="color: rgb(255, 162, 0);margin-top: 30px;margin-left: 20px;">￥</p>
                    <h1 style="color: rgb(255, 162, 0);font-size: 25px;margin-left: 5px;margin-right: 5px;">{{cateData.price*itemAmount}}</h1>
                </div>
                <el-button type="danger" plain style="margin-left: 200px;margin-top:50px;height: 50px;" :loading="busy" @click="createOrder()">生成订单</el-button>
            </div>

        </div>
    </div>
    <!-- 新增地址弹窗 -->
    <el-dialog :close-on-click-modal ="false" v-model="addFormVisible" title="新建地址" width="700">
                <el-form :model="addform">
                <el-form-item label="收货人" :label-width="formLabelWidth">
                <el-input v-model="addform.receiver" autocomplete="off" placeholder="请输入收货人姓名"  />
                </el-form-item>
                <el-form-item label="手机号码" :label-width="formLabelWidth">
                <el-input v-model="addform.mobile" autocomplete="off" placeholder="请输入联系电话" />
                </el-form-item>
                <el-form-item label="收货省份" :label-width="formLabelWidth">
                <el-input v-model="addform.province" autocomplete="off" placeholder="例如：辽宁省 （直辖市可以不用填写）" />
                </el-form-item>
                <el-form-item label="收货城市" :label-width="formLabelWidth">
                <el-input v-model="addform.city" autocomplete="off" placeholder="例如：大连市/北京市" />
                </el-form-item>
                <el-form-item label="收货城市区域" :label-width="formLabelWidth">
                <el-input v-model="addform.town" autocomplete="off" placeholder="例如：金州区/朝阳区（若城市没有分区可以不用填写）" />
                </el-form-item>
                <el-form-item label="收货具体地址" :label-width="formLabelWidth">
                <el-input v-model="addform.street" autocomplete="off" placeholder="请输入街道、楼栋及门牌号" />
                </el-form-item>
                </el-form>
                <template #footer>
                <div class="dialog-footer">
                <el-button @click="addFormVisible = false">取消</el-button>
                <el-button type="primary" @click="addAddress()">
                确认添加
                </el-button>
            </div>
            </template>
            </el-dialog>
            <el-dialog :close-on-click-modal ="false" v-model="paymentDialog" width="700">
                <div style="display: flex ;justify-content: center;align-items: center;">
                    <img src="@/assets/img/complete.png" style="height: 50px;">
                    <h1>订单已经生成</h1>
                </div>
                <div style="display: flex ;justify-content: center;align-items: center;margin-top: 20px;">
                    <el-button class="dialogButton" type="success" plain @click="$router.push('/')">继续浏览商品</el-button>
                    <el-button class="dialogButton" type="warning" plain @click="$router.push('/userHomePage/userOrder')">到订单界面查看</el-button>
                </div>
            </el-dialog>
    <homeFooter></homeFooter>
</template>
<style scoped>
.dialogButton{
    margin: 10px;
    width: 160px;
    height: 40px;
    font-size: 17px;
}
</style>
