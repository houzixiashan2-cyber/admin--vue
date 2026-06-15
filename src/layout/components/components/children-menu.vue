<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->

<template>
  <a-layout-content class="sys-menus">
    <template v-for="(menu, index) in modelValue" :key="menuKey(menu, index)">
      <template v-if="!menu.meta.hidden">
        <a-menu-item
          v-if="! menu.children || menu.children.length === 0"
          :key="menuItemKey(menu, index)"
          @click="routerPush(menu)"
        >
          <template #icon v-if="menu.meta.icon">
            <component :is="menu.meta.icon" :class="menu.meta.icon.indexOf('ma') > 0 ? 'icon' : ''" />
          </template>
          {{ appStore.i18n && te(`menus.${menu.name}`) ? t(`menus.${menu.name}`) : menu.meta.title }}
        </a-menu-item>
        <a-sub-menu v-else :key="menuSubKey(menu, index)">
          <template #icon v-if="menu.meta.icon">
            <component :is="menu.meta.icon" :class="menu.meta.icon.indexOf('ma') > 0 ? 'icon' : ''" />
          </template>
          <template #title>
            <span>{{ appStore.i18n && te(`menus.${menu.name}`) ? t(`menus.${menu.name}`) : menu.meta.title }}</span>
          </template>
          <template v-if="menu.children">
            <children-menu v-model="menu.children" />
          </template>
        </a-sub-menu>
      </template>
    </template>
  </a-layout-content>
</template>
<script setup>
  import { useTagStore, useAppStore } from '@/store'
  import { useI18n } from 'vue-i18n'
  import { useRouter } from 'vue-router'

  defineProps({ modelValue: Array })

  const router = useRouter()
  const emits  = defineEmits(['go'])
  const appStore = useAppStore()
  const tagStore = useTagStore()
  const { t, te } = useI18n()

  const normalizePath = (path) => {
    const p = String(path || '')
    if (!p) return ''
    if (/^https?:\/\//i.test(p)) return p
    return p.startsWith('/') ? p : `/${p}`
  }

  const menuKey = (menu, index) => String(menu?.id ?? normalizePath(menu?.path) ?? menu?.name ?? `menu-${index}`)
  // 叶子菜单选中态由 ma-menu 的 selected-keys 控制，必须与 route.path 对齐，故这里 path 优先。
  const menuItemKey = (menu, index) => String(normalizePath(menu?.path) || menu?.name || menu?.id || `item-${index}`)
  // 子菜单展开态使用唯一 key，避免空 path 父菜单联动展开。
  const menuSubKey = (menu, index) => String(menu?.id ?? normalizePath(menu?.path) ?? menu?.name ?? `sub-${index}`)

  const routerPush = (menu) => {
    if (menu.meta && menu.meta.type === 'L') {
      window.open(menu.path)
    } else {
      const target = normalizePath(menu.path)
      router.push(target)
      tagStore.addTag({ name: menu.name, title: menu.meta.title, path: target })
    }
  }
</script>

<style>
.sys-menus .icon {
  width: 1em; height: 1em; 
}
.arco-menu-selected .icon {
  fill: rgb(var(--primary-6));
}
</style>