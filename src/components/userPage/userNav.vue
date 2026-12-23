<script setup>
import { Document, Menu as IconMenu, Location, Setting } from '@element-plus/icons-vue'

</script>
<template>
    <div>
      <!-- 左侧导航栏 -->
      <el-col :span="24">
      <el-menu
        offset="120"
        :default-active="$route.path"
        class="el-menu-vertical-demo"
        router
      >
      <el-menu-item index="/userHomePage">
          <el-icon><icon-menu /></el-icon>

          <span>首页</span>
        </el-menu-item>
        <el-menu-item index="/userHomePage/userShopCart">
          <el-icon><icon-menu /></el-icon>
          <span>我的购物车</span>
        </el-menu-item>
        <el-menu-item index="/userHomePage/userOrder">
          <el-icon><document /></el-icon>
          <span>我的订单</span>
        </el-menu-item>
        <el-menu-item index="/userHomePage/userHistory">
          <el-icon><setting /></el-icon>
          <span>浏览历史</span>
        </el-menu-item>
        <el-sub-menu index="settings">
          <template #title>
            <el-icon><location /></el-icon>
            <span>账户设置</span>
          </template>
            <el-menu-item index="/userHomePage/userData">个人资料</el-menu-item>
            <el-menu-item index="/userHomePage/userAddress">收货地址</el-menu-item>
        </el-sub-menu>
          <el-menu-item index="/userHomePage/userAccount">
          <el-icon><setting /></el-icon>
          <span>账户管理</span>
        </el-menu-item>
          <el-menu-item index="/userHomePage/userMessage" disabled>
          <el-icon><setting /></el-icon>
          <span>我的消息</span>
        </el-menu-item>
      </el-menu>
    </el-col>
    </div>
</template>
<style scoped>
.el-menu-vertical-demo{
    margin-top: 50px;
    margin-bottom: 50px;
    /* position: fixed; */

}
.el-menu{
    background-color: white;
    width: 200px;
}
</style>
