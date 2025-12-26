import { createRouter, createWebHistory } from 'vue-router';
import Login from '../views/Login.vue';
import ForestList from '../views/ForestList.vue';

const routes = [
  { path: '/login', component: Login },
  { 
    path: '/forests', 
    component: ForestList, 
    meta: { requiresAuth: true } // Đánh dấu trang cần đăng nhập
  },
  { path: '/', redirect: '/login' }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// Logic check login trước khi chuyển trang
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token');
  
  if (to.meta.requiresAuth && !token) {
    next('/login'); // Nếu chưa login mà vào trang dữ liệu thì đá về Login
  } else {
    next();
  }
});

export default router;