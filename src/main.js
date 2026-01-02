import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Import CSS
import '@/assets/css/commons.css'
import '@/assets/css/icons.css'
import '@/assets/css/style.css'

// 1. Khởi tạo app vào một biến
const app = createApp(App);

// 2. Cài đặt router cho app ĐÃ khởi tạo
app.use(router);

// 3. Cuối cùng mới mount
app.mount('#app');