<template>
    <div class="wrapper">
        <div style="margin: 80px 0; text-align: center; color:#203B95;font-family: 华文彩云 ;font-size: 50px;font-weight:bolder"><b>欢迎使用上门回收系统门店后台</b></div>
        <div style="margin: 50px auto; background-color: #fff; width: 350px; height: 300px; padding: 20px; border-radius: 10px">
            <div style="margin: 20px 0; text-align: center; font-size: 24px"><b>登 录</b></div>
            <el-form :model="admin" :rules="rules" ref="adminForm">
                <el-form-item prop="aname">
                    <el-input size="medium" style="margin: 10px 0" prefix-icon="el-icon-user" v-model="admin.aname"></el-input>
                </el-form-item>
                <el-form-item prop="apassword">
                    <el-input size="medium" style="margin: 10px 0" prefix-icon="el-icon-lock" show-password v-model="admin.apassword"></el-input>
                </el-form-item>
                <el-form-item style="margin: 10px 0; text-align: right">
                    <el-button type="primary" size="small"  autocomplete="off" @click="login">登录</el-button>
                </el-form-item>
            </el-form>
        </div>
    </div>
</template>

<script>
    export default {
        name: "Login",
        data() {
            return {
                admin:{},
                rules: {
                    aname: [
                        { required: true, message: '请输入账户ID', trigger: 'blur' },
                        { min: 6, max: 11, message: '长度在 6 到 11个字符', trigger: 'blur' }
                    ],
                    apassword: [
                        { required: true, message: '请输入密码', trigger: 'blur' },
                        { min: 1, max: 20, message: '长度在 1 到 20 个字符', trigger: 'blur' }
                    ],
                }
            }
        },
        methods: {
            login() {
                this.$refs['adminForm'].validate((valid) => {
                    if (valid) {  // 表单校验合法
                        this.request.post("/administrator/login", this.admin).then(res => {
                            if(res.code === '200') {
                                localStorage.setItem("admin", JSON.stringify(res.data))  // 存储用户信息到浏览器
                                this.$router.push("/")
                                this.$message.success("登录成功")
                            } else {
                                this.$message.error(res.msg)
                            }
                        })
                    }
                });
                this.$router.push("/")
            }
        }
    }
</script>

<style>
    .wrapper {
        height: 100vh;
        background-image: linear-gradient(to bottom right,#4169E1 , #E0FFFF);
        overflow: hidden;
    }
</style>
