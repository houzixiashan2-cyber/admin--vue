import {createApp} from 'vue'
import ArcoVue from '@arco-design/web-vue'
import ArcoVueIcon from '@arco-design/web-vue/es/icon'

import globalComponents from '@/components'
import App from './App.vue'
import router from './router'
import store from './store'
import i18n from '@/i18n'
import directives from './directives'
import Vue3TouchEvents from 'vue3-touch-events';

// MineAdmin-V2 主题完整样式（包含 Arco 基础样式）
import '@arco-themes/vue-mine-admin-v2/css/arco.css'
import './style/__generated__/skin.css'
import './style/index.css'
import './style/__generated__/global.css'

import tool from '@/utils/tool'
import * as common from '@/utils/common'
import packageJson from '../package.json'

const app = createApp(App)

app.use(ArcoVue, {})
    .use(ArcoVueIcon)
    .use(router)
    .use(store)
    .use(i18n)
    .use(directives)
    .use(globalComponents)
    .use(Vue3TouchEvents)

// 注册ma-icon图标（兼容 Vite 6 写法）
const modules = import.meta.glob('./assets/ma-icons/*.vue', { eager: true })
for (const path in modules) {
    const name = path.match(/([A-Za-z0-9_-]+)/g)[2]
    const componentName = `MaIcon${name}`
    app.component(componentName, modules[path].default)
}

app.config.globalProperties.$tool = tool
app.config.globalProperties.$common = common
app.config.globalProperties.$title = import.meta.env.VITE_APP_TITLE
app.config.globalProperties.$url = import.meta.env.VITE_APP_BASE

app.mount('#app')