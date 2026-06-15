<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <ma-crud :options="crud" :columns="columns" ref="crudRef">
      <template #qimg="{ record }">
        <a-image
          v-if="record.qimg"
          :src="record.qimg"
          width="52"
          height="52"
          fit="contain"
          :preview="true"
        />
        <span v-else>-</span>
      </template>
      <template #status="{ record }">
        <a-select
          v-model="record.status"
          :options="statusOptions"
          @change="onChangeStatus($event, record)"
        />
      </template>
    </ma-crud>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Message } from '@arco-design/web-vue'
import loanOrder from '@/api/setting/loan/loanOrder'

const crudRef = ref()

const statusOptions = ref([
  { label: '待审核', value: 0 },
  { label: '已通过待还款', value: 1 },
  { label: '已拒绝', value: 2 },
  { label: '已完成', value: 3 },
  { label: '已逾期', value: 4 }
])

const onChangeStatus = async (status, record) => {
  if (![1, 2].includes(Number(status))) {
    Message.warning('仅支持将待审核订单改为通过或拒绝')
    await crudRef.value?.requestData()
    return
  }
  if (Number(record.status) !== 0 && Number(record.status) !== Number(status)) {
    Message.warning('仅待审核订单可操作')
    await crudRef.value?.requestData()
    return
  }

  const response = await loanOrder.changeStatus({ id: record.id, status })
  if (response.success) {
    Message.success(response.message)
    await crudRef.value?.requestData()
  }
}

const crud = reactive({
  id: 'loan_order',
  pk: 'id',
  api: loanOrder.getList,
  showIndex: false,
  pageLayout: 'fixed',
  operationColumn: false
})

const columns = reactive([
  { title: 'ID', dataIndex: 'id', width: 70, addDisplay: false, editDisplay: false },
  { title: '用户ID', dataIndex: 'user_id', addDisplay: false, editDisplay: false, search: true },
  { title: '用户昵称', dataIndex: 'user.nickname', addDisplay: false, editDisplay: false, width: 120 },
  { title: '产品名称', dataIndex: 'product_name', addDisplay: false, editDisplay: false, width: 140 },
  { title: '贷款金额', dataIndex: 'amount', addDisplay: false, editDisplay: false },
  { title: '利息', dataIndex: 'interest_amount', addDisplay: false, editDisplay: false },
  { title: '应还总额', dataIndex: 'repay_amount', addDisplay: false, editDisplay: false },
  { title: '周期(天)', dataIndex: 'period_days', addDisplay: false, editDisplay: false, width: 90 },
  { title: '签名', dataIndex: 'qimg', addDisplay: false, editDisplay: false, width: 120 },
  { title: '到期时间', dataIndex: 'due_at', addDisplay: false, editDisplay: false, width: 180 },
  { title: '状态', dataIndex: 'status', formType: 'select', width: 160 },
  { title: '创建时间', dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180 }
])
</script>

<script>
export default { name: 'loan:loanOrder' }
</script>
