import './node_modules/bootstrap/dist/css/bootstrap.min.css'

import { createApp } from 'vue'
import {createPinia} from 'pinia'
import App from './App.vue'

createApp(App).mount('#app')
const pinia = createPinia()
app.use(pinia)