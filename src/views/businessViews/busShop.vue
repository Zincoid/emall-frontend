<script setup>
import { onMounted, reactive, ref, onBeforeMount } from 'vue'
import axios from 'axios';
const dialogAddShop = ref(false)
const modFormVisible = ref(false)
const formLabelWidth = '140px'
const addform = reactive({
    name:'',
    address:'',
    // intro:''
})
const modform = reactive({
    shopId:'',
    name:'',
    address:'',
    // intro:''
})
var shopList = ref([])

onMounted(() =>{
    getShop();
})
const getShop = async() => {
    await axios.get('/api/shop/getShop',{
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {

        shopList.value = res.data.data.shopList;
    })

    .catch(error =>{console.error(error.message)})

}
const addShop = async() => {
    await axios({
        method:'post',
        url:'/api/shop/addShop',
        params:addform,
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {

        window.location.reload()

    })
    .catch(error => {console.error(error.message)})
    dialogAddShop.value = false
}
const delShop = async(id) => {
    await axios({
        method:'delete',
        url:'/api/shop/deleteShop/' + id,
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {

        window.location.reload()
    })
    .catch(error => {console.error(error.message)})
}
const submitShop = (id,name,address) => {
    modform.name = name
    modform.shopId = id
    modform.address = address
    modFormVisible.value = true
}
const modifyShop = async() => {
    await axios({
        method:'put',
        url:'/api/shop/modifyShop',
        params:modform,
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {

        window.location.reload()
    })
    .catch(error => {console.error(error.message)})
}
</script>
<template>

    <div class="busShop" v-for="oneShop in shopList" :key="oneShop.id" >

        <img src="@/assets/img/shop.png" class="shopImg" >
        <div>
            <h2 class="shopName">{{ oneShop.name }}</h2>
            <p style="margin-left: 10px;">发货地址：{{ oneShop.address }}</p>
        </div>

        <el-button class="shopButton" type="success" plain @click="$router.push(`/busHome/shopDetails/${oneShop.id}`)">管理店铺商品</el-button>
        <el-button class="shopButton" type="warning" plain @click="submitShop(oneShop.id,oneShop.name,oneShop.address)">修改店铺信息</el-button>
        <el-button class="shopButton" type="danger" plain @click="delShop(oneShop.id)">删除店铺</el-button>
        </div>

    <el-button plain style="margin-left: 50px;width: 150px;
        height: 50px;margin-top:50px;font-size: 17px;"
        @click="dialogAddShop = true">新建店铺
    </el-button>

    <!-- 新建店铺弹窗 -->
    <el-dialog v-model="dialogAddShop" title="新建店铺" width="500"  >
        <el-form :model="addform">
            <el-form-item label="店铺名称" :label-width="formLabelWidth">
                <el-input v-model="addform.name" autocomplete="off" />
            </el-form-item>
            <el-form-item label="发货地址" :label-width="formLabelWidth">
                <el-input v-model="addform.address" autocomplete="off" />
            </el-form-item>
        </el-form>
        <template #footer>
            <div class="dialog-footer">
            <el-button @click="dialogAddShop = false">取消</el-button>
            <el-button type="primary" @click="addShop()">
                确认新建
            </el-button>
            </div>
        </template>
    </el-dialog>
    <!-- 修改店铺弹窗 -->
    <el-dialog v-model="modFormVisible" title="修改店铺" width="500">
        <el-form :model="modform">
            <el-form-item label="店铺名称" :label-width="formLabelWidth">
                <el-input v-model="modform.name" autocomplete="off" />
            </el-form-item>
            <el-form-item label="发货地址" :label-width="formLabelWidth">
                <el-input v-model="modform.address" autocomplete="off" />
            </el-form-item>
        </el-form>
        <template #footer>
            <div class="dialog-footer">
            <el-button @click="modFormVisible = false">取消</el-button>
            <el-button type="primary" @click="modifyShop()">
                确认修改
            </el-button>
            </div>
        </template>
    </el-dialog>

</template>
<style>
.busShop{
    margin-left: 50px;
    margin-top: 50px;
    display: flex;
    flex-direction: row;
    background-color: antiquewhite;
}
.shopImg{
    margin: 10px;
    height: 100px;
}
.shopName{
    margin-left: 10px;
}
.shopButton{
    width: 150px;
    height: 50px;
    font-size: 17px;
    margin-left: 300px;
    margin-top: 10px;
    margin-right: 20px;
}

</style>
