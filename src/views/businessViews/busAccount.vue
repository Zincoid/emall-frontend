<script setup>
import { useUserStore } from '@/stores/user'
import userEmail from '@/components/userAccount/userEmail.vue'
import noEmail from '@/components/userAccount/noEmail.vue'
import axios from 'axios';
import { ElMessage } from 'element-plus'
import { ref,onMounted,reactive } from 'vue';

const session = useUserStore()
const dialogVerifyPwd = ref(false)
const dialogModifyPwd = ref(false)
const verifyForm = reactive({
  name: '',
})
const modifyForm = reactive({
    password: '',
})
const getUser = async() =>{
    await axios.get('/api/user/getUser',{
        headers:{token:localStorage.getItem("token"),}
    })
    .then(res =>{userData.value = res.data.data.user})
    .catch(error => {console.error(error.message)})
}
const confirmPwd = () => {
    if(verifyForm.name && userData.value.password === verifyForm.name)
    {
        ElMessage({
            message: '密码正确',
            type: 'success',
        })
        modifyForm.password = ''
        verifyForm.name = ''
        dialogVerifyPwd.value = false
        dialogModifyPwd.value = true
    }
    else{ElMessage.error('密码不正确')}
}
const modifyPwd = async() => {
    if (!modifyForm.password) return ElMessage.warning('请输入新密码')
    await axios({
        method:'put',
        url:'/api/user/modifyPwd',
        data: new URLSearchParams({ password: modifyForm.password }),
        headers:{'token':localStorage.getItem("token")}
    })
    .then(res => {
        if (res.data.code !== 200) return ElMessage.error('密码修改失败')
        modifyForm.password = ''
        dialogModifyPwd.value = false
        window.location.reload()
    })
    .catch(error =>{console.error(error.message)})
}
const userData = ref({})
onMounted(() => {
    getUser();
})
</script>
<template>
    <div class="account-mainBox">
        <div v-if="userData.email">
            <userEmail></userEmail>
        </div>
        <div v-else>
            <noEmail></noEmail>
        </div>
        <div class="userAccount" style="padding: 20px;">
            <h2>您的账号：{{userData.username}}</h2>
        <div style="display: flex;flex-direction: row;">
        <h2>您的密码</h2>
        <el-button type="danger"
        size="large" plain
        style="margin-left:50px;margin-top: 17px; "
        @click="dialogVerifyPwd = true">
        修改密码
        </el-button>
        </div>
        <el-button type="danger"
        size="large" plain
        style="margin-left: 30px ;"
        @click="session.logout(); $router.replace('/login')"
        >
        退出登录
        </el-button>
        </div>
    </div>
    <!-- 输入密码弹窗 -->
    <el-dialog v-model="dialogVerifyPwd" title="输入密码后可修改密码" width="500">
    <el-form :model="verifyForm">
      <el-form-item label="密码" label-width="90px">
        <el-input v-model="verifyForm.name" type="password" autocomplete="current-password" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogVerifyPwd = false">取消</el-button>
        <el-button type="primary" @click="confirmPwd()">
          确认
        </el-button>
      </div>
    </template>
  </el-dialog>
  <!-- 输入密码正确后弹窗 -->
  <el-dialog v-model="dialogModifyPwd" title="修改密码" width="500">
    <el-form :model="modifyForm">
      <el-form-item label="密码" label-width="90px">
        <el-input v-model="modifyForm.password" type="password" autocomplete="new-password" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="dialogModifyPwd = false">取消修改</el-button>
        <el-button type="primary" @click="modifyPwd()">
          确认修改
        </el-button>
      </div>
    </template>
  </el-dialog>
</template>
<style>

</style>
