<template>
  <el-menu :default-openeds="['1', '3']" style="min-height: 100%; overflow-x: hidden"
             background-color="rgb(50,90,150)"
             text-color="#fff"
             active-text-color="#f0a000"
             :collapse-transition="false"
             :collapse="isCollapse"
             router
    >
        <div style="height: 60px; line-height: 60px; text-align: center">
            <img src="../assets/logo2.png" alt="" style="width: 30px; position: relative; top: 8px; margin-right: 1px">
            <b style="color: white" v-show="logoTextShow">上门回收系统门店后台</b>
        </div>
        <el-menu-item index="/home">
              <i class="el-icon-house"></i>
              <span slot="title">首页</span>
        </el-menu-item>
        <el-menu-item index="/notification">
              <i class="el-icon-chat-dot-square"></i>
              <span slot="title">消息通知<el-badge style="margin-left: 5px;margin-bottom: 10px" class="mark" :value="3"  /></span>
        </el-menu-item>
        <el-submenu index="3">
            <template slot="title">
              <i class="el-icon-s-claim"></i>
              <span slot="title">订单管理</span>
            </template>
            <el-menu-item index="/orders1">
                <template slot="title">未接单</template>
            </el-menu-item>
            <el-menu-item index="/orders2">
                <template slot="title">已接单</template>
            </el-menu-item>
            <el-menu-item index="/orders3">
                <template slot="title">已完成</template>
            </el-menu-item>
            <el-menu-item index="/orders4">
                <template slot="title">未响应</template>
            </el-menu-item>
        </el-submenu>
        <el-menu-item index="/recycler">
            <i class="el-icon-truck"></i>
            <span slot="title">回收员管理</span>
        </el-menu-item>
    </el-menu>
</template>

<script>
    export default {
        name: "Aside",
        props: {
            isCollapse: Boolean,
            logoTextShow: Boolean
        }
    }
</script>

<style scoped>

</style>