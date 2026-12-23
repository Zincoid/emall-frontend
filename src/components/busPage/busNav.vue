<script setup>
import { Document, Menu as IconMenu, Setting } from '@element-plus/icons-vue'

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
      <el-menu-item index="/busHome">
          <el-icon><icon-menu /></el-icon>

          <span>首页</span>
        </el-menu-item>

        <el-menu-item index="/busHome/busOrder">
          <el-icon><document /></el-icon>
          <span>我的订单</span>
        </el-menu-item>

        <el-menu-item index="/busHome/busShop">
          <el-icon><document /></el-icon>
          <span>我的店铺</span>
        </el-menu-item>

        <el-menu-item index="/busHome/busAccount">
          <el-icon><setting /></el-icon>
          <span>账户管理</span>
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
