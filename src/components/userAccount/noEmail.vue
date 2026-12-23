<script setup>
import axios from 'axios';
import { ref,onMounted,reactive } from 'vue';
const userInfo = ref({})
const form = reactive({
  email: '',
})
const dialogFormVisible = ref(false)
const formLabelWidth = '140px'
const bindEmail = () => {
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
const getUser = () => {
    axios({
        method:'get',
        url:'/api/user/getUser',
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {userInfo.value = res.data.data.user})
    .catch(error =>{console.error(error.message)})
}
onMounted(() => {
    getUser()
})
</script>
<template>
    <div class="userMail">
        <h2>您还未绑定邮箱，密码如果需要找回，邮箱是唯一验证方式，请尽快绑定邮箱</h2>
        <el-button type="danger"
        size="large" plain
        style="margin-left:100px;margin-top: 17px;"
        @click="dialogFormVisible = true">
        立即绑定
        </el-button>
    </div>

    <el-dialog v-model="dialogFormVisible" title="绑定邮箱" width="500">
    <el-form :model="form">
      <el-form-item label="请输入邮箱" :label-width="formLabelWidth">
        <el-input v-model="form.email" autocomplete="off" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取消绑定</el-button>
        <el-button type="primary" @click="bindEmail()">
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
