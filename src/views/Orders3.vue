<template>
    <div>
<!--        <div>-->
<!--            <el-date-picker style="width: 135px" v-model="value1" type="date" placeholder="开始日期" ></el-date-picker>-->
<!--            <el-date-picker style="width: 135px" v-model="value1" type="date" placeholder="结束日期" class="ml-5"></el-date-picker>-->
<!--        </div>-->
        <div style="margin: 10px 0">
            <span style="font-size: 15px;margin-left: 4px"><i>订单支付总额：</i>{{priceData}}</span>
            <el-input style="width: 135px;margin-left:30px " placeholder="请输入订单ID" suffix-icon="el-icon-search" v-model="id"></el-input>
            <el-input style="width: 135px" placeholder="请输入客户ID" suffix-icon="el-icon-user-solid" class="ml-5" v-model="userId"></el-input>
            <el-input style="width: 140px" placeholder="请输入回收员ID" suffix-icon="el-icon-user-solid" class="ml-5" v-model="riderId"></el-input>
            <el-input style="width: 140px" placeholder="请输入订单类型" suffix-icon="el-icon-mobile-phone" class="ml-5" v-model="type"></el-input>
            <el-input style="width: 130px" placeholder="投诉状态" suffix-icon="el-icon-user-solid" class="ml-5" v-model="complaintStatus"></el-input>
<!--            <el-input style="width: 130px" placeholder="评价状态" suffix-icon="el-icon-user-solid" class="ml-5" v-model="evaluationStatus"></el-input>-->
            <el-button class="ml-5" type="primary" @click="search">搜索</el-button>
            <el-button type="warning" @click="reset">重置</el-button>
        </div>

        <el-table :data="tableData" border stripe :header-cell-class-name="'headerBg'" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="35"></el-table-column>
            <el-table-column prop="id" label="订单ID" width="154"></el-table-column>
            <el-table-column prop="userId" label="客户ID" width="60"></el-table-column>
            <el-table-column prop="riderId" label="回收员ID" width="70"></el-table-column>
            <el-table-column prop="type" label="订单类型" width="50"></el-table-column>
            <el-table-column prop="callTime" label="上门时间" width="135"></el-table-column>
            <el-table-column prop="finishTime" label="完成时间" width="135"></el-table-column>
            <el-table-column prop="isChanged" label="是否变更" width="50" ></el-table-column>
            <el-table-column prop="complaintStatus" label="投诉状态" width="70"></el-table-column>
            <el-table-column prop="evaluationStatus" label="评价状态" ></el-table-column>
            <el-table-column label="操作"  width="200" align="center">
                <template slot-scope="scope">
                    <el-button type="success" @click="orderDetails">详情 <i class="el-icon-circle-plus-outline"></i></el-button>
                    <el-button type="danger" slot="reference" @click="handleEdit(scope.row)">投诉处理 <i class="el-icon-edit-outline"></i></el-button>
