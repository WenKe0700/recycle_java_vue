<template>
    <el-row>
        <el-card class="box-card" style="margin-bottom: 15px">
            <div slot="header" class="clearfix" style="height:10px">
                <span style="font-size: 20px">{{notification.type}}</span>
                <el-button style="float: right;font-size: 15px; padding: 3px 0;color: red" type="text">{{notification.status}}</el-button>
            </div>
            <div class="text item">
                {{notification.content}}
            </div>
        </el-card>
    </el-row>
</template>

<script>
    export default {
        name: "Notification",
        data(){
            return{
                notificationList:[],
                id:"",
                sender_id:'',
                senderRole:'',
                objectId:'',
                receiverId:'',
                receiverRole:'',
                content:'',
                status:'',
                type:''
            }

        },
        methods:{
            load(){
                this.request.get("/api/private/v1/notification/notificationList",{
                    params:{
                        receiverId:this.storeId
                    }
                }).then(res=>{
                    console.log(res)
                    this.NotificationList=res.data.notificationList
                })
            }
        }
    }
</script>

<style scoped>

    .text {
        font-size: 18px;
        padding-bottom: 50px;
    }

    .item {
        margin-bottom: 18px;
    }

    .clearfix:before,
    .clearfix:after {
        display: table;
        content: "";
    }
    .clearfix:after {
        clear: both
    }

    .box-card {
        height: 100px;
        width: 1050px;
    }
</style>