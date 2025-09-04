import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import HomePage from './pages/HomePage.vue'
import CheckPage from './pages/CheckPage.vue'
import CheckInPage from './pages/CheckInPage.vue'
import ExamPage from './pages/ExamPage.vue'
import CheckOutPage from './pages/CheckOutPage.vue'
import SuccessPage from './pages/SuccessPage.vue'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: HomePage,
    meta: {
      title: '首页'
    }
  },
  {
    path: '/check',
    name: 'Check',
    component: CheckPage,
    meta: {
      title: '检查学生信息'
    }
  },
  {
    path: '/check-in',
    name: 'CheckIn',
    component: CheckInPage,
    meta: {
      title: '考生签到'
    }
  },
  {
    path: '/exam',
    name: 'Exam',
    component: ExamPage,
    meta: {
      title: '开始考试'
    }
  },
  {
    path: '/check-out',
    name: 'CheckOut',
    component: CheckOutPage,
    meta: {
      title: '考生签退'
    }
  },
  {
    path: '/success',
    name: 'Success',
    component: SuccessPage,
    meta: {
      title: '操作成功'
    },
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由导航前设置页面标题
router.beforeEach((to, _from, next) => {
  if (to.meta.title) {
    document.title = `${to.meta.title} - 软件部OJ机试系统`
  }
  next()
})

export default router