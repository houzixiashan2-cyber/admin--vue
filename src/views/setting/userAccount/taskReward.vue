<template>
    <a-modal v-model:visible="visible" fullscreen :footer="false">
        <template #title>{{$t('setting.t196')}}-{{ currentRow.id }}{{ currentRow.repeat == 1 ? $t('setting.t197') : '' }}</template>
        <div class="ma-content-block lg:flex justify-between p-4">
            <ma-crud :options="options" :columns="columns" ref="crudRef">
            </ma-crud>
        </div>
    </a-modal>
</template>

<script setup>
import { ref, reactive } from 'vue'
import userTaskReward from '@/api/setting/userTaskReward'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()

const visible = ref(false)
const currentRow = ref({ currency: { symbol: '' }, cm: { title: '' }, repeat: 0 })

const open = (row) => {
    currentRow.value = row
    visible.value = true
    crudRef.value.requestData()
}

const options = reactive({
    id: 'task_setting',
    rowSelection: {
        showCheckedAll: true
    },
    pk: 'id',
    operationColumn: true,
    operationWidth: 160,
    formOption: {
        viewType: 'drawer',
        width: 600
    },
    api: userTaskReward.getList,
    add: {
        show: true,
        api: userTaskReward.save,
    },
    edit: {
        show: true,
        api: userTaskReward.update,
    },
    delete: {
        show: true,
        api: userTaskReward.deletes,
    },
    beforeRequest: (params) => {
        params.task_id = currentRow.value.id
    },
    beforeAdd: (formData) => {
        formData.task_id = currentRow.value.id
        return formData
    },
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    {
        title: t('setting.t198'), dataIndex: 'requirement', formType: 'input-number', addDefaultValue: 0, width: 180,
        min: 0
    },
    {
        title: t('setting.t199'), dataIndex: 'amount', formType: 'input-number', addDefaultValue: 0, width: 180,
        min: 0, max: 100000
    },
    { title: t('setting.t200'), dataIndex: 'date', formType: 'date', editDisplay: false, },
])
defineExpose({ open })
</script>

<script>
export default { name: 'setting:taskSetting' }
</script>