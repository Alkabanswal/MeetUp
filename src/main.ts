import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'

import { registerPlugins } from '@/plugins'

const app = createApp(App)

// Register Pinia FIRST
const pinia = createPinia()

app.use(pinia)

// Register Vuetify + Router
registerPlugins(app)

app.mount('#app')