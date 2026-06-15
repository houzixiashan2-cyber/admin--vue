import { defineStore } from 'pinia'
import loginApi from '@/api/login'
import tool from '@/utils/tool'
import router from '@/router'
import webRouter from '@/router/webRouter'
import { homePage } from '@/router/homePageRoutes'
import { useAppStore } from '@/store'

const useUserStore = defineStore('user', {

  state: () => ({
    codes: undefined,
    roles: undefined,
    routers: undefined,
    user: undefined,
    menus: undefined,
    _dynamicRouteNames: [], // 记录已添加的动态路由 name，用于 setMenu 时先移除再添加，避免重复
  }),

  getters: {
    setUserInfo(state) {
      return { ...state };
    },
  },

  actions: {

    setToken(token) {
      tool.local.set(import.meta.env.VITE_APP_TOKEN_PREFIX, token)
    },

    getToken() {
      return tool.local.get(import.meta.env.VITE_APP_TOKEN_PREFIX)
    },

    clearToken() {
      tool.local.remove(import.meta.env.VITE_APP_TOKEN_PREFIX)
    },

    setInfo(data) {
      this.$patch(data)
    },

    resetUserInfo() {
      this._dynamicRouteNames = []
      this.$reset();
    },

    setMenu(data) {
      // 先移除之前添加过的动态路由，避免重复调用 getInfo 时菜单/路由重复
      const addedNames = this._dynamicRouteNames || []
      if (addedNames.length > 0) {
        addedNames.forEach(name => {
          try {
            router.removeRoute(name)
          } catch (_) {}
        })
      }
      const routers = flatAsyncRoutes(filterAsyncRouter(data))
      const names = routers.map(r => r.name).filter(Boolean)
      this._dynamicRouteNames = names
      routers.forEach(item => router.addRoute('layout', item))
    },

    requestUserInfo() {
      return new Promise((resolve, reject) => {
        loginApi.getInfo().then(response => {
          // 注意：request.js中已经返回了response.data
          // 后端返回结构: {success: true, code: 200, data: {user, roles, routers, codes}}
          // 所以response可能是: {success, code, data} 或直接是 {user, roles, routers, codes}
          
          console.log('getInfo原始响应:', response)
          console.log('响应类型:', typeof response, Array.isArray(response) ? '(数组)' : '')
          
          if (!response) {
            console.error('getInfo响应为空')
            this.clearToken()
            reject(false)
            return
          }
          
          // 处理两种情况：
          // 1. response是 {success, code, data: {...}} 格式
          // 2. response直接是 {user, roles, routers, codes} 格式
          let userData = response
          
          // 如果response有data字段，说明是包装格式
          if (response.data && typeof response.data === 'object') {
            console.log('检测到包装格式，提取data字段')
            userData = response.data
          }
          
          console.log('处理后的userData:', userData)
          console.log('是否有user字段:', userData.user ? '是' : '否')
          
          // 检查是否是有效的用户信息对象（必须包含user字段）
          if (typeof userData === 'object' && !Array.isArray(userData) && userData.user) {
            // 正常情况：包含user字段的对象
            console.log('用户信息格式正确，设置用户信息')
            this.setInfo(userData)
            homePage.children = webRouter[0].children
            this.setMenu(this.routers)
            // 菜单去重：按 path 去重，避免后端返回重复菜单导致侧栏重复
            this.routers = removeButtonMenu(deduplicateMenusByPath(this.routers))
            this.routers.unshift(homePage)
            this.setApp()
            resolve(userData)
          } else {
            // 响应格式不正确
            console.error('getInfo响应格式不正确，期望包含user字段的对象，实际收到:', userData)
            this.clearToken()
            reject(false)
          }
        }).catch(error => {
          // 捕获请求错误（如401、网络错误等）
          console.error('获取用户信息请求失败:', error)
          this.clearToken()
          reject(false)
        })
      })
    },

    login(form) {
      return loginApi.login(form).then(r => {
        if (r.success) {
          this.setToken(r.data.token)
          return true
        } else {
          return false
        }
      }).catch(e => {
        console.error(e)
        return false
      })
    },

    async logout() {
      await loginApi.logout()
      tool.local.remove('tags')
      this.clearToken()
      this.resetUserInfo()
    },

    async setApp() {
      const appStore = useAppStore()
      const setting = this.user.backend_setting
      if (setting) {
        appStore.toggleMode(setting.mode)
        appStore.toggleMenu(setting.menuCollapse)
        appStore.toggleTag(setting.tag)
        appStore.changeMenuWidth(setting.menuWidth)
        appStore.changeLayout(setting.layout)
        appStore.useSkin(setting.skin)
        appStore.changeColor(setting.color)
      }
    }
  }

})

