<script setup>
import axios from 'axios';
import { ref,onMounted,reactive } from 'vue';
const userAdd = ref([]);
const getAdd = async(userAdd) =>{
    await axios.get('/api/address/getAddress',{
        headers:{token:localStorage.getItem("token"),}
    })
    .then(res =>{userAdd.value = res.data.data.addressList})
    .catch(error => {console.error(error.message)})
}
const addAddress = async() => {
    await axios({
        method:'post',
        url:'/api/address/addAddress',
        data:addform,
        headers:{'token':localStorage.getItem("token")},
    })
    .then(() => window.location.reload())
    .catch(error => {console.error(error.message)})
}
const delAddress = (id) => {
    axios({
        method:'delete',
        url:'/api/address/deleteAddress/'+id,
        headers:{'token':localStorage.getItem("token")},
    })
    .then(res=>{window.location.reload()})
    .catch(error => {console.error(error.message)})
}
const subAddress = (id,province,city,town,street,mobile,receiver) => {
    modform.id = id,modform.province = province,modform.city = city,
    modform.town = town,modform.street = street,modform.mobile = mobile,
    modform.receiver = receiver,
    modFormVisible.value = true
}
const modifyAddress = () => {
    axios({
        method:'put',
        url:'/api/address/modifyAddress',
        data:modform,
        headers:{'token':localStorage.getItem("token")},
    })
    .then(res=>{window.location.reload()})
    .catch(error => {console.error(error.message)})
}
onMounted(() => {
    getAdd(userAdd);

})
const addFormVisible = ref(false)
const modFormVisible = ref(false)
const formLabelWidth = '140px'
let closeDialog = () => {

    addAddress()
}
const addform = reactive({
    province: '',
    city: '',
    town: '',
    street: '',
    mobile: '',
    receiver:''
})
const modform = reactive({
    id:'',
    province: '',
    city: '',
    town: '',
    street: '',
    mobile: '',
    receiver:''
})

</script>
<template>
    <div class="address-mainBox">
        <h1 style="margin-left: 20px;">我的收货地址</h1>
        <div class="topNav">
            <div class="custom"><h3 class="data">收货人</h3></div>
            <div class="phoneNumber"><h3 class="data">手机号码</h3></div>
            <div class="location"><h3 class="data" >所在地区（省市）</h3></div>
            <div class="userAddress"><h3 class="data">详细地址</h3></div>

            <div class="operation"><h3 class="data">操作</h3></div>
            <el-button type="danger" style="margin-top: 25px;margin-right: 10px;" plain @click="addFormVisible = true">新增地址</el-button>
            <!-- 新增地址弹窗 -->
            <el-dialog :close-on-click-modal ="false" v-model="addFormVisible" title="新建地址" width="700">
                <el-form :model="addform">
                <el-form-item label="收货人" :label-width="formLabelWidth">
                <el-input v-model="addform.receiver" autocomplete="off" placeholder="请输入收货人姓名"  />
                </el-form-item>
                <el-form-item label="手机号码" :label-width="formLabelWidth">
                <el-input v-model="addform.mobile" autocomplete="off" placeholder="请输入联系电话" />
                </el-form-item>
                <el-form-item label="收货省份" :label-width="formLabelWidth">
                <el-input v-model="addform.province" autocomplete="off" placeholder="例如：辽宁省 （直辖市可以不用填写）" />
                </el-form-item>
                <el-form-item label="收货城市" :label-width="formLabelWidth">
                <el-input v-model="addform.city" autocomplete="off" placeholder="例如：大连市/北京市" />
                </el-form-item>
                <el-form-item label="收货城市区域" :label-width="formLabelWidth">
                <el-input v-model="addform.town" autocomplete="off" placeholder="例如：金州区/朝阳区（若城市没有分区可以不用填写）" />
                </el-form-item>
                <el-form-item label="收货具体地址" :label-width="formLabelWidth">
                <el-input v-model="addform.street" autocomplete="off" placeholder="请输入街道、楼栋及门牌号" />
                </el-form-item>
                </el-form>
                <template #footer>
                    <div class="dialog-footer">
                    <el-button @click="addFormVisible = false">取消</el-button>
                    <el-button type="primary" @click="addFormVisible = false">
                    确认添加
                    </el-button>
                    </div>
                </template>
            </el-dialog>
            <!-- 修改地址弹窗 -->
            <el-dialog :close-on-click-modal ="false" v-model="modFormVisible" title="修改地址" width="700" >
                <el-form :model="modform">
                <el-form-item label="收货人" :label-width="formLabelWidth">
                <el-input v-model="modform.receiver" autocomplete="off" placeholder="请输入收货人姓名"  />
                </el-form-item>
                <el-form-item label="手机号码" :label-width="formLabelWidth">
                <el-input v-model="modform.mobile" autocomplete="off" placeholder="请输入联系电话" />
                </el-form-item>
                <el-form-item label="收货省份" :label-width="formLabelWidth">
                <el-input v-model="modform.province" autocomplete="off" placeholder="例如：辽宁省 （直辖市可以不用填写）" />
                </el-form-item>
                <el-form-item label="收货城市" :label-width="formLabelWidth">
                <el-input v-model="modform.city" autocomplete="off" placeholder="例如：大连市/北京市" />
                </el-form-item>
                <el-form-item label="收货城市区域" :label-width="formLabelWidth">
                <el-input v-model="modform.town" autocomplete="off" placeholder="例如：金州区/朝阳区（若城市没有分区可以不用填写）" />
                </el-form-item>
                <el-form-item label="收货具体地址" :label-width="formLabelWidth">
                <el-input v-model="modform.street" autocomplete="off" placeholder="请输入街道、楼栋及门牌号" />
                </el-form-item>
                </el-form>
                <template #footer>
                <div class="dialog-footer">
                <el-button @click="modFormVisible = false">取消</el-button>
                <el-button type="primary" @click="modifyAddress()">
                确认修改
                </el-button>
            </div>
            </template>
            </el-dialog>
        </div>
        <div class="topNav" v-for="item in userAdd" :key="item">
            <div class="custom"><h3 class="data">{{item.receiver}}</h3></div>
            <div class="phoneNumber"><h3 class="data">{{item.mobile}}</h3></div>
            <div class="location"><h3 class="data" >{{ item.province }}{{ item.city }}</h3></div>
            <div class="userAddress"><h3 class="data">{{item.town}}{{ item.street }}</h3></div>

            <div class="operation">
                <el-button type="warning" style="margin-top: 20px;" plain @click="subAddress(
                    item.id,item.province,item.city,item.town,item.street,item.mobile,item.receiver
                    )">修改</el-button>
                <el-button type="danger" style="margin-top: 20px;" plain @click="delAddress(item.id)">删除</el-button>

            </div>
        </div>
    </div>
</template>
<style>
.topNav{
    background-color: rgb(249, 235, 235);
    display: flex;
    flex-direction: row;
    margin-left: 20px;
}
.custom{
    width: 150px;
    text-align: center;
    padding: 10px;
}
.phoneNumber{
    width: 200px;
    text-align: center;
    padding: 10px;
}
.location{
    width: 200px;
    text-align: center;
    padding: 10px;
}
.userAddress{
    width: 350px;
    text-align: center;
    padding: 10px;
}
.zipCode{
    width: 150px;
    text-align: center;
    padding: 10px;
}
.operation{
    width: 150px;
    text-align: center;
    padding: 10px;
}
</style>
