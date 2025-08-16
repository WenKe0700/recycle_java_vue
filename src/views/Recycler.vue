<template>
    <div>


        <div style="margin: 10px 0">
            <el-input style="width: 200px" placeholder="请输入回收员ID" suffix-icon="el-icon-search" v-model="id"></el-input>
            <el-input style="width: 200px" placeholder="请输入回收员状态" suffix-icon="el-icon-user-solid" class="ml-5" v-model="status"></el-input>
            <el-input style="width: 200px" placeholder="回收员是否派遣" suffix-icon="el-icon-mobile-phone" class="ml-5" v-model="isDispatched"></el-input>
            <el-button class="ml-5" type="primary" @click="search">搜索</el-button>
            <el-button type="warning" @click="reset">重置</el-button>
        </div>

<!--        <div style="margin: 10px 0">-->
<!--            <el-button type="primary" @click="handleAdd">新增 <i class="el-icon-circle-plus-outline"></i></el-button>-->
<!--            <el-popconfirm-->
<!--                    class="ml-5"-->
<!--                    confirm-button-text='确定'-->
<!--                    cancel-button-text='取消'-->
<!--                    icon="el-icon-info"-->
<!--                    icon-color="red"-->
<!--                    title="是否确定批量删除数据？"-->
<!--                    @confirm="delBatch"-->
<!--            >-->
<!--                <el-button type="danger" slot="reference">批量删除 <i class="el-icon-remove-outline"></i></el-button>-->
<!--            </el-popconfirm>-->
<!--            <el-upload action="http://localhost:8081/recycler/import" :show-file-list="false" accept="xlsx" :on-success="handleExcelImportSuccess" style="display: inline-block">-->
<!--            <el-button type="primary" class="ml-5">导入 <i class="el-icon-bottom"></i></el-button>-->
<!--            </el-upload>-->
<!--            <el-button type="primary" @click="Exp" class="ml-5">导出 <i class="el-icon-top"></i></el-button>-->
<!--        </div>-->

        <el-table :data="riderList" border stripe :header-cell-class-name="'headerBg'" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="55"></el-table-column>
            <el-table-column prop="id" label="回收员ID" width="80"></el-table-column>
            <el-table-column prop="name" label="姓名" width="80"></el-table-column>
            <el-table-column prop="phone" label="电话号码"></el-table-column>
            <el-table-column prop="completedOrderNum" label="完成订单总数" width="100"></el-table-column>
            <el-table-column prop="sumPayable" label="支付总额"></el-table-column>
            <el-table-column prop="isDispatched" label="是否派遣"></el-table-column>
            <el-table-column prop="score" label="评分" width="50"></el-table-column>
            <el-table-column prop="status" label="状态" width="50"></el-table-column>
            <el-table-column label="操作" width="300"  align="center">
                <template slot-scope="scope">
                    <el-button type="primary" slot="reference" @click="details(scope.row.id)">详细信息 <i class="el-icon-circle-plus-outline"></i></el-button>
                    <el-button type="success" @click="handleEdit(scope.row)">编辑 <i class="el-icon-edit"></i></el-button>
                    <el-popconfirm
                            class="ml-5"
                            confirm-button-text='确定'
                            cancel-button-text='取消'
                            icon="el-icon-info"
                            icon-color="red"
                            title="是否确定删除？"
                            @confirm="del(scope.row.id)"
                    >
                        <el-button type="danger" slot="reference">删除 <i class="el-icon-remove-outline"></i></el-button>
                    </el-popconfirm>
                </template>
            </el-table-column>
        </el-table>
        <div style="padding: 10px 0">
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


        <el-dialog title="回收员信息" :visible.sync="dialogFormVisible" width="30%" >
            <el-form label-width="90px" size="small">
                <el-form-item label="RID">
                    <el-input v-model="rider.id" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="姓名">
                    <el-input v-model="rider.name" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="电话号码">
                    <el-input v-model="rider.phone" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="完成订单数">
                    <el-input v-model="rider.completedOrderNum" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="支付总额">
                    <el-input v-model="rider.sumPayable" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="是否派遣">
                    <el-input v-model="rider.isDispatched" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="评分">
                    <el-input v-model="rider.score" autocomplete="off"></el-input>
                </el-form-item>
                <el-form-item label="状态">
                    <el-input v-model="rider.status" autocomplete="off"></el-input>
                </el-form-item>
            </el-form>
            <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">取 消</el-button>
                <el-button type="primary" @click="save">确 定</el-button>
            </div>
        </el-dialog>
    </div>
</template>

<script>
    import request from "@/utils/request";

    export default {
        name: "Rider",
        data(){
            return{
                riderList:[],
                total: 0,
                pageNum: 1,
                pageSize: 5,
                id:"",
                store:"",
                name:"",
                phone: "",
                completedOrderNum: "",
                sumPayable: "",
                isDispatched:"",
                score:"",
                status:"",
                rider: {},
                riderAccount:{},
                dialogFormVisible: false,
                multipleSelection: []
            }
        },
        created() {
            this.load()
        },
        methods:{
            load() {
                this.request.get("/api/private/v1/rider/RiderInfo",{
                    params:{
                        pageNum:this.pageNum,
                        pageSize:this.pageSize,
                        storeId:'200001',
                    }
                }).then(res=>{
                    console.log(res)
                    this.riderList=res.data.riderList,
                    this.total=res.data.total
                })
            },
            search() {
                this.request.get("/api/private/v1/rider/RiderInfo",{
                    params:{
                        pageNum:this.pageNum,
                        pageSize:this.pageSize,
                        storeId:'200001',
                        query:this.id,
                    }
                }).then(res=>{
                    console.log(res)
                    this.riderList=res.data.riderList,
                        this.total=res.data.total
                })

            },
            save(){
                this.request.put("/api/private/v1/rider/changes/", this.rider).then(res => {
                    if (res) {
                        this.$message.success("保存成功")
                        this.dialogFormVisible = false
                        this.load()
                    } else {
                        this.$message.error("保存失败")
                    }
                })
            },
            handleEdit(row){
                this.rider = JSON.parse(JSON.stringify(row))
                this.dialogFormVisible = true
            },
            del(id){
                request.delete("/api/private/v1/rider/deletion/",{
                    params: {
                        riderId:id
                    }
                }).then(res => {
                    if (res) {
                        this.$message.success("删除成功")
                        this.load()
                    } else {
                        this.$message.error("删除失败")
                    }
                })
            },
            handleAdd(){
                this.dialogFormVisible = true
                this.rider = {}
            },
            handleSelectionChange(val){
                this.multipleSelection = val
            },
            details(id){
                request.get("/api/private/v1/account/accountList",{
                    params:{
                        affiliationId:id
                    }
                }).then(res=>{
                    localStorage.setItem("riderAccount", JSON.stringify(res.data))
                    this.$router.push("/RecyclerDetails")
                })
            },
            delBatch(){
                let ids = this.multipleSelection.map(v => v.id)  // [{}, {}, {}] => [1,2,3]
                request.delete("/recycler/del/batch", {data:ids}).then(res => {
                    if (res) {
                        this.$message.success("批量删除成功")
                        this.load()
                    } else {
                        this.$message.error("批量删除失败")
                    }
                })
            },
            reset(){
                this.id=""
                this.status=""
                this.isDispatched=""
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

<style>
    .headerBg {
        background: #eee!important;
    }
</style>