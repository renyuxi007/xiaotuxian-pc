import { createApp } from 'vue'
import { createPinia } from 'pinia'
import piniaPersistedState from 'pinia-plugin-persistedstate'
import ElementPlus from 'element-plus'
import {componentPlugin} from "@/components/index.js"

import App from './App.vue'
import router from './router'
import { lazyPlugin } from "@/directives/index.js";

// 引人初始化项目文件
import './assets/styles/common.scss'

const pinia = createPinia();
pinia.use(piniaPersistedState)

const app = createApp(App)
app.use(pinia)
app.use(router)
app.use(ElementPlus)
app.use(componentPlugin)
app.use(lazyPlugin)

app.mount('#app')
