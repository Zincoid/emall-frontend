<script setup>
import axios from 'axios'
import { ref,onMounted,reactive } from 'vue'
const userInfo = ref({})
const dialogFormVisible = ref(false)
const form = reactive({
  email: ''
})
const getUser = () => {
    axios({
        method:'get',
        url:'/api/user/getUser',
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {userInfo.value = res.data.data.user})
    .catch(error =>{console.error(error.message)})
}
const modEmail = () => {
    axios({
        method:'put',
        url:'/api/user/modifyMail',
        params:form,
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {

        window.location.reload()
    })
    .catch(error =>{console.error(error.message)})
}
const openDialog = (email) => {
    form.email = email
    dialogFormVisible.value = true
}
onMounted(() => {
    getUser()
})
</script>
<template>
    <div class="userMail">
        <h2>您已绑定邮箱：{{userInfo.email}}</h2>
        <el-button type="danger" plain style="margin-top: 20px;margin-left: 20px;" @click="openDialog(userInfo.email)">修改邮箱</el-button>
    </div>
<!-- 修改邮箱 -->
    <el-dialog v-model="dialogFormVisible" title="修改邮箱" width="500">
    <el-form :model="form">
      <el-form-item label="请输入邮箱" label-width="120px">
        <el-input v-model="form.email" autocomplete="off" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消绑定</el-button>
        <el-button type="primary" @click="modEmail()">
          确认并保存
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style>
.userMail{
    display: flex;
    flex-direction: row;
    padding: 20px;
}
</style>
