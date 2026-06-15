<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <ma-crud :options="crud" :columns="columns" ref="crudRef">
      <template #operationBeforeExtend="{ record }" v-if="!isRecovery">
        <a-link @click="releaseByProduct(record)">发放</a-link>
      </template>

      <template #subscribe_currency_id="{ record }">
        {{ record.subscribe_currency_symbol || '-' }}
      </template>

      <template #pay_currency_id="{ record }">
        {{ record.pay_currency_symbol || '-' }}
      </template>

      <template #remaining_amount="{ record }">
        {{ record.remaining_amount }}
      </template>

      <template #sort="{ record }">
        <a-input-number
          :default-value="record.sort"
          mode="button"
          :min="0"
          :max="1000"
          @change="changeSort($event, record.id)"
        />
      </template>

      <template #status="{ record }">
        <a-switch
          :checked-value="1"
          :unchecked-value="2"
          @change="changeStatus($event, record.id)"
          :default-checked="record.status == 1"
        />
      </template>
    </ma-crud>
  </div>
</template>

<script setup>
import { computed, ref, reactive } from 'vue'
import ieoProduct from '@/api/setting/ieo/ieoproduct'
import { Message, Modal } from '@arco-design/web-vue'

const crudRef = ref()

const changeStatus = async (status, id) => {
  const response = await ieoProduct.changeStatus({ id, status })
  if (response.success) {
    Message.success(response.message)
  }
}

const changeSort = async (value, id) => {
  const response = await ieoProduct.numberOperation({ id, numberName: 'sort', numberValue: value })
  if (response.success) {
    Message.success(response.message)
  }
}

const releaseByProduct = (record) => {
  const id = Number(record?.id || 0)
  if (!id) {
    Message.error('产品参数错误')
    return
  }

  Modal.info({
    simple: false,
    hideCancel: false,
    title: '确认发放',
    content: '将把该产品已认购用户的认购币种从冻结状态发放到可用资金，确认继续吗？',
    onOk: async () => {
      const response = await ieoProduct.release({ id })
      if (response?.success) {
        const count = Number(response?.data?.released_count || 0)
        Message.success(`发放完成，共处理 ${count} 笔订单`)
        await crudRef.value?.refresh?.()
        return
      }
      Message.error(response?.message || '发放失败')
    },
  })
}

const isRecovery = computed(() => (crudRef.value ? crudRef.value.isRecovery : false))

const crud = reactive({
  id: 'ieo_product',
  pk: 'id',
  api: ieoProduct.getList,
  recycleApi: ieoProduct.getRecycleList,
  showIndex: false,
  pageLayout: 'fixed',
  rowSelection: { showCheckedAll: true },
  operationColumn: true,
  operationWidth: 260,
  add: { show: true, api: ieoProduct.save },
  edit: { show: true, api: ieoProduct.update },
  delete: {
    show: true,
    api: ieoProduct.deletes,
    realApi: ieoProduct.realDeletes,
  },
  recovery: { show: true, api: ieoProduct.recoverys },
  formOption: {
    viewType: 'drawer',
    width: 620,
  },
})

const columns = reactive([
  { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 60 },
  {
    title: '认购币种',
    dataIndex: 'subscribe_currency_id',
    formType: 'select',
    dict: { url: 'financingProduct/currency', translation: true },
    commonRules: [{ required: true, message: '请选择认购币种' }],
    width: 120,
  },
  {
    title: '认购价',
    dataIndex: 'subscribe_price',
    formType: 'input-number',
    min: 0,
    precision: 8,
    commonRules: [{ required: true, message: '请输入认购价' }],
    width: 120,
  },
  {
    title: '支付币种',
    dataIndex: 'pay_currency_id',
    formType: 'select',
    dict: { url: 'financingProduct/currency', translation: true },
    commonRules: [{ required: true, message: '请选择支付币种' }],
    width: 120,
  },
  {
    title: '发售数量',
    dataIndex: 'sale_amount',
    formType: 'input-number',
    min: 0,
    commonRules: [{ required: true, message: '请输入发售数量' }],
    width: 130,
  },
  {
    title: '每人认购额度(0不限)',
    dataIndex: 'user_limit_amount',
    formType: 'input-number',
    min: 0,
    addDefaultValue: 0,
    width: 170,
  },
  {
    title: '虚拟认购数',
    dataIndex: 'virtual_subscribe_amount',
    formType: 'input-number',
    min: 0,
    addDefaultValue: 0,
    commonRules: [{ required: true, message: '请输入虚拟认购数' }],
    width: 140,
  },
  {
    title: '剩余认购数',
    dataIndex: 'remaining_amount',
    addDisplay: false,
    editDisplay: false,
    width: 140,
  },
  {
    title: '开始时间',
    dataIndex: 'start_at',
    formType: 'date',
    showTime: true,
    commonRules: [{ required: true, message: '请选择开始时间' }],
    width: 180,
  },
  {
    title: '结束时间',
    dataIndex: 'end_at',
    formType: 'date',
    showTime: true,
    commonRules: [{ required: true, message: '请选择结束时间' }],
    width: 180,
  },
  { title: '状态', dataIndex: 'status', width: 100 },
  { title: '排序', dataIndex: 'sort', formType: 'input-number', addDefaultValue: 100, min: 0, width: 100 },
  { title: '创建时间', dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180 },
])
</script>

<script>
export default { name: 'ieo:ieoproduct' }
</script>
