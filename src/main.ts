import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { vueQueryPlugin } from '@tanstack/vue-query'

const app = createApp(App)

// Use VueQueryLogin
app.use(vueQueryPlugin)

app.mount('#app')
