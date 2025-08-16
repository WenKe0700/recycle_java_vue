<template>
    <div>
        <el-descriptions title="回收员信息" class="margin-top"  :column="2" :size="size" border>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-house"></i> 账户ID</template>
                {{riderAccount.id}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-user"></i> 回收员ID</template>
                {{riderAccount.riderId}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-price-tag"></i> 用户名</template>
                {{riderAccount.nickname}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-news"></i> 姓名</template>
                {{riderAccount.name}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-key"></i> 身份证号</template>
                {{riderAccount.idNumber}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-mobile-phone"></i> 手机号码</template>
                {{riderAccount.phone}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-male"></i> 性别</template>
                {{riderAccount.phone}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-date"></i> 年龄</template>
                {{riderAccount.age}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-document-checked"></i> 完成订单数</template>
                {{riderAccount.completedOrderNum}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-coin"></i> 支付总额</template>
                {{riderAccount.sumPayable}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-data-analysis"></i> 骑手评分</template>
                {{riderAccount.score}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-bell"></i> 骑手状态</template>
                <el-tag size="medium" type="danger"> {{riderAccount.status}}</el-tag>
            </el-descriptions-item>
        </el-descriptions>
        <div style="margin-left: 970px;margin-top: 20px">
            <el-button type="primary" @click="goback">返回 <i class="el-icon-d-arrow-left"></i></el-button>
        </div>
    </div>
</template>

<script>
    import Recycler from "@/views/Recycler";

    export default {
        name: "RecyclerDetails",
        data(){
            return{
                headerBg: 'headerBg',
                accountList:[],
                size:'medium',
                nickname:"",
                idNumber:"",
                riderAccount:localStorage.getItem("riderAccount") ? JSON.parse(localStorage.getItem("riderAccount")) : []
            }

        },
        methods:{
            load(){
                this.request.get("/api/private/v1/account/accountList",{
                    params:{
                        affiliationId:this.riderId
                    }
                }).then(res=>{
                    console.log(res)
                    this.riderAccountt=res.data.accountList
                })
            },
            goback(){
                this.$router.push("/recycler")
            }
        }
    }
</script>

<style scoped>

</style>