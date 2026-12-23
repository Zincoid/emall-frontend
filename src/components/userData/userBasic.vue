<script setup>
import axios from 'axios';
import { ElMessage, useFormDisabled } from 'element-plus';
import { onMounted,ref,reactive,watch } from 'vue';
const userData = ref({})
const userForm = ref({
    nickname:'',
    intro:'',
    gender:''
})
const getUser = async() =>{
    await axios.get('/api/user/getUser',{
        headers:{token:localStorage.getItem("token"),}
    })
    .then(res =>{
        userData.value = res.data.data.user;

    })
    .catch(error => {console.error(error.message)})
}
// 使用 watch 监视 userData.nickname 的变化
watch(userData, (newData) => {
  userForm.value.nickname = newData.nickname;
});
// 使用 watch 监视 userForm.nickname 的变化
watch(() => userForm.value.nickname, (newNickname) => {
  userData.value.nickname = newNickname;
});
// 使用 watch 监视 userData.intro 的变化
watch(userData, (newData) => {
  userForm.value.intro = newData.intro;
});
// 使用 watch 监视 userForm.intro 的变化
watch(() => userForm.value.intro, (newIntro) => {
  userData.value.intro = newIntro;
});
// 使用 watch 监视 userData.gender 的变化
watch(userData, (newData) => {
  userForm.value.gender = newData.gender;
});
// 使用 watch 监视 userForm.gender 的变化
watch(() => userForm.value.gender, (newGender) => {
  userData.value.gender = newGender;
});
// 初始化 userForm.nickname 为 userData.nickname
userForm.value.nickname = userData.value.nickname;
// 修改个人信息
const modUserInfo = async() => {
  const userNickname  = userForm.value.nickname
  const userIntro  = userForm.value.intro
  const userGender  = userForm.value.gender

  await axios({
    method:'put',
    url:'/api/user/modifyUser',
    data:{
      nickname:userNickname,
      intro:userIntro,
      gender:userGender
    },
    headers:{'token':localStorage.getItem("token")}
  })
  .then(({ data }) => {
    if (data.code !== 200) return ElMessage.error('个人信息修改失败')
    ElMessage.success('个人信息修改成功')
    location.reload()
  })
  .catch(() => ElMessage.error('个人信息修改失败'))
}
onMounted(() =>{
    getUser()
})
</script>
<template>
    <div style="display: flex;flex-direction: row;">
        <h3 style="margin-top: 30px;margin-right: 5px;">亲爱的</h3>
        <h1>{{userData.nickname}}</h1>
        <h3 style="margin-top: 30px;margin-left: 5px;">你好</h3>
    </div>
    <div style="display: flex;flex-direction: row;">
        <h3 style="color: red;">*</h3>
        <h3>当前头像</h3>
        <img src="@/assets/img/userImg.png" style="height: 200px;">
    </div>
    <el-form :model="userForm">
    <div style="display: flex;flex-direction: row;margin-top: 10px;">
        <h3 style="color: red;">*</h3>
        <h3>昵称：</h3>
        <el-input v-model="userForm.nickname"  style="width: 340px;height: 40px;margin-top: 15px;" placeholder="请输入您的昵称" />
    </div>
    <div style="display: flex;flex-direction: row;margin-top: 10px;">
        <h3 style="color: red;">*</h3>
        <h3>个性签名：</h3>
        <el-input
        v-model="userForm.intro"
        style="width: 400px;margin-top: 15px;"
        :autosize="{ minRows: 1, maxRows: 30 }"
        type="textarea"
        placeholder="请输入您的个性签名"
        />
    </div>

    <div style="display: flex;flex-direction: row;margin-top: 10px;">
        <h3 style="color: red;">*</h3>
        <h3>性别：</h3>
        <el-radio-group v-model="userForm.gender">
        <el-radio value="男" size="large">男</el-radio>
        <el-radio value="女" size="large">女</el-radio>
        <el-radio value="保密" size="large">保密</el-radio>
        </el-radio-group>
    </div>
    </el-form>
    <el-button type="danger" style="height: 50px;width: 150px;margin-left: 500px;" plain @click="modUserInfo()">保存个人信息</el-button>
</template>
<style>

</style>