<!--                    <el-popconfirm-->
<!--                            class="ml-5"-->
<!--                            confirm-button-text='确定'-->
<!--                            cancel-button-text='取消'-->
<!--                            icon="el-icon-info"-->
<!--                            icon-color="red"-->
<!--                            title="是否确定删除？"-->
<!--                            @confirm="del(scope.row.id)"-->
<!--                    >-->
<!--&lt;!&ndash;                        <el-button type="primary" slot="reference">派单 <i class="el-icon-thumb"></i></el-button>&ndash;&gt;-->
<!--                        <el-button type="danger" slot="reference" @click="changes">投诉处理 <i class="el-icon-edit-outline"></i></el-button>-->
<!--                    </el-popconfirm>-->
                </template>
            </el-table-column>
        </el-table>
        <div style="padding: 5px 0">
            <el-pagination
                    @size-change="handleSizeChange"
                    @current-change="handleCurrentChange"
                    :current-page="pageNum"
                    :page-sizes="[2, 5, 10, 20]"
                    :page-size="pageSize"
                    layout="total, sizes, prev, pager, next, jumper"
                    :total="total">
            </el-pagination>
        </div>


        <el-dialog title="订单投诉处理" :visible.sync="dialogFormVisible" width="30%" >
            <el-form label-width="90px" size="small">
                <el-form-item label="订单ID">
                    <el-input v-model="orders3.id" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="客户ID">
                    <el-input v-model="orders3.userId" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="回收员ID">
                    <el-input v-model="orders3.riderId" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="投诉状态">
                    <el-input v-model="orders3.complaintStatus" autocomplete="off"></el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取 消</el-button>
                <el-button type="primary" @click="changes">确 定</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
    import request from "@/utils/request";

    export default {
        name: "Orders3",
        data(){
            return{
                tableData: [],
                total: 0,
                pageNum: 1,
                pageSize: 5,
                id: "",
                userId:"",
                riderId:"",
                type:"",
                callTime:"",
                finishTime:"",
                isChanged:"",
                complaintStatus:"",
                evaluationStatus:"",
                orders3:{},
                dialogFormVisible:false,
                multipleSelection:[],
                headerBg: 'headerBg',
                priceData:0
            }
        },
        created() {
            this.load()
        },
        methods:{
            load() {
                this.request.get("/api/private/v1/orders/list",{
                    params:{
                        pageNum:this.pageNum,
                        pageSize:this.pageSize,
                        storeId:'200001',
                        status:'已完成'
                    }
                }).then(res=>{
                    console.log(res)
                    this.tableData=res.data.ordersList
                    this.total=res.data.total
                })
                this.request.get("/api/private/v1/orders/sum",{
                    params:{
                        dateCondition:'Year',
                        endTime:'2024-01-01 23:59:59',
                        startTime:'2023-01-01 00:00:00',
                        storeId:'200001',
                    }
                }).then(res=>{
                    console.log(res)
                    this.priceData=res.data.priceData[0]
                })
            },
            search(){
                this.request.get("/api/private/v1/orders/list",{
                    params:{
                        pageNum:this.pageNum,
                        pageSize:this.pageSize,
                        storeId:'200001',
                        status:'已完成',
                        query:this.id
                    }
                }).then(
                    res=>{
                    console.log(res)
                    this.tableData=res.data.ordersList
                    this.total=res.data.total
                })
                this.request.get("/api/private/v1/orders/list",{
                    params:{
                        pageNum:this.pageNum,
                        pageSize:this.pageSize,
                        storeId:'200001',
                        status:'已完成',
                        userId:this.userId
                    }
                }).then(
                    res=>{
                    console.log(res)
                    this.tableData=res.data.ordersList
                    this.total=res.data.total
                })
                this.request.get("/api/private/v1/orders/list",{
                    params:{
                        pageNum:this.pageNum,
                        pageSize:this.pageSize,
                        storeId:'200001',
                        status:'已完成',
                        riderId:this.riderId
                    }
                }).then(res=>{
                    this.request.get("/api/private/v1/orders/sum",{
                        params:{
                            dateCondition:'Year',
                            endTime:'2024-01-01 23:59:59',
                            startTime:'2023-01-01 00:00:00',
                            riderId:this.riderId
                        }
                    }).then(res=>{
                        console.log(res)
                        this.priceData=res.data.priceData[0]
                    }),
                    console.log(res)
                    this.tableData=res.data.ordersList
                    this.total=res.data.total
                })
                // this.request.get("/api/private/v1/orders/sum",{
                //     params:{
                //         dateCondition:'Year',
                //         endTime:'2024-01-01 23:59:59',
                //         startTime:'2023-01-01 00:00:00',
                //         riderId:this.riderId
                //     }
                // }).then(res=>{
                //     console.log(res)
                //     this.priceData=res.data.priceData[0]
                // }),
                this.request.get("/api/private/v1/orders/list",{
                    params:{
                        pageNum:this.pageNum,
                        pageSize:this.pageSize,
                        storeId:'200001',
                        status:'已完成',
                        type:this.type
                    }
                }).then(res=>{
                    this.request.get("/api/private/v1/orders/sum",{
                        params:{
                            dateCondition:'Year',
                            endTime:'2024-01-01 23:59:59',
                            startTime:'2023-01-01 00:00:00',
                            storeId:'200001',
                            type:this.type
                        }
                    }).then(res=>{
                        console.log(res)
                        this.priceData=res.data.priceData[0]
                    }),
                    console.log(res)
                    this.tableData=res.data.ordersList
                    this.total=res.data.total
                })
                // this.request.get("/api/private/v1/orders/sum",{
                //     params:{
                //         dateCondition:'Year',
                //         endTime:'2024-01-01 23:59:59',
                //         startTime:'2023-01-01 00:00:00',
                //         storeId:'200001',
                //         type:this.type
                //     }
                // }).then(res=>{
                //     console.log(res)
                //     this.priceData=res.data.priceData[0]
                // }),
                this.request.get("/api/private/v1/orders/list",{
                    params:{
                        pageNum:this.pageNum,
                        pageSize:this.pageSize,
                        storeId:'200001',
                        status:'已完成',
                        complaintStatus:this.complaintStatus
                    }
                }).then(res=>{
                    console.log(res)
                    this.tableData=res.data.ordersList
                    this.total=res.data.total
                })
                this.request.get("/api/private/v1/orders/list",{
                    params:{
                        pageNum:this.pageNum,
                        pageSize:this.pageSize,
                        storeId:'200001',
                        status:'已完成',
                        evaluationStatus:this.evaluationStatus
                    }
                }).then(res=>{
                    console.log(res)
                    this.tableData=res.data.ordersList
                    this.total=res.data.total
                })
            },
            complainted(){
                this.request.get("/api/private/v1/orders/list",{
                    params:{
                        pageNum:this.pageNum,
                        pageSize:this.pageSize,
                        storeId:'200001',
                        status:'已完成',
                        complaintStatus:'已处理'
                    }
                }).then(res=>{
                    console.log(res)
                    this.tableData=res.data.ordersList
                    this.total=res.data.total
                })
            },
            changes(){
                this.request.put("/api/private/v1/orders/changes/", this.orders3).then(res => {
                    if (res) {
                        this.$message.success("投诉已处理")
                        this.dialogFormVisible = false
                        this.complainted()
                    } else {
                        this.$message.error("投诉处理失败")
                    }
                })
            },
            orderDetails(){
                this.$router.push("/OderDetails3")
            },
            handleEdit(row){
                this.orders3 = JSON.parse(JSON.stringify(row))
                this.dialogFormVisible = true
            },
            handleAdd(){
                this.dialogFormVisible = true
                this.recycler = {}
            },
            handleSelectionChange(val){
                this.multipleSelection = val
            },
            reset(){
                this.id=""
                this.userId=""
                this.riderId=""
                this.type=""
                this.complaintStatus=""
                this.evaluationStatus=""
                this.load()
            },
            handleSizeChange(pageSize) {
                console.log(pageSize)
                this.pageSize = pageSize
                this.load()
            },
            handleCurrentChange(pageNum) {
                console.log(pageNum)
                this.pageNum = pageNum
                this.load()
            },
            Exp(){
                window.open("http://localhost:8081/recycler/export")
            },
            handleExcelImportSuccess() {
                this.$message.success("导入成功")
                this.load()
            }
        }
    }
</script>

<style scoped>

</style>