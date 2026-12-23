<script setup>
import axios from 'axios';
import { onMounted,reactive,ReactiveEffect,ref } from 'vue';
import router from '@/router';
const allOrderList = ref([])
const paymentDialog = ref(false)
const paymentTypeDialog = ref(false)
const paymentForm = reactive({})
const paymentTypeRadio = ref(1)
const payCompleteDialog = ref(false)
// 获取订单信息
const getAllOrder = async() => {
    await axios({
        method:'get',
        url:'/api/order/getOrder',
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
// 确认订单弹窗
const gotoPayment = (order) => {
    // 传递多个参数到form里，用form中的数据进行渲染
    paymentForm.value = order

    paymentDialog.value = true
    // 将所有订单遍历找到符合条件的一个，只需传参id，我觉得不好，订单太多的时候查询较慢浪费资源
    // allOrderList.value.forEach((order,index) => {
    //     if(order.id == id)
    //     {

    //     }
    // })
}
// 支付方式选择弹窗
const paymentChoose = () => {

    axios({
        method:'put',
        url:'/api/order/setOrderStatus/'+paymentForm.value.id+'/'+2,
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {

        axios({
        method:'put',
        url:'/api/order/setOrderPaymentType/'+paymentForm.value.id+'/'+paymentTypeRadio.value,
        headers:{'token':localStorage.getItem("token")}
        })
        .then(res => {

            payCompleteDialog.value = true
        })
        .catch(error =>{console.error(error.message)})
    })
    .catch(error =>{console.error(error.message)})
}
// 关闭成功支付弹窗
const closeCompleted = () => {
    payCompleteDialog.value = false
    router.push('/userHomePage/userOrder/userNoSend')
    window.location.reload()
}
onMounted(() => {
    getAllOrder()

})
</script>
<template>
    <div class="mainBox" v-for="order in allOrderList" :key="order.id">
    <div v-if="order.status == 'UNPAID'">
        <div class= "mainBoxtop">
            <h5 style="margin-left: 10px;">订单创建日期：{{ order.createTime }}</h5>
            <h5 style="margin-left: 50px;">店铺名称：{{ order.shopName }}</h5>
            <h5 style="margin-left: 5%;">订单编号:{{ order.id }}</h5>
        </div>
      <div style="display: flex;flex-direction: row;">
      <div class="order-category">
        <a @click="$router.push('')">
            <img src="@/assets/img/categoryImg.png" style="height: 100px;">
        </a>
        <p style="width: 200px;font-size: 12px;margin-left: 5px;">{{order.name}}</p>

      </div>
      <div class="order-price"><h4 style="color: rgb(255, 162, 0);">￥{{order.price}}</h4></div>
      <div class="order-number"><h3>{{order.amount}}</h3></div>
      <div class="order-payment"><h4>￥{{order.amount * order.price}}</h4></div>
      <div class="order-state"><h3>订单未支付</h3></div>
      <div class="order-operation">
        <el-button class="operationButton" type="danger" plain @click="delOrder(order.id)">删除</el-button>
        <el-button class="operationButton" type="danger" plain @click="gotoPayment(order)">去支付</el-button>
      </div>
    </div>
    </div>
    </div>

    <!-- 支付弹窗 -->
    <el-dialog :close-on-click-modal ="false" v-model="paymentDialog" title="确认订单并支付">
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
            <div class="dialogFooterButtons">
                <h4>您需支付： ￥{{  paymentForm.value.amount*paymentForm.value.price }}</h4>
                <el-button type="danger" plain style="margin-left: 200px;" @click="paymentTypeDialog = true">选择支付方式</el-button>
            </div>
        </div>
    </el-dialog>
    <!-- 支付方式选择弹窗 -->
    <el-dialog :close-on-click-modal ="false" v-model="paymentTypeDialog" title="选择支付方式">
        <el-radio-group v-model="paymentTypeRadio" size="large">
        <div style="display: flex;flex-direction: column;margin-left: 20px">
            <div class="paymentType">
                <img src="@/assets/img/wechat.png" style="margin-right: 20px;height:40px">
                <el-radio :value="2"><h4>微信扫码支付</h4></el-radio>
            </div>
            <div class="paymentType">
                <img src="@/assets/img/zhifubao.png" style="margin-right: 20px;height:40px">
                <el-radio :value="1"><h4>支付宝扫码支付</h4></el-radio>
            </div>
        </div>
        </el-radio-group>
        <hr>
        <div class="dialogFooterButtons">
            <el-button plain @click="paymentTypeDialog = false">取消支付</el-button>
            <el-button type="danger" plain @click="paymentChoose()">立即支付</el-button>
        </div>
    </el-dialog>
    <!-- 支付成功提示 -->
    <el-dialog :close-on-click-modal ="false" v-model="payCompleteDialog">
        <div style="display: flex ;justify-content: center;align-items: center;">
            <img src="@/assets/img/complete.png" style="height: 50px;">
            <h1>支付成功</h1>
        </div>
        <div class = "dialogFooterButtons">
            <el-button type="danger" @click="closeCompleted()">完成</el-button>
        </div>
    </el-dialog>
</template>
<style>
.mainBoxtop{
    display: flex;
    flex-direction: row;
    background-color: rgb(209, 238, 211);
}
.mainBox{
    display: flex;
    flex-direction: column;
}
.order-category{
    background-color: aqua;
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
margin: 10px;
}
.dialogFooterButtons{
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
}
</style>
