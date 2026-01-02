<script setup>
import TheHeader from './TheHeader.vue';
import TheSidebar from './TheSideBar.vue';
</script>

<template>
  <div class="container display-flex flex-direction-column">
    <TheHeader />
    <div class="content flex display-flex">
      <TheSidebar />
      <router-view></router-view>
    </div>
  </div>
</template>
<style scoped>
    /* Main Content*/
/*Container */
.container {
  height: 100vh !important;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.content {
  /* Chiếm toàn bộ phần còn lại sau khi trừ Header */
  flex: 1;
  display: flex;
  overflow: hidden;
  height: calc(100vh - 48px); /* Trừ đi Header 48px */
}
</style>
