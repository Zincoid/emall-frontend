<script setup lang="ts">
import { ref } from 'vue'
const input = ref('')
const handleSelect = (key: string, keyPath: string[]) => {

}
</script>
<template>
    <div style="margin: 20px;">
    <el-menu
    :default-active="$route.path"
    class="el-menu-demo"
    mode="horizontal"
    style="width: 1000px;"
    @select="handleSelect"
    router
    >
        <el-menu-item index="/userHomePage/userOrder">所有订单</el-menu-item>
        <el-menu-item index="/userHomePage/userOrder/userObligation">待付款</el-menu-item>
        <el-menu-item index="/userHomePage/userOrder/userNoSend">待发货</el-menu-item>
        <el-menu-item index="/userHomePage/userOrder/userNoTakeOver">待收货</el-menu-item>
        <el-menu-item index="/userHomePage/userOrder/userAfterSales">待售后</el-menu-item>
        <el-menu-item index="/userHomePage/userOrder/userCompleted">已完成</el-menu-item>
    </el-menu>
    <div style="margin: 20px;display: flex;flex-direction: row;">
      <el-input
      v-model="input"
      style="width: 240px"
      placeholder="请输入订单名称"
      clearable
      />
      <el-button>查询</el-button>
    </div>
    <div style="display: flex;flex-direction: row;">
      <div ><h3 style="margin-left: 50px;">商品</h3></div>
      <div style="margin-left: 350px;"><h3>单价</h3></div>
      <div style="margin-left: 80px;"><h3>数量</h3></div>
      <div style="margin-left: 80px;"><h3>实付款</h3></div>
      <div style="margin-left: 80px;"><h3>交易状态</h3></div>
      <div style="margin-left: 100px;"><h3>操作</h3></div>
    </div>
    <router-view></router-view>
    </div>
</template>
<style>
</style>
