<template>
    <div>
        <el-descriptions title="门店信息" class="margin-top"  :column="2" :size="size" border>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-house"></i> 门店ID</template>
                {{store.id}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-view"></i> 门店名称</template>
                {{store.name}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-map-location"></i> 服务区域</template>
                {{store.serviceArea}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-location-outline"></i> 门店地址</template>
                {{store.address}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-discover"></i> 经纬度</template>
                {{store.longitude}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-place"></i> 服务距离</template>
                {{store.serviceDistance}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-coin"></i> 账户金额</template>
                {{store.amount}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-document-checked"></i> 完成订单数</template>
                {{store.completedOrderNum}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-star-off"></i> 门店评分</template>
                {{store.score}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-user"></i> 负责人姓名</template>
                {{store.linkman}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-phone-outline"></i> 联系电话</template>
                {{store.phone}}
            </el-descriptions-item>
            <el-descriptions-item >
                <template slot="label"><i class="el-icon-bell"></i> 门店状态</template>
                <el-tag size="medium">{{store.status}}</el-tag>
            </el-descriptions-item>
        </el-descriptions>
<!--        <el-button type="success" style="margin-left: 885px;margin-top: 20px" @click="handleAdd">修改 <i class="el-icon-edit"></i></el-button>-->
        <el-button type="primary" @click="goback">返回 <i class="el-icon-d-arrow-left"></i></el-button>
    </div>
</template>

<script>
    import request from "@/utils/request";

    export default {
        name: "Store",
        data(){

            return{
                store:[],
                id:'',
                name:'',
                serviceArea:'',
                address:'',
                longitude:'',
                latitude:'',
                serviceDistance:'',
                amount:'',
                completedOrderNum:'',
                isAutoDispatch:'',
                score:'',
                status:'',
                dialogFormVisible:false,
                multipleSelection:[],
                headerBg: 'headerBg',
                size:'medium'
            }
        },
        created() {
            this.load()
        },
        methods:{
            load() {
                this.request.get("/store/page",{
                    params:{
                        id:this.id
                    }
                }).then(res=>{
                    console.log(res)
                    this.store=this.data.store
                })
            },
            goback(){
                this.$router.push("/")
            }
        }
    }
</script>

<style>
    .headerBg {
        background: #eee!important;
    }
</style>