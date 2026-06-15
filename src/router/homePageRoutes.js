const homePageRoutes = [
  {
    name: 'dashboard',
    path: '/dashboard',
    meta: {
      title: '仪表盘',
      icon: 'icon-dashboard',
      type: 'M',
      affix: true
    },
    component: () => import('@/views/dashboard/index.vue'),
  }, {
    name: 'userCenter',
    path: '/usercenter',
    meta: {
      title: '个人信息',
      icon: 'icon-user',
      type: 'M',
    },
    component: () => import('@/views/userCenter/index.vue'),
  }, {
    name: 'message',
    path: '/message',
    meta: {
      title: '消息中心',
      icon: 'icon-message',
      type: 'M',
    },
    component: () => import('@/views/userCenter/message.vue'),
  }, {
    name: 'currencyNet',
    path: '/setting/currency/net',
    meta: {
      title: '网络节点',
      type: 'M',
      hidden: true,
    },
    component: () => import('@/views/setting/currency/net.vue'),
  }, {
    name: 'financingProductBuyerFallback',
    path: '/financingProduct/buyer',
    meta: {
      title: '理财订单',
      type: 'M',
      hidden: true,
    },
    component: () => import('@/views/financingProduct/buyer.vue'),
  }, {
    name: 'orderFinancalFallback',
    path: '/order/financal',
    meta: {
      title: '理财订单',
      type: 'M',
      hidden: true,
    },
    redirect: '/financingProduct/buyer',
  }, {
    name: 'orderFinancialFallback',
    path: '/order/financial',
    meta: {
      title: '理财订单',
      type: 'M',
      hidden: true,
    },
    redirect: '/financingProduct/buyer',
  }, {
    name: 'ieoProductFallback',
    path: '/ieoproduct/index',
    meta: {
      title: 'IEO产品管理',
      type: 'M',
      hidden: true,
    },
    component: () => import('@/views/ieoproduct/index.vue'),
  }, {
    name: 'ieoOrderFallback',
    path: '/ieoorder/index',
    meta: {
      title: 'IEO订单管理',
      type: 'M',
      hidden: true,
    },
    component: () => import('@/views/ieoorder/index.vue'),
  }, {
    name: 'loanProductFallback',
    path: '/loanProduct/index',
    meta: {
      title: '贷款产品管理',
      type: 'M',
      hidden: true,
    },
    component: () => import('@/views/loanProduct/index.vue'),
  }, {
    name: 'loanOrderFallback',
    path: '/loanOrder/index',
    meta: {
      title: '贷款订单管理',
      type: 'M',
      hidden: true,
    },
    component: () => import('@/views/loanOrder/index.vue'),
  }, {
    name: 'bankCardFallback',
    path: '/BankCard/index',
    meta: {
      title: '银行卡管理',
      type: 'M',
      hidden: true,
    },
    component: () => import('@/views/BankCard/index.vue'),
  }
]

export const homePage = {
  name: 'home',
  path: '/home',
  meta: { title: '首页', icon: 'icon-home', hidden: false, type: 'M' }
}

export default homePageRoutes