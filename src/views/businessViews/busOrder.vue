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
        <el-menu-item index="/busHome/busOrder">所有订单</el-menu-item>
        <el-menu-item index="/busHome/busOrder/busObligation">买家未支付</el-menu-item>
        <el-menu-item index="/busHome/busOrder/busNoSend">待发货</el-menu-item>
        <el-menu-item index="/busHome/busOrder/busNoTakeOver">买家待收货</el-menu-item>
        <el-menu-item index="/busHome/busOrder/busAfterSales">待售后</el-menu-item>
        <el-menu-item index="/busHome/busOrder/busCompleted">已完成</el-menu-item>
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
      <div ><h3>商品</h3></div>
      <div style="margin-left: 400px;"><h3>单价</h3></div>
      <div style="margin-left: 80px;"><h3>数量</h3></div>
      <div style="margin-left: 80px;"><h3>实付款</h3></div>
      <div style="margin-left: 80px;"><h3>交易状态</h3></div>
      <div style="margin-left: 80px;"><h3>操作</h3></div>
    </div>
    <router-view></router-view>
    </div>
</template>
<style>
</style>
