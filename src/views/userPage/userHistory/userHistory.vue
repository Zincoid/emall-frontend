<script setup lang="ts">

</script>
<template>
    <div class="history-mainBox">
      <div style="display: flex;flex-direction: row;">
      <div class="order-category">
        <a @click="$router.push('')">
            <img src="@/assets/img/categoryImg.png" style="height: 100px;">
        </a>
        <p style="width: 200px;font-size: 12px;margin-left: 5px;">AOGZ户外工装外套男生秋冬季2024新款机能风美式夹克三合一冲锋衣</p>

      </div>
      <div class="order-price"><h2 style="color: rgb(255, 162, 0);">￥239</h2></div>
      <div class="order-number"><h3>1</h3></div>
      <div class="order-payment"><h3>￥239</h3></div>
      <div class="order-state"><h3>已完成</h3></div>
      <div class="order-operation">
        <el-button type="danger" style="height: 30px;width: 100px;" plain>删除</el-button>
        <el-button type="warning" style="margin-top: 15px ;margin-left: 0px;width: 100px;" plain>加入购物车</el-button>
      </div>
    </div>

    </div>
</template>
<style>
.history-mainBox{
    margin-left: 20px;
    margin-top: 50px;
}
</style>
