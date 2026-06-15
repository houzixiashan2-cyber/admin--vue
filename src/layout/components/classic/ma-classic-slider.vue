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
  <a-layout-sider
    class="layout-classic-sider h-full flex flex-col hidden lg:block"
    :style="`width: ${appStore.menuCollapse ? '48px' : appStore.menuWidth + 'px'};`"
  >
    <div class="flex justify-center logo">
      <a-avatar class="mt-1" :size="28"><img :src="`${$url}nextrade-icon.svg`" class="bg-white" /></a-avatar>
      <span class="ml-2 logo-title mt-2" v-if="! appStore.menuCollapse">NexTrade后台管理</span>
    </div>
    <ma-menu
      ref="MaMenuRef"
      height="calc(100% - 51px)"
      :class="`${appStore.menuCollapse ? 'ml-1.5' : ''};`"
    />
  </a-layout-sider>
</template>

<script setup>
  import { ref, onMounted, watch } from 'vue'
  import { useAppStore, useUserStore } from '@/store'
  import MaMenu from '../ma-menu.vue'


  const MaMenuRef = ref(null)
  const userStore = useUserStore()
  const appStore = useAppStore()

  const assignMenus = () => {
    if (MaMenuRef.value && userStore.routers) {
      MaMenuRef.value.menus = userStore.routers
    }
  }

  onMounted(() => {
    setTimeout(assignMenus, 50)
  })

  // 当 userStore.routers 更新时同步更新侧栏菜单，避免只显示首次加载的数据
  watch(() => userStore.routers, (val) => {
    if (val && val.length > 0) setTimeout(assignMenus, 0)
  }, { deep: true })
</script>

<style>
.logo { height: 51px; border-bottom: 1px solid var(--color-border-1); }
.logo-title {
  font-size: 16px;
  white-space: nowrap;
}
</style>
