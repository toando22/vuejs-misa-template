<template>
  <MainLayout />
</template>

<script setup>
// Import Layout chính (đã chứa Header + Sidebar + RouterView)
import MainLayout from './layouts/MainLayout.vue';
</script>

<style scoped>
/* Import CSS dùng chung toàn dự án vào đây để áp dụng cho mọi trang */
@import './assets/css/style.css';
.main-content {
  flex: 1; /* Tự động chiếm hết chiều rộng còn lại */
  height: 100%; /* Bắt buộc cao full */
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background-color: #f4f5f8;
  width: calc(100% - 220px);
}
</style>
