import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw, RouteLocationNormalized, NavigationGuardNext } from 'vue-router'
import { useLoginStore } from '@/stores'
import { ElMessage, ElLoading } from 'element-plus'
import type { LoadingInstance } from 'element-plus'

// 扩展Window接口
declare global {
  interface Window {
    showLoading?: () => void
    hideLoading?: () => void
  }
}

// 定义全局加载管理器
const loadingManager = {
  loadingInstance: null as LoadingInstance | null,
  show() {
    if (!this.loadingInstance) {
      this.loadingInstance = ElLoading.service({
        lock: true,
        text: '加载中...',
        background: 'rgba(0, 0, 0, 0.7)',
      })
      window.showLoading = () => {}
      window.hideLoading = () => this.hide()
    }
  },
  hide() {
    if (this.loadingInstance) {
      this.loadingInstance.close()
      this.loadingInstance = null
      window.showLoading = undefined
      window.hideLoading = undefined
    }
  },
}

// 定义路由配置
const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    name: 'Layout',
    component: () => import('@/views/Layout/index.vue'),
    meta: {
      title: '首页布局',
      keepAlive: true, // 缓存布局组件
    },
    children: [
      {
        path: '',
        name: 'Home',
        component: () => import('@/views/Home/index.vue'),
        meta: {
          title: '首页',
          keepAlive: true, // 缓存首页
        },
      },
      {
        path: 'category/:id',
        name: 'Category',
        component: () => import('@/views/Category/index.vue'),
        meta: {
          title: '商品分类',
          keepAlive: true, // 缓存分类页
        },
      },
      {
        path: 'category/sub/:id',
        name: 'Subcategory',
        component: () => import('@/views/SubCategory/index.vue'),
        meta: {
          title: '商品分类的单个商品',
          keepAlive: false, // 不缓存子分类页
        },
      },
      {
        path: 'detail/:id',
        name: 'Detail',
        component: () => import('@/views/Detail/index.vue'),
        meta: {
          title: '商品详情页',
          keepAlive: false, // 商品详情通常不需要缓存
        },
      },
      {
        path: 'cartlist',
        name: 'CartList',
        component: () => import('@/views/CartList/index.vue'),
        meta: {
          title: '购物车',
          requiresAuth: true, // 需要登录
          keepAlive: true, // 缓存购物车
        },
      },
      {
        path: 'checkout',
        name: 'CheckOut',
        component: () => import('@/views/Checkout/index.vue'),
        meta: {
          title: '订单结算',
          requiresAuth: true, // 需要登录
          keepAlive: false, // 结算页通常不需要缓存
          mustFrom: 'CartList', // 必须从购物车页访问
        },
      },
      {
        path: 'pay',
        name: 'Pay',
        component: () => import('@/views/Pay/index.vue'),
        meta: {
          title: '支付',
          requiresAuth: true, // 需要登录
          keepAlive: false, // 支付页通常不需要缓存
          mustFrom: 'CheckOut', // 必须从结算页访问
        },
      },
      {
        path: 'paycallback', // 支付回调
        name: 'PayCallBack',
        component: () => import('@/views/Pay/components/PayCallBack.vue'),
        meta: {
          title: '支付结果',
          keepAlive: false, // 回调页不需要缓存
        },
      },
      {
        path: 'member',
        name: 'MemberIndex',
        component: () => import('@/views/Member/index.vue'),
        meta: {
          title: '会员中心',
          requiresAuth: true, // 需要登录
          keepAlive: true, // 缓存会员中心
        },
        children: [
          {
            path: '',
            name: 'UserInfo',
            component: () => import('@/views/Member/components/UserInfo.vue'),
            meta: {
              title: '个人信息',
              keepAlive: true, // 缓存个人信息
            },
          },
          {
            path: 'order',
            name: 'UserOrder',
            component: () => import('@/views/Member/components/UserOrder.vue'),
            meta: {
              title: '我的订单',
              keepAlive: true, // 缓存订单页
            },
          },
        ],
      },
    ],
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login/index.vue'),
    meta: {
      title: '登录页',
      keepAlive: false, // 登录页不需要缓存
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFound/index.vue'),
    meta: {
      title: '页面不存在',
    },
  },
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(),
  routes,
  // 自定义路由切换时页面如何滚动
  scrollBehavior(to, from, savedPosition) {
    // 如果有保存的位置，则返回保存的位置
    if (savedPosition) {
      return savedPosition
    }
    // 否则滚动到顶部
    return { top: 0 }
  },
})

// 检查登录状态
const checkAuth = (): boolean => {
  const loginStore = useLoginStore()
  return loginStore.userInfomation?.token ? true : false
}

// 全局路由前置守卫
router.beforeEach(
  (to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) => {
    // 显示加载进度
    loadingManager.show()

    // 设置页面标题
    const title = to.meta.title as string
    document.title = title || '小兔鲜儿'

    // 检查是否需要登录权限
    if (to.meta.requiresAuth) {
      if (!checkAuth()) {
        ElMessage.warning('请先登录后再访问')
        // 保存目标路由，登录后跳转回来
        next({
          path: '/login',
          query: { redirect: to.fullPath },
        })
        return
      }
    }

    // 如果已登录，访问登录页则重定向到首页
    if (to.path === '/login' && checkAuth()) {
      next('/')
      return
    }

    // 检查是否需要从特定页面访问 —— 同时支持当前页刷新
    if (to.meta.mustFrom && from.name !== to.meta.mustFrom && from.name) {
      ElMessage.warning('请按照正常流程访问该页面')
      // 根据目标页面的要求，重定向到相应的来源页面
      if (to.meta.mustFrom === 'cartlist') {
        next('/cartlist')
      } else if (to.meta.mustFrom === 'checkout') {
        next('/checkout')
      } else {
        next('/') // 默认重定向到首页
      }
      return
    }
    next()
  }
)

// 全局路由后置钩子
router.afterEach(() => {
  // 隐藏加载进度
  loadingManager.hide()
})

// 路由错误处理
router.onError(error => {
  console.error('路由错误:', error)
  ElMessage.error('页面加载失败，请刷新重试')
})

export default router