//路由扁平化
const flatAsyncRoutes = (routes, breadcrumb=[]) => {
  let res = []
  routes.forEach(route => {
    const tmp = {...route}
    if (tmp.children) {
      let childrenBreadcrumb = [...breadcrumb]
      childrenBreadcrumb.push(route)
      let tmpRoute = { ...route }
      tmpRoute.meta.breadcrumb = childrenBreadcrumb
      delete tmpRoute.children
      res.push(tmpRoute)
      let childrenRoutes = flatAsyncRoutes(tmp.children, childrenBreadcrumb)
      childrenRoutes.map(item => {
        res.push(item)
      })
    } else {
      let tmpBreadcrumb = [...breadcrumb]
      tmpBreadcrumb.push(tmp)
      tmp.meta.breadcrumb = tmpBreadcrumb
      res.push(tmp)
    }
  })
  return res
}

const views = import.meta.glob('../../views/**/**.vue')
const empty = import.meta.glob('../../layout/empty.vue')

// 特殊路径到组件的显式映射（处理后端菜单配置不一致导致的空白页）
const specialRouteComponentMap = {
  // 高级认证管理（兼容不同大小写与前缀）
  '/Advanced/index': 'Advanced/index',
  'Advanced/index': 'Advanced/index',
  '/advanced/index': 'Advanced/index',
  'advanced/index': 'Advanced/index',

  // 币种管理
  '/currency/currency': 'setting/currency/index',
  'currency/currency': 'setting/currency/index',

  // 合约 / 现货 / 期权 管理，统一使用交易对配置页面
  '/currency/contract': 'setting/currencyMatches/index',
  'currency/contract': 'setting/currencyMatches/index',
  '/currency/trade': 'setting/currencyMatches/index',
  'currency/trade': 'setting/currencyMatches/index',
  '/currency/futures': 'setting/currencyMatches/index',
  'currency/futures': 'setting/currencyMatches/index',

  // 会员列表（后端菜单路径为 /user/index，但实际组件在 system/user/index）
  '/user/index': 'system/user/index',
  'user/index': 'system/user/index',

  // 兼容历史菜单拼写：理财管理（financal）
  '/config/financal': 'financingProduct/index',
  'config/financal': 'financingProduct/index',
  '/config/financial': 'financingProduct/index',
  'config/financial': 'financingProduct/index',

  // 兼容历史菜单拼写：理财订单（order/financal）
  '/order/financal': 'financingProduct/buyer',
  'order/financal': 'financingProduct/buyer',
  '/order/financial': 'financingProduct/buyer',
  'order/financial': 'financingProduct/buyer',
  '/financal': 'financingProduct/buyer',
  'financal': 'financingProduct/buyer',
  '/financial': 'financingProduct/buyer',
  'financial': 'financingProduct/buyer',
  '/order/financal/index': 'financingProduct/buyer',
  'order/financal/index': 'financingProduct/buyer',
  '/order/financial/index': 'financingProduct/buyer',
  'order/financial/index': 'financingProduct/buyer',
  '/financal/index': 'financingProduct/buyer',
  'financal/index': 'financingProduct/buyer',
  '/financial/index': 'financingProduct/buyer',
  'financial/index': 'financingProduct/buyer',

  // 理财产品分类（兼容 path/component 不一致）
  '/financingList': 'financingList/index',
  'financingList': 'financingList/index',
  '/financingList/index': 'financingList/index',
  'financingList/index': 'financingList/index',

  // 静态收益区块验证（兼容 path/component 不一致）
  '/financingBlock': 'financingBlock/index',
  'financingBlock': 'financingBlock/index',
  '/financingBlock/index': 'financingBlock/index',
  'financingBlock/index': 'financingBlock/index',

  // IEO 产品与订单管理
  '/ieoproduct': 'ieoproduct/index',
  'ieoproduct': 'ieoproduct/index',
  '/ieoproduct/index': 'ieoproduct/index',
  'ieoproduct/index': 'ieoproduct/index',
  '/ieoorder': 'ieoorder/index',
  'ieoorder': 'ieoorder/index',
  '/ieoorder/index': 'ieoorder/index',
  'ieoorder/index': 'ieoorder/index',

  // 问卷调查管理
  '/surveyManage/index': 'surveyManage/index',
  'surveyManage/index': 'surveyManage/index',
  '/survey/manage/index': 'surveyManage/index',
  'survey/manage/index': 'surveyManage/index',
  '/survey/index': 'surveyManage/index',
  'survey/index': 'surveyManage/index',

  // 投资者问卷
  '/investorSurvey/index': 'investorSurvey/index',
  'investorSurvey/index': 'investorSurvey/index',
  '/investor/survey/index': 'investorSurvey/index',
  'investor/survey/index': 'investorSurvey/index',

  // 问卷提交记录管理
  '/surveyForm/index': 'surveyForm/index',
  'surveyForm/index': 'surveyForm/index',
  '/survey/form/index': 'surveyForm/index',
  'survey/form/index': 'surveyForm/index',

  // 风险评估资料记录
  '/riskAssessment/index': 'riskAssessment/index',
  'riskAssessment/index': 'riskAssessment/index',
  '/risk/assessment/index': 'riskAssessment/index',
  'risk/assessment/index': 'riskAssessment/index',

  // 钱包地址审核（兼容菜单 path/component 多种写法）
  '/walletaddress/index': 'walletaddress/index',
  'walletaddress/index': 'walletaddress/index',
  '/Walletaddress/index': 'walletaddress/index',
  'Walletaddress/index': 'walletaddress/index',
  '/walletAddress/index': 'walletaddress/index',
  'walletAddress/index': 'walletaddress/index',
  '/walletaddress': 'walletaddress/index',
  'walletaddress': 'walletaddress/index',
  '/Walletaddress': 'walletaddress/index',
  'Walletaddress': 'walletaddress/index',
  '/walletAddress': 'walletaddress/index',
  'walletAddress': 'walletaddress/index',

  // 兼容历史快捷买币菜单（quickBuy）
  '/quickBuy/index': 'orders/merchantOrder',
  'quickBuy/index': 'orders/merchantOrder',
  '/quickbuy/index': 'orders/merchantOrder',
  'quickbuy/index': 'orders/merchantOrder',
  '/quickBuy': 'orders/merchantOrder',
  'quickBuy': 'orders/merchantOrder',
  '/quickbuy': 'orders/merchantOrder',
  'quickbuy': 'orders/merchantOrder',
}

