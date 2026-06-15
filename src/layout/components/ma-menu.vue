<template>
  <a-menu
    class="ma-menu"
    :style="{ width: appStore.menuWidth + 'px', height: props.height }"
    breakpoint="md"
    v-model:open-keys="openKeys"
    v-model:selected-keys="actives"
    :accordion="true"
    :collapsed-width="45"
    show-collapse-button
    :collapsed="appStore.menuCollapse"
    @collapse="onCollapse"
    :popup-max-height="360"
    auto-scroll-into-view
  >
    <children-menu v-model="menus" />
  </a-menu>
</template>

<script setup>
  import { ref, watch, onMounted } from 'vue'
  import { useRouter, useRoute } from 'vue-router'
  import { useI18n } from 'vue-i18n'

  import ChildrenMenu from './components/children-menu.vue'

  import { useAppStore, useUserStore } from '@/store'
  const router = useRouter()
  const route  = useRoute()
  const { t } = useI18n()

  const appStore = useAppStore()
  const userStore = useUserStore()

  const menus = ref([])
  const actives = ref([])
  const openKeys = ref([])
  const title = ref('')

  const normalizePath = (path) => {
    const p = String(path || '')
    if (!p) return ''
    if (/^https?:\/\//i.test(p)) return p
    return p.startsWith('/') ? p : `/${p}`
  }

  const pathAliases = (path) => {
    const norm = normalizePath(path)
    if (!norm) return []
    const out = new Set([norm, norm.replace(/^\//, '')])
    if (norm === '/order/financal' || norm === '/order/financial') {
      out.add('/financingProduct/buyer')
      out.add('financingProduct/buyer')
    }
    return Array.from(out)
  }

  const menuNodeKey = (node) => {
    const pathKey = normalizePath(node?.path)
    return String(node?.id ?? pathKey ?? node?.name ?? '')
  }

  const buildOpenKeysFromMenus = (targetPath, menusTree) => {
    const stack = []
    const targets = pathAliases(targetPath)
    const dfs = (nodes, parents) => {
      for (const node of nodes || []) {
        const current = [...parents, node]
        const nodeAliases = pathAliases(node.path)
        const hit = (node?.meta?.hidden !== true) && nodeAliases.some(alias => targets.includes(alias))
        if (hit) {
          stack.push(...current)
          return true
        }
        if (node.children && dfs(node.children, current)) {
          return true
        }
      }
      return false
    }
    dfs(menusTree, [])
    return stack.map(item => menuNodeKey(item)).filter(Boolean)
  }

  const syncMenuState = (currentRoute) => {
    actives.value = pathAliases(currentRoute.path)
    if (userStore.routers && userStore.routers.length > 0) {
      openKeys.value = buildOpenKeysFromMenus(currentRoute.path, userStore.routers)
    }
  }

  onMounted(() => {
    syncMenuState(route)
  })

  watch(() => route, v => {
    syncMenuState(v)
  }, { deep: true })

  const loadChildMenu = (obj) => {
    if (obj.children && obj.children.length > 0) {
      menus.value = obj.children
      title.value = t('menus.' + obj.name).indexOf('.') > 0 ? obj.meta.title : t('menus.' + obj.name)
    }
  }

  const onCollapse = (val) => {
    appStore.toggleMenu(val)
  }

  const props = defineProps({
    height: { type: String, default: '100%' }
  })

  defineExpose({ loadChildMenu, title, actives, menus, openKeys, syncMenuState })
</script>
<style scoped>
:deep(.arco-menu-vertical .arco-menu-inner) {
  padding: 0;
}
:deep(.arco-menu-collapse-button) {
  right: 8px; bottom: 8px;
}
:deep(.arco-menu-inner ::-webkit-scrollbar-thumb) {
  border: 4px solid transparent;
  background-clip: padding-box;
  border-radius: 7px;
  background-color: var(--color-text-4)
}
</style>
