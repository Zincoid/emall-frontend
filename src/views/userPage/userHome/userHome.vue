<script setup>
import axios from 'axios';
import { onMounted,ref } from 'vue';
onMounted(() =>{
    getUser();
})
const getUser = async() =>{
    await axios.get('/api/user/getUser',{
        headers:{token:localStorage.getItem("token"),}
    })
    .then(res =>{userData.value = res.data.data.user})
    .catch(error => {console.error(error.message)})
}
const userData = ref([])
</script>
<template>
    <div class="home-mainBox">
        <div class="user">

            <img src="@/assets/img/userImg.png" style="height: 100px;margin: 20px;">
            <div>
                <h3>{{userData.nickname}}</h3>
                <h4>我的账号：{{userData.username}}</h4>
                <h5>个性签名：{{userData.intro}}</h5>
            </div>
            <div class="address">
                <div style="display: flex;flex-direction: row;">
                <h3 style="margin: 5px;">收货地址</h3>
                <a href="/userHomePage/userAddress"><img src="@/components/icons/addressRight.png" style="height: 40px;margin-left: 150px;"></a>
                </div>

            </div>

        </div>
        <div style="display: flex;flex-direction: row;">
            <a href="/userHomePage/userOrder/userObligation" ><el-link type="info"><h3 style="text-align: center;margin: 50px;">待付款</h3></el-link></a>
            <a href="/userHomePage/userOrder/userNoSend" ><el-link type="info"><h3 style="text-align: center;margin: 50px;">待发货</h3></el-link></a>
            <a href="/userHomePage/userOrder/userNoTakeOver" ><el-link type="info"><h3 style="text-align: center;margin: 50px;">待收货</h3></el-link></a>
        </div>
    </div>
</template>
<style>
.home-mainBox{
    display: flex;
    flex-direction: column;
    height: 500px;
    width: 1200px;
    margin-left: 50px;
    background-color: aliceblue;
}
.user{
    display: flex;
    flex-direction: row;
}
.address{
    width: 300px;
    height: 100px;
    margin-top: 20px;
    margin-left: 500px;
    background-color: antiquewhite;
}
</style>
