<script setup>
import axios from 'axios';

import { onMounted,reactive,ref } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute()
const shopId = route.params.id
const shopListInfo = ref([])
const itemList = ref([])
const deleteDialog = ref(false)
const addDialog = ref(false)
let itemId = ref()
const addForm = reactive({
    name:'',
    price:'',
    stock:1000,
    image:null,
    category:'',
    brand:'',
    shopId:shopId,
})
const modForm = reactive({
    id:'',
    name:'',
    price:'',
    stock:1000,
    image:null,
    category:'',
    brand:'',
})
const modDialog = ref(false)
onMounted(() => {
    getShopInfo()
    getShopItem()
})
//获取商店列表
const getShopInfo = () => {
    axios({
        method:'get',
        url:'/api/shop/getShop',
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res =>{shopListInfo.value = res.data.data.shopList})
    .catch(error => {console.error(error.message)})
}
const getShopItem = () => {
    axios({
        method:'get',
        url:'/api/item/itemSearch',
        params:{pageSize:999,currentPage:1,shopId:shopId},
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res =>{itemList.value = res.data.data.itemPages.rows})
    .catch(error => {console.error(error.message)})
}
// 打开确认删除弹窗
const openDialog = (id) => {
    deleteDialog.value = true
    itemId = id
}
//打开新增商品弹窗
const openAddDialog = (name) => {
    addForm.brand = name
    addDialog.value = true
}
// 删除商品
const deleteItem = async(id) => {
    await axios({
        method:'delete',
        url:'/api/item/deleteItem/'+id,
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res =>{window.location.reload()})
    .catch(error => {console.error(error.message)})
}
// 添加商品
const addItem = async() => {

    await axios({
        method:'post',
        url:'/api/item/addItem',
        data:addForm,
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res =>{window.location.reload()})
    .catch(error => {console.error(error.message)})
}
// 打开修改商品弹窗
const openModify = (name,price,id) => {
    modForm.name = name
    modForm.price = price
    modForm.id = id
    modDialog.value = true
}
// 修改商品
const modifItem = async() => {

    await axios({
        method:'put',
        url:'/api/item/modifyItem',
        data:modForm,
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res =>{window.location.reload()})
    .catch(error => {console.error(error.message)})
}
</script>
<template>
    <!-- 遍历商店列表并使用v-if找出当前商店 -->
    <div v-for="shop in shopListInfo" :key="shop.id">
        <div v-if="shop.id == shopId" style="display: flex;flex-direction: row;margin-top: 50px;">
            <div style="margin-left: 50px;">
                <img src="@/assets/img/shop.png" style="height: 100px;">
            </div>
            <div><h2 style="margin-top: 20px;margin-left: 50px;font-size: 30px;">{{ shop.name }}</h2></div>
            <el-button type="danger" plain style="margin-top: 20px;margin-left: 400px;height: 50px; width:100px;" @click="openAddDialog(shop.name)">新增商品</el-button>
        </div>
    </div>
    <div style="display: flex; flex-direction: row;margin-left: 50px;margin-top: 20px;flex-wrap: wrap;">
        <div class = "shopItems" v-for="item in itemList" :key="item.id">
            <div v-if="item.image">
                <img :src="item.image" style="height: 200px;">
            </div>
            <div v-else>
                <img src="@/assets/img/categoryImg.png" style="height: 200px;">
            </div>
            <div style="word-wrap: break-word;">{{ item.name }}</div>
            <div style="display: flex;flex-direction: row;">
                <p style="color: rgb(255, 162, 0);margin: 5px;margin-right: 0;">￥</p>
                <h5 style="color: rgb(255, 162, 0);margin: 5px;font-size: 20px;">{{ item.price }}</h5>
            </div>
            <div style="display: flex;flex-direction: row;">
                <el-button class="shopDetailsButton" type="warning" plain @click="openModify(item.name,item.price,item.id)">修改商品</el-button>
                <el-button class="shopDetailsButton" type="danger" plain @click="openDialog(item.id)">删除商品</el-button>
            </div>
        </div>
    </div>
    <div>
        <!-- 确认删除弹窗 -->
        <el-dialog v-model="deleteDialog" title="确认删除商品？" width="30%">
            <div style="display: flex;flex-direction: row;justify-content: center;">
            <el-button plain @click="deleteDialog = false">取消</el-button>
            <el-button type="danger" plain @click="deleteItem(itemId)">确认删除</el-button>
            </div>
        </el-dialog>
        <!-- 新增商品弹窗 -->
        <el-dialog v-model="addDialog" title="新增商品" width="30%">
            <el-form :model="addForm">
                <el-form-item label="新建商品名称:">
                <el-input class="addItemInput" placeholder="请输入商品名称" v-model="addForm.name"></el-input>
                </el-form-item>
                <el-form-item label="新建商品单价:">
                <el-input type="number" class="addItemInput" placeholder="请输入商品单价" v-model="addForm.price"></el-input>
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                    <el-button @click="addDialog = false">取消</el-button>
                    <el-button type="primary" @click="addItem()">
                    确认添加
                    </el-button>
                </div>
            </template>
        </el-dialog>
        <!-- 修改商品弹窗 -->
        <el-dialog v-model="modDialog" title="修改商品" width="30%">
            <el-form :model="modForm">
                <el-form-item label="商品名称:">
                    <el-input v-model="modForm.name"></el-input>
                </el-form-item>
                <el-form-item label="商品单价:">
                    <el-input v-model="modForm.price"></el-input>
                </el-form-item>
            </el-form>
            <template #footer>
                <div class="dialog-footer">
                    <el-button @click="addDialog = false">取消</el-button>
                    <el-button type="primary" @click="modifItem()">
                    确认修改
                    </el-button>
                </div>
            </template>
        </el-dialog>
    </div>
</template>
<style>
.shopItems{
    background-color: antiquewhite;
    margin: 10px;
    border-width: 1px;
    border-color: black;
    border-style: solid;
    width: 200px;
}
.shopDetailsButton{
    margin: 3px;
}

</style>
