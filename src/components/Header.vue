<template>
  <div style="font-size: 12px;line-height: 60px; display: flex">
    <div style="flex: 1">
      <span :class="collapseBtnClass" style="cursor: pointer; font-size: 19px" @click="collapse"></span>

      <el-breadcrumb separator="/" style="display: inline-block; margin-left: 10px">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item>{{ currentPathName }}</el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <el-dropdown style="width: 120px; cursor: pointer;text-align:right">
      <span>{{admin.name}}</span><i class="el-icon-arrow-down" style="margin-left: 5px"></i>
      <el-dropdown-menu slot="dropdown" >
        <el-dropdown-item >
          <span style="text-decoration: none" @click="storeInfo">门店信息</span>
        </el-dropdown-item>
        <el-dropdown-item >
          <span style="text-decoration: none" @click="logout">退出</span>
        </el-dropdown-item>
      </el-dropdown-menu>
    </el-dropdown>
  </div>
</template>

<script>
    export default {
        name: "Header",
        data(){
          return{
            admin:localStorage.getItem("admin") ? JSON.parse(localStorage.getItem("admin")) : {}
          }
        },
        methods:{
          logout() {
            this.$router.push("/login")
            localStorage.removeItem("admin")
            this.$message.success("退出成功")
          },
          storeInfo(){
            this.$router.push("/store")
          }
        },
        props: {
          collapseBtnClass: String,
          collapse: {type:Function},
        },
        computed: {
          currentPathName () {
            return this.$store.state.currentPathName;　　//需要监听的数据
          }
        }
    }
</script>

<style scoped>

</style>