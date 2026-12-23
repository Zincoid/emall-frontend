<template>
    <div style="margin: 20px;">
    <el-menu
    :default-active="$route.path"
    class="el-menu-userdata"
    mode="horizontal"
    style="width: 270px"

    router
    >
        <el-menu-item index="/userHomePage/userData">基本资料</el-menu-item>
        <el-menu-item index="/userHomePage/userData/userImg">头像照片</el-menu-item>
    </el-menu>
    <RouterView></RouterView>
    </div>
</template>
