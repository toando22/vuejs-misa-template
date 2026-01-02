<!-- <script setup>
    import TheSideBar from'@/layouts/TheSideBar.vue'
    import TheHeader from './layouts/TheHeader.vue';
</script>
<template>
    <div class="container display-flex flex-direction-column">
    <TheHeader />

    <div class="content flex display-flex">
      <TheSideBar />
    </div>
  </div>
</template>

<style scoped>
  .container {
  height: 100vh !important;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.content {
  flex: 1;
  display: flex;
  overflow: hidden;
  height: calc(100vh - 48px); 
}
</style> -->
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