// 菜单转换路由
const filterAsyncRouter = (routerMap) => {
  const accessedRouters = []
  routerMap.forEach(item => {
    if (item.meta.type !== 'B') {

      if (item.meta.type === 'I') {
        item.meta.url = item.path
        item.path = `/maIframe/${item.name}`
      }

      // 规范化组件路径：优先使用针对部分菜单的手动映射
      const componentKey =
        specialRouteComponentMap[item.path] ||
        specialRouteComponentMap[item.component] ||
        item.component

      // 后端 component 常见为 '/xxx/yyy'，这里统一去掉前导斜杠避免拼接失败
      const normalizedComponentKey = String(componentKey || '').replace(/^\/+/, '')

      // 如果后端根本没配置 component（为空、为 '/' 等），
      // 通常是按钮权限或纯目录节点，直接使用空布局，不打印警告。
      if (!normalizedComponentKey || normalizedComponentKey === '1') {
        const route = {
          path: item.path,
          name: item.name,
          hidden: item.hidden == 1,
          meta: item.meta,
          children: item.children ? filterAsyncRouter(item.children) : null,
          component: empty['../../layout/empty.vue']
        }
        accessedRouters.push(route)
        return
      }

      const viewKey = `../../views/${normalizedComponentKey}.vue`
      const viewComponent = views[viewKey]

      const children = item.children ? filterAsyncRouter(item.children) : null

      // 如果既没有视图组件、又没有子菜单，则认为是「无内容菜单」，直接丢弃，不在侧栏/路由中显示
      if (!viewComponent && (!children || children.length === 0)) {
        console.warn('[动态菜单] 丢弃无内容菜单：', {
          menuName: item.name,
          menuPath: item.path,
          component: item.component,
          resolvedKey: normalizedComponentKey,
        })
        return
      }

      // 只有在后端给了 component，但是前端找不到对应视图、且仍然保留（因为有子菜单）时才打印警告
      if (!viewComponent) {
        console.warn('[动态菜单] 视图未找到，使用空布局兜底：', {
          menuName: item.name,
          menuPath: item.path,
          component: item.component,
          resolvedKey: normalizedComponentKey,
        })
      }

      const route = {
        path: item.path,
        name: item.name,
        hidden: item.hidden == 1,
        meta: item.meta,
        children,
        // 如果找不到对应视图，退回到空布局，避免出现「缺少 component/children」的报错
        component: viewComponent || empty['../../layout/empty.vue']
      }
      accessedRouters.push(route)
    }
  })
  return accessedRouters
}

// 菜单按 path 去重（递归子菜单），避免后端返回重复项导致侧栏重复
const deduplicateMenusByPath = (routers, seen = new Set(), parentKey = '') => {
  if (!Array.isArray(routers)) return routers
  const out = []
  for (const item of routers) {
    const key = `${parentKey}|${item.path || ''}|${item.name || ''}`
    if (seen.has(key)) continue
    seen.add(key)
    const copy = { ...item }
    if (copy.children && copy.children.length > 0) {
      copy.children = deduplicateMenusByPath(copy.children, seen, key)
    }
    out.push(copy)
  }
  return out
}

// 去除按钮菜单
const removeButtonMenu = (routers) => {
  let handlerAfterRouters = []
  routers.forEach(item => {
    if (item.meta.type !== 'B' && ! item.meta.hidden) {
      let route = item
      if (item.children && item.children.length > 0) {
        route.children = removeButtonMenu(item.children)
      }
      handlerAfterRouters.push(route)
    }
  })
  return handlerAfterRouters
}
export default useUserStore