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
  <div class="ma-content-block p-3 lg:h-full block lg:border-0 lg:flex justify-between">
    <ul class="w-full lg:w-52 msg-menu p-2 shadow" ref="msgMenuRef">
      <li
        v-for="(item, index) in msgType"
        :key="item"
        @click="getMessageList(item.key, index)"
      >
        <Component :is="typeIcon[item.key] ? typeIcon[item.key] : 'icon-message'" /> 
        <span class="pl-3">{{ item.title }}</span></li>
    </ul>
    <div class="h-hull w-full lg:ml-3 lg:mr-2 pt-2">
      <ma-crud :options="crud" :columns="columns" ref="crudRef">

        <template #tableAfterButtons>
          <a-radio-group
            class="mt-2 lg:mt-0"
            type="button"
            default-value="all"
            @change="changeReadStatus" v-if="currentKey !== 'send_box'">
            <a-radio value="all">{{$t('user.t38')}}</a-radio>
            <a-radio value="1">{{$t('user.t39')}}</a-radio>
            <a-radio value="2">{{$t('user.t40')}}</a-radio>
          </a-radio-group>
        </template>

        <template #operationBeforeExtend="{ record }">
          <a-link
            @click="showReceiveList(record.id)"
            v-if="currentKey === 'send_box'"
          >
            <icon-user-group /> {{$t('user.t41')}}
          </a-link>

          <a-link @click="showDetail(record)">
            <icon-eye /> {{$t('user.t42')}}
          </a-link>
        </template>
      </ma-crud>
    </div>

    <a-drawer v-model:visible="detailVisible" width="1000px" :footer="false">
      <template #title>{{$t('user.t43')}}</template>
      <a-spin :loading="detailLoading" :tip="$t('user.t44')" class="block">
        <a-typography :style="{ marginTop: '-30px' }">
          <a-typography-title>
            {{ record?.title }}
          </a-typography-title>
          <a-typography-paragraph class="text-right" style="font-size: 13px; color: var(--color-text-3)">
            <a-space size="large">
              <span>{{$t('user.t45')}}：{{ record?.created_at }}</span>
            </a-space>
          </a-typography-paragraph>
          <a-typography-paragraph>
            <div v-html="record?.content" ></div>
          </a-typography-paragraph>
        </a-typography>
      </a-spin>
    </a-drawer>

    <a-modal v-model:visible="receiveListVisible" width="1000px">
      <template #title>{{$t('user.t46')}}</template>
      <ma-crud :options="receiveCrud" :columns="receiveColumns" ref="receiveCrudRef" />
    </a-modal>
  </div>

</template>
<script setup>
  import { nextTick, onMounted, ref } from 'vue'
  import {useI18n} from 'vue-i18n'
  import commonApi from '@/api/common'
  import queueMessage from '@/api/system/queueMessage'
  const{t}=useI18n()
  const typeIcon = ref({
    send_box: 'icon-send',
    receive_box: 'icon-email',
    carbon_copy_mine: 'icon-copy',
    todo: 'icon-calendar',
    announcement: 'icon-mobile',
    notice: 'icon-notification',
    private_message : 'icon-message',
  })

  const msgType = ref([])
  const msgMenuRef = ref()
  const crudRef = ref()
  const receiveCrudRef = ref()
  const currentKey = ref()
  const detailVisible = ref(false)
  const detailLoading = ref(true)
  const receiveListVisible = ref(false)
  const record = ref({})
  
  onMounted(async () => {
    const response = await commonApi.getDict('queue_msg_type')
    msgType.value = response.data
    msgType.value.unshift(...[
      { key: 'receive_box', title: t("user.t47") }, { key: 'send_box', title: t("user.t48") }
    ])
    await getMessageList('receive_box', 0)
  })

  const getMessageList = async (key, index) => {
    nextTick(() => {
      const children = msgMenuRef.value.children
      if (children && children[index].className.indexOf('active') === -1) {
        for ( let i = 0; i < children.length; i++) children[i].className = ''
        children[index].className = 'active'
        if (! ['send_box', 'receive_box'].includes(key)) {
          crud.value.requestParams.content_type = key
        } else {
          crud.value.requestParams.content_type = 'all'
        }
        currentKey.value = key
        loadData(key)
      } else {
        return
      }
    })
  }

  const loadData = (key) => {
    crud.value.api = key === 'send_box' ? queueMessage.getSendList : queueMessage.getReceiveList
    const sendBy = { title: t("user.t49"), dataIndex: 'send_user.nickname', width: 120, addDisplay: false, editDisplay: false  }
    if (key === 'send_box' && columns.value[0].title === t("user.t49")) {
      columns.value.splice(0, 1)
    } else if (key !== 'send_box' && columns.value[0].title !== t("user.t49")) {
      columns.value.unshift(sendBy)
    }
    nextTick(() => crudRef.value.requestData())
  }

  const changeReadStatus = (key) => {
    crud.value.requestParams.read_status = key
    crudRef.value.requestData()
  }

  const showDetail = async(row) => {
    detailVisible.value = true
    detailLoading.value = true
    await queueMessage.updateReadStatus({ ids: row.id })
    record.value = row
    detailLoading.value = false
  }

  const showReceiveList = (id) => {
    receiveListVisible.value = true
    receiveCrud.value.requestParams.id = id
    receiveCrudRef.value.requestData()
  }

  const receiveCrud = ref({
    api: queueMessage.getReceiveUser,
    requestParams: {},
    autoRequest: false
  })

  const receiveColumns = ref([
    { title: t("user.t21"), dataIndex: 'username' },
    { title: t("user.t22"), dataIndex: 'nickname' },
    { title: t("user.t50"), dataIndex: 'read_status' }
  ])

  const crud = ref({
    autoRequest: false,
    showIndex: false,
    requestParams: { read_status: 'all' },
    rowSelection: { showCheckedAll: true },
    add: { show: true, text: t("user.t51"), api: queueMessage.sendPrivateMessage },
    delete: { show: true, api: queueMessage.deletes },
    operationColumn: true,
    operationWidth: 240,
    formOption: { width: 800 },
    api: () => {}
  })

  const columns = ref([
    {
      title: t("user.t52"),
      dataIndex: 'title',
      search: true,
      commonRules: [{
        required: true,
        message: t("user.t53"),
      }],
      validateTrigger: 'blur',
    },
    {
      title: t("user.t54"),
      dataIndex: 'content_type',
      formType: 'select',
      width: 150,
      dict: { name: 'queue_msg_type', translation: true, props: { label: 'title', value: 'key' } },
      addDisplay: false, editDisplay: false 
    },
    {
      title: t("user.t55"),
      dataIndex: 'users',
      formType: 'user-select',
      isEcho: true,
      commonRules: [{
        required: true,
        message: t("user.t56"),
      }],
      hide: true,
    },
    {
      title: t("user.t57"),
      dataIndex: 'content',
      formType: 'editor',
      hide: true,
    },
    {
      title: t("user.t58"),
      dataIndex: 'created_at',
      width: 180,
      search: true,
      formType: 'range',
      addDisplay: false,
      editDisplay: false 
    },
  ])
</script>
<script>
export default { name: 'message' }
</script>

<style scoped lang="less">
.msg-menu{
  // border-right: 1px solid var(--color-border-2);
  & li {
    border-radius: 3px; cursor: pointer; margin-bottom: 5px;
    padding: 10px; padding-left: 20px;
  }
  & li:hover, & li.active {
    background: var(--color-fill-2);
    color: rgb(var(--primary-5));
  }
}
</style>