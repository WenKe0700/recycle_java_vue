<template>
    <div>
        <el-descriptions title="订单详情信息信息" class="margin-top"  :column="2" :size="size" border>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-tickets"></i> 订单ID</template>
                {{ordersList.id}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-user"></i> 客户ID</template>
                {{ordersList.userId}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-truck"></i> 回收员ID</template>
                {{ordersList.riderId}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-house"></i> 门店ID</template>
                {{ordersList.storeId}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-shopping-cart-2"></i> 订单类型</template>
                {{ordersList.type}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-goods"></i> 重量</template>
                {{ordersList.weight}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-date"></i> 上门时间</template>
                {{ordersList.callTime}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-s-custom"></i> 联系人</template>
                {{ordersList.linkman}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-mobile-phone"></i> 联系电话</template>
                {{ordersList.phone}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-notebook-2"></i> 备注要求</template>
                {{ordersList.requirement}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-map-location"></i> 收获地址</template>
                {{ordersList.address}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-coin"></i> 价格</template>
                {{ordersList.price}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-price-tag"></i> 订单详细类型</template>
                {{ordersList.detailTypeName}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-date"></i> 订单完成时间</template>
                {{ordersList.finishTime}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-chat-line-round"></i> 投诉意见</template>
                {{ordersList.complaints}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-warning-outline"></i> 投诉状态</template>
                {{ordersList.complaintStatus}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-star-off"></i> 评价状态</template>
                {{ordersList.evaluationStatus}}
            </el-descriptions-item>
            <el-descriptions-item>
                <template slot="label"><i class="el-icon-help"></i> 是否经过变更</template>
                <el-tag size="medium" type="danger">{{ordersList.isChanged}}</el-tag>
            </el-descriptions-item>
        </el-descriptions>
        <div style="margin-left: 950px;margin-top: 20px">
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
                size:'medium',
                ordersList:localStorage.getItem("ordersList") ? JSON.parse(localStorage.getItem("ordersList")) : []
            }

        },
        methods:{
            goback(){
                this.$router.push("/orders3")
            }
        }
    }
</script>

<style scoped>

</style>