<script setup>
import axios from 'axios';
import { onMounted,reactive,ref } from 'vue';

const allOrderList = ref([])
const paymentForm = reactive({})
const detailDialog = ref(false)
const refundDialog = ref(false)
const sendCompleteDialog = ref(false)
//获得所有商品表中信息\
const getAllOrder = async() => {
    await axios({
        method:'get',
        url:'/api/order/getSellerOrder',
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {

        allOrderList.value = res.data.data.orderList
        const ids = res.data.data.orderList.map(order => (order.id))
        const shopIds = res.data.data.orderList.map(order => (order.shopId))
        ids.forEach((id,index) => {

            // 每次循环获取orderdetails表中数据并进行整合
            axios({
                method:'get',
                url:'/api/orderDetail/getOrderDetail/'+id,
                headers:{'token':localStorage.getItem("token")}
            })
            .then(res => {

                 allOrderList.value[index].amount = res.data.data.orderDetailList[0].amount
                 allOrderList.value[index].price = res.data.data.orderDetailList[0].price
                 allOrderList.value[index].name = res.data.data.orderDetailList[0].name

            })
            .catch(error =>{console.error(error.message)})
        });

    })
    .catch(error =>{console.error(error.message)})
}

//删除订单
const delOrder = async(id) => {
    await axios({
        method:'delete',
        url:'/api/order/deleteOrder/'+id,
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {window.location.reload()})
    .catch(error =>{console.error(error.message)})
}

// 查看订单详情
const orderDetail = (order) => {
    paymentForm.value = order
    detailDialog.value = true
}
// 退款处理
const orderRefund = async(id) => {
  await axios({
        method:'put',
        url:'/api/order/setOrderStatus/'+id+'/'+7,
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {refundDialog.value = true})
    .catch(error =>{console.error(error.message)})
}
// 关闭弹窗并刷新页面
const closeDialog = () => {
    refundDialog.value = false
    location.reload()
}
const closeSendDialog = () => {
    sendCompleteDialog.value = false
    location.reload()
}
//发货成功显示
const gotoSend = async(id) => {
    await axios({
        method:'put',
        url:'/api/order/setOrderStatus/'+id+'/'+3,
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {sendCompleteDialog.value = true})
    .catch(error =>{console.error(error.message)})
}
onMounted(() => {
    getAllOrder()

})
</script>
<template>
    <div class="mainBox" v-for="order in allOrderList" :key="order.id">
        <div class= "mainBox-top">
            <h5 style="margin-left: 10px;">订单创建日期：{{ order.createTime }}</h5>
            <h5 style="margin-left: 50px;">店铺名称：{{ order.shopName }}</h5>
            <h5 style="margin-left: 5%;">订单编号:{{ order.id }}</h5>
        </div>
      <div style="display: flex;flex-direction: row;">
      <div class="order-category">
        <a @click="$router.push('')">
            <img src="@/assets/img/categoryImg.png" style="height: 100px;">
        </a>
        <h5 style="width: 200px;font-size: 12px;margin-left: 5px;">{{order.name}}</h5>

      </div>
      <div class="order-price"><h4 style="color: rgb(255, 162, 0);">￥{{order.price}}</h4></div>
      <div class="order-number"><h3>{{order.amount}}</h3></div>
      <div class="order-payment"><h4>￥{{order.amount * order.price}}</h4></div>
      <!-- 交易状态逻辑判断 -->
      <div class="order-state" v-if="order.status == 'UNPAID'"><h3>买家未支付</h3></div>
      <div class="order-state" v-if="order.status == 'PAID'"><h3>买家已支付</h3><h3>未发货</h3></div>
      <div class="order-state" v-if="order.status == 'SENT'"><h3>商品已发货</h3><h3>买家未收货</h3></div>
      <div class="order-state" v-if="order.status == 'RECEIVED'"><h3>买家已收货</h3><h3>交易完成</h3></div>
      <div class="order-state" v-if="order.status == 'REFUNDING'"><h3>买家申请售后</h3><h3>请处理售后</h3></div>
      <div class="order-state" v-if="order.status == 'REFUNDED'"><h3>售后已完成</h3><h3>交易完成</h3></div>
      <!-- 交易操作逻辑判断 -->
      <div class="order-operation">
        <el-button class="operationButton" type="danger" plain @click="orderDetail(order)">订单详情</el-button>
        <div v-if="order.status == 'PAID'">
            <el-button class="operationButton" type="danger" plain @click="gotoSend(order.id)">去发货</el-button>
        </div>
        <div v-if="order.status == 'UNPAID'|| order.status == 'RECEIVED' || order.status == 'REFUNDED'">
            <el-button class="operationButton" type="danger" plain @click="delOrder(order.id)">删除</el-button>
        </div>
        <div v-if="order.status == 'REFUNDING'">
            <el-button class="operationButton" type="danger" plain @click="orderRefund(order.id)">退款</el-button>
        </div>
      </div>
    </div>
    </div>
    <!-- 订单详情查看弹窗 -->
    <el-dialog :close-on-click-modal ="false" v-model="detailDialog" title="订单详情">
        <div>
            <div style="display: flex;flex-direction: row;">
                <h4>订单编号： {{ paymentForm.value.id }}</h4>
                <h4 style="margin-left: 200px;">订单创建日期：{{ paymentForm.value.createTime }}</h4>
            </div>
            <hr>
            <h4>商品名称：{{ paymentForm.value.name }}</h4>
            <h4>商品所属店铺：{{ paymentForm.value.shopName }}</h4>
            <h4>配送地址：{{ paymentForm.value.address }}</h4>
            <div style="display: flex;flex-direction: row;">
                <h4>购买数量：{{ paymentForm.value.amount }}</h4>
                <h4 style="margin-left: 200px;">商品单价：￥{{ paymentForm.value.price }}</h4>
            </div>
            <hr>
            <div style="display: flex;flex-direction: row;">
                <h4>实际付款金额： ￥{{  paymentForm.value.amount*paymentForm.value.price }}</h4>
                <div v-if="paymentForm.value.paymentType == 1"><h4 style="margin-left: 200px;">支付方式：支付宝扫码</h4></div>
                <div v-if="paymentForm.value.paymentType == 2"><h4 style="margin-left: 200px;">支付方式：微信扫码</h4></div>
            </div>
        </div>
    </el-dialog>
    <!-- 退款成功提示弹窗 -->
    <el-dialog :close-on-click-modal ="false" v-model="refundDialog">
      <div style="display: flex ;justify-content: center;align-items: center;">
        <img src="@/assets/img/complete.png" style="height: 50px;">
        <h1>您已向买家退款</h1>
      </div>
      <div class = "dialogFooterButtons">
        <el-button type="danger" @click="closeDialog()">完成</el-button>
      </div>
    </el-dialog>
    <!-- 发货成功弹窗 -->
    <el-dialog :close-on-click-modal ="false" v-model="sendCompleteDialog">
        <div style="display: flex ;justify-content: center;align-items: center;">
            <img src="@/assets/img/complete.png" style="height: 50px;">
            <h1>发货成功</h1>
        </div>
        <div class = "dialogFooterButtons">
            <el-button type="danger" @click="closeSendDialog()">完成</el-button>
        </div>
    </el-dialog>
</template>
<style>
.mainBox{
    display: flex;
    flex-direction: column;

}
.mainBox-top{
    display: flex;
    flex-direction: row;
    background-color: rgb(209, 238, 211);
}
.order-category{
    background-color: rgb(210, 251, 251);
    width: 400px;
    display: flex;
    flex-direction: row;
}
.order-price{
    background-color: antiquewhite;
  width: 110px;
  text-align: center;
}
.order-number{
    background-color: rgb(225, 208, 186);
    width: 130px;
    text-align: center;
}
.order-payment{
    background-color: rgb(177, 167, 155);
    width: 120px;
    text-align: center;
}
.order-state{
    background-color: rgb(170, 170, 253);
    width: 170px;
    text-align: center;
}
.order-operation{
  margin-left: 25px;
  display: flex;
  flex-direction: column;
  justify-content: center; /* 水平居中对齐 */
  align-items: center; /* 垂直居中对齐 */
}
.operationButton{
margin-top: 10px;
}
.paymentType{
    display: flex;
    flex-direction: row;
    align-items: center;
    margin-bottom: 20px;
}
.dialogFooterButtons{
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
}
</style>
