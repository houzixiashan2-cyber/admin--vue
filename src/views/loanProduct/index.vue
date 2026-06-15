<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <ma-crud :options="crud" :columns="columns" ref="crudRef">
      <template #min_amount="{ record }">
        {{ formatPlainNumber(record.min_amount) }}
      </template>

      <template #max_amount="{ record }">
        {{ formatPlainNumber(record.max_amount) }}
      </template>

      <template #interest_rate="{ record }">
        {{ formatPlainNumber(record.interest_rate) }}
      </template>

      <template #status="{ record }">
        <a-switch
          :checked-value="1"
          :unchecked-value="2"
          :default-checked="record.status == 1"
          @change="changeStatus($event, record.id)"
        />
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
    </ma-crud>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Message } from '@arco-design/web-vue'
import loanProduct from '@/api/setting/loan/loanProduct'

const crudRef = ref()

const formatPlainNumber = (value) => {
  if (value === undefined || value === null || value === '') {
    return '-'
  }
  const str = String(value)
  if (!str.includes('.')) {
    return str
  }
  return str.replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '')
}

const changeStatus = async (status, id) => {
  const response = await loanProduct.changeStatus({ id, status })
  if (response.success) {
    Message.success(response.message)
  }
}

const changeSort = async (value, id) => {
  const response = await loanProduct.numberOperation({ id, numberName: 'sort', numberValue: value })
  if (response.success) {
    Message.success(response.message)
  }
}

const crud = reactive({
  id: 'loan_product',
  pk: 'id',
  api: loanProduct.getList,
  recycleApi: loanProduct.getRecycleList,
  showIndex: false,
  pageLayout: 'fixed',
  rowSelection: { showCheckedAll: true },
  operationColumn: true,
  operationWidth: 200,
  add: { show: true, api: loanProduct.save },
  edit: { show: true, api: loanProduct.update },
  delete: {
    show: true,
    api: loanProduct.deletes,
    realApi: loanProduct.realDeletes
  },
  recovery: { show: true, api: loanProduct.recoverys },
  beforeOpenEdit: (record) => {
    ;['time_limit', 'min_amount', 'max_amount', 'interest_rate', 'sort'].forEach((key) => {
      if (record[key] !== undefined && record[key] !== null && record[key] !== '') {
        record[key] = Number(record[key])
      }
    })
    return true
  },
  formOption: {
    viewType: 'drawer',
    width: 600
  }
})

const columns = reactive([
  { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 70 },
  { title: '贷款周期(天)', dataIndex: 'time_limit', formType: 'input-number', min: 1, commonRules: [{ required: true, message: '请输入贷款周期' }] },
  { title: '最小金额', dataIndex: 'min_amount', formType: 'input-number', min: 0, commonRules: [{ required: true, message: '请输入最小金额' }] },
  { title: '最大金额', dataIndex: 'max_amount', formType: 'input-number', min: 0, commonRules: [{ required: true, message: '请输入最大金额' }] },
  { title: '利率(%)', dataIndex: 'interest_rate', formType: 'input-number', min: 0, max: 100, commonRules: [{ required: true, message: '请输入利率(%)' }] },
  { title: '排序', dataIndex: 'sort', formType: 'input-number', addDefaultValue: 100, min: 0, width: 120 },
  { title: '状态', dataIndex: 'status', formType: 'switch', checkedValue: 1, uncheckedValue: 2, width: 100 },
  { title: '创建时间', dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180 }
])
</script>

<script>
export default { name: 'loan:loanProduct' }
</script>
