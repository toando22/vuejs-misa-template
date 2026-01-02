import { createRouter, createWebHistory } from 'vue-router'
import CandidateList from '@/views/candidate/CandidateList.vue';

// 2. Định nghĩa các đường dẫn (Routes)
const routes = [
  {
    path: '/',                 // Đường dẫn gốc (Trang chủ)
    name: 'candidate-list',    // Đặt tên để dễ gọi sau này
    component: CandidateList   // Component sẽ hiển thị ở <router-view>
  },
  // Sau này muốn thêm trang khác thì thêm vào đây, ví dụ:
  // { path: '/report', component: ReportList }
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
routes: routes,
})

export default router
