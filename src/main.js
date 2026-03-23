import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/styles/common.css'
import App from './App.vue'
import router from './router'
import '@/styles/fonts.css';  // 确保路径正确

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
