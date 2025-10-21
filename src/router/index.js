import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Layout',
      component: () => import('@/views/Layout/index.vue'),
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/views/Home/index.vue'),
        },
        {
          path: 'category/:id',
          name: 'category',
          component: () => import('@/views/Category/index.vue'),
        },
        {
          path: 'category/sub/:id',
          name: 'subCategory',
          component: () => import('@/views/SubCategory/index.vue'),
        },
        {
          path: 'detail/:id',
          name: 'detail',
          component: () => import('@/views/Detail/index.vue'),
        },
        {
          path: "cartList/:id?",
          name: 'cartList',
          component: () => import('@/views/CartList/index.vue'),
        },
        {
          path: "checkout/:id?",
          name: 'checkout',
          component: () => import('@/views/Checkout/index.vue'),
        },
        {
          path: 'pay',
          name: 'pay',
          component: () => import('@/views/Pay/index.vue'),
        },
        {
          path: 'paycallback',
          name: 'payback',
          component:() => import('@/views/Pay/components/PayBack.vue')
        },
        {
          path: 'member',
          name: 'member',
          component: () => import('@/views/Member/index.vue'),
          children: [
            {
              path: '',
              name: 'userInfo',
              component: () => import('@/views/Member/components/UserInfo.vue'),
            },
            {
              path: 'order',
              name: 'userOrder',
              component: () => import('@/views/Member/components/UserOrder.vue')
            }
          ]
        }
      ]
    },
    {
      path: '/login',
      name: 'login',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('@/views/Login/index.vue'),
    },
  ],
  // 路由滚动行为定制
  scrollBehavior(){
    return {
      top: 0
    }
  }
})

export default router
