<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <ma-crud :options="crud" :columns="columns" ref="crudRef">
      <template #status="{ record }">
        <a-switch
          :checked-value="1"
          unchecked-value="2"
          :default-checked="record.status == 1"
          @change="changeStatus($event, record.id)"
        />
      </template>

      <template #sort="{ record }">
        <a-input-number
          :default-value="record.sort"
          mode="button"
          :min="0"
          :max="9999"
          @change="changeSort($event, record.id)"
        />
      </template>
    </ma-crud>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Message } from '@arco-design/web-vue'
import financingList from '@/api/setting/financing/financingList'

const crudRef = ref()

const changeStatus = async (status, id) => {
  const response = await financingList.changeStatus({ id, status })
  if (response.success) {
    Message.success(response.message)
  }
}

const changeSort = async (value, id) => {
  const response = await financingList.numberOperation({ id, numberName: 'sort', numberValue: value })
  if (response.success) {
    Message.success(response.message)
  }
}

const crud = reactive({
  api: financingList.getList,
  recycleApi: financingList.getRecycleList,
  showIndex: false,
  pageLayout: 'fixed',
  operationColumn: false,
  operationWidth: 200,
  add: { show: false },
  edit: { show: false },
  delete: { show: false },
  recovery: { show: false },
  formOption: { viewType: 'drawer', width: 600 },
})

const columns = reactive([
  { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 80 },
  {
    title: '分类名称',
    dataIndex: 'name',
    search: true,
    commonRules: [{ required: true, message: '请输入分类名称' }],
  },
  {
    title: '状态',
    dataIndex: 'status',
    formType: 'radio',
    data: [
      { label: '正常', value: 1 },
      { label: '停用', value: 2 },
    ],
    addDefaultValue: 1,
  },
  { title: '排序', dataIndex: 'sort', formType: 'input-number', addDefaultValue: 100, min: 0, width: 140 },
  { title: '创建时间', dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180 },
])
</script>

<script>
export default { name: 'financing:financingList' }
</script>
