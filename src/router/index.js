import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/Manage.vue'
import store from "@/store";

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    component: () => import('../views/Manage.vue'),
    redirect: "/home",
    children:[
      { path: 'home', name: '首页', component: () => import('../views/Home.vue')},
      {path:'notification',name:'消息通知',component:()=>import('../views/Notification.vue')},
      {path:'recycler',name:'回收员管理',component:()=>import('../views/Recycler.vue')},
      {path:'orders1',name:'未接订单管理',component:()=>import('../views/Orders1.vue')},
      {path:'orders2',name:'完成订单管理',component:()=>import('../views/Orders2.vue')},
      {path:'orders3',name:'完成订单管理',component:()=>import('../views/Orders3.vue')},
      {path:'orders4',name:'未响应订单管理',component:()=>import('../views/Orders4.vue')},
      {path:'store',name:'门店管理',component:()=>import('../views/Store.vue')},
      {path:'RecyclerDetails',name:'回收员详情',component:()=>import('../views/RecyclerDetails.vue')},
      {path:'OderDetails3',name:'订单详情',component:()=>import('../views/OderDetails3.vue')}
    ]
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue')
  }

]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  localStorage.setItem("currentPathName", to.name)  // 设置当前的路由名称，为了在Header组件中去使用
  store.commit("setPath")  // 触发store的数据更新
  next()  // 放行路由
})

export default router
