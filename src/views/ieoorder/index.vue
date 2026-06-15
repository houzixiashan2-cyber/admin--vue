<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <ma-crud :options="crud" :columns="columns" ref="crudRef">
      <template #status="{ record }">
        <a-select
          v-model="record.status"
          :options="statusOptions"
          @change="changeStatus($event, record.id)"
        />
      </template>
    </ma-crud>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import ieoOrder from '@/api/setting/ieo/ieoorder'
import { Message } from '@arco-design/web-vue'

const crudRef = ref()

const statusOptions = ref([
  { label: '待发放', value: 1 },
  { label: '已取消', value: 2 },
  { label: '已发放', value: 3 },
])

const changeStatus = async (status, id) => {
  const response = await ieoOrder.changeStatus({ id, status })
  if (response.success) {
    Message.success(response.message)
    await crudRef.value.refresh()
  } else {
    Message.error(response.message || '操作失败')
  }
}

const crud = reactive({
  id: 'ieo_order',
  api: ieoOrder.getList,
  showIndex: false,
  pageLayout: 'fixed',
  operationColumn: false,
})

const columns = reactive([
  { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 60 },
  { title: '认购产品', dataIndex: 'product_name', addDisplay: false, editDisplay: false, width: 160 },
  { title: '用户', dataIndex: 'user.nickname', addDisplay: false, editDisplay: false, width: 120 },
  { title: '支付数量', dataIndex: 'pay_amount', addDisplay: false, editDisplay: false, width: 140 },
  { title: '认购数量', dataIndex: 'subscribe_amount', addDisplay: false, editDisplay: false, width: 140 },
  { title: '认购价', dataIndex: 'subscribe_price', addDisplay: false, editDisplay: false, width: 120 },
  { title: '状态', dataIndex: 'status', width: 120 },
  { title: '取消时间', dataIndex: 'cancel_at', addDisplay: false, editDisplay: false, width: 180 },
  { title: '创建时间', dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180 },
])
</script>

<script>
export default { name: 'ieo:ieoorder' }
</script>
