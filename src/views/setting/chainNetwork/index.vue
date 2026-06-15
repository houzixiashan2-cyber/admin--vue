<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <!-- CRUD 组件 -->
    <ma-crud :options="options" :columns="columns" ref="crudRef">
      <template #status="{ record }">
        <a-switch
          :checked-value="1"
          :unchecked-value="0"
          @change="changeStatus(record.status == 1 ? 0 : 1, record.id)"
          :default-checked="record.status == 1"
        />
      </template>
      <template #is_recharge="{ record }">
        <a-switch
          :checked-value="1"
          :unchecked-value="0"
          @change="changeRecharge(record.is_recharge == 1 ? 0 : 1, record.id)"
          :default-checked="record.is_recharge == 1"
        />
      </template>
      <template #tableAfterButtons>
        <a-button @click="syncToken()">{{$t('setting.t01')}}</a-button>
      </template>
    </ma-crud>
  </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import {useI18n} from 'vue-i18n'
import settingChainNetwork from '@/api/setting/settingChainNetwork'
import { Message } from '@arco-design/web-vue'
const{t}=useI18n();
const crudRef = ref()

const changeStatus = async (status, id) => {
  const response = await settingChainNetwork.changeStatus({ id, status })
  if (response.success) {
    Message.success(t('setting.t02'))
    crudRef.value.refresh()
  }
}


const changeRecharge = async (is_recharge, id) => {
  const response = await settingChainNetwork.changeRecharge({ id, is_recharge })
  if (response.success) {
    Message.success(t('setting.t02'))
    crudRef.value.refresh()
  }
}

const syncToken = async () => {
  let res = await settingChainNetwork.syncToken()
  if (res.success) {
    Message.success(res.message)
  }
}


const options = reactive({
  id: 'setting_chain_network',
  rowSelection: {
    showCheckedAll: true
  },
  pk: 'id',
  operationColumn: true,
  operationWidth: 160,
  formOption: {
    viewType: 'tag',
    width: 600,
    tagId: '100',
    tagName: t('setting.t04'),
    titleDataIndex: 'title'
  },
  api: settingChainNetwork.getList,
  add: {
    show: true,
    api: settingChainNetwork.save
  },
  edit: {
    show: true,
    api: settingChainNetwork.update
  },
  delete: {
    show: true,
    api: settingChainNetwork.deletes
  }
})

const columns = reactive([
  {
    title: "",
    dataIndex: "id",
    formType: "input",
    addDisplay: false,
    editDisplay: false,
    hide: true,
    commonRules: {
      required: true,
      message: t('setting.t05')
    }
  },
  {
    title: t('setting.t06'),
    dataIndex: "title",
    formType: "input",
    search: true,
    commonRules: {
      required: true,
      message: t('setting.t07')
    }
  },
  {
    title: t('setting.t08'),
    dataIndex: "net_api",
    formType: "input",
    search: false
  },
  {
    title: t('setting.t09'),
    dataIndex: "symbol",
    formType: "input",
    search: true
  },
  {
    title: t('setting.t10'),
    dataIndex: "browser",
    formType: "input",
    search: false
  },
  {
    title: t('setting.t11'),
    dataIndex: "status",
    formType: "radio",
    dict: { name: 'data_status', props: { label: 'title', value: 'key' } },
    addDefaultValue: 1
  },
  {
    title: t('setting.t12'),
    dataIndex: "is_recharge",
    formType: "radio",
    addDefaultValue: 1
  },
    {
        title: t('setting.t11_1'),
        dataIndex: "is_udun",
        formType: "input",
        search: false
    },
  {
    title: t('setting.t13'),
    dataIndex: "create_time",
    formType: "date",
    search: true,
    showTime: true
  }
])
</script>
<script>
export default { name: 'setting:chainNetwork' } </script>