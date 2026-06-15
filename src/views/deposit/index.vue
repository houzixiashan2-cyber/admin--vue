<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <template #name="{ record }">
                {{ record.name?.[0]?.text || '' }}
            </template>
            <!-- 排序列 -->
            <template #sort="{ record }">
                <a-input-number :default-value="record.sort" mode="button" @change="changeSort($event, record.id)" :min="0"
                    :max="1000" />
            </template>
            <template #status="{ record }">
                <a-switch :checked-value="1" unchecked-value="2" @change="changeStatus($event, record.id)"
                    :default-checked="record.status == 1" />
            </template>
            <template #auto="{ record }">
                <a-switch :checked-value="1" unchecked-value="2" @change="changeStatus($event, record.id)"
                    :default-checked="record.auto == 1" />
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import deposit from '@/api/setting/deposit'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
import { dict } from "@/api/system/dict";
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()
const currentParentId = ref()

const changeSort = async (value, id) => {
    const response = await deposit.numberOperation({ id, numberName: 'sort', numberValue: value })
    if (response.success) {
        Message.success(response.message)
    }
}

const changeStatus = async (status, id) => {
    // const response = await dict.changeStatus({id, status})
    // if (response.success) {
    //     Message.success(response.message)
    // }
}

const crud = reactive({
    api: deposit.getList,
    recycleApi: deposit.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: deposit.save, },
    edit: { show: true, api: deposit.update, },
    delete: {
        show: false,
        api: deposit.deletes,
        realApi: deposit.realDeletes
    },
    recovery: { show: true, api: deposit.recoverys, },
    formOption: { viewType: 'drawer', width: 600 },
    beforeOpenAdd: () => {
        columns[1].addDefaultValue = 0
        return true
    },
    beforeEdit: (params) => {
        delete params.children
        return true
    }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    {
        title: t('financing.t032'), dataIndex: 'currency_id', search: true, width: 220,
        formType: "select",
        commonRules: {
            required: true,
            message: t('financing.t033')
        },
        multiple: false,
        dict: {
            remote: "setting/currency/remote",
            openPage: false,
            props: { label: 'symbol', value: 'id' },
            remoteOption: {
                sort: { id: 'desc' },
                select: ['id', 'symbol']
            },
            translation: true
        }
    },
    {
        title: t('financing.t040'), dataIndex: 'sort', formType: 'input-number', addDefaultValue: 100, width: 180,
        min: 0, max: 1000
    },
    { title: t('financing.t039'), dataIndex: 'day_rate', formType: 'input-number', min: 0.01, width: 120 },
    { title: t('financing.t038'), dataIndex: 'year_rate', formType: 'input-number', min: 0.1, width: 120 },
    {
        title: t('financing.t037'), dataIndex: 'limit', formType: 'input-number', addDefaultValue: 0, width: 180,
        min: 0
    },
    { title: t('financing.t036'), dataIndex: 'min', formType: 'input-number', width: 120 },
    { title: t('financing.t035'), dataIndex: 'auto', formType: 'switch', checkedValue: 1, uncheckedValue: 0 },
    { title: t('financing.t034'), dataIndex: 'status', formType: 'switch', checkedValue: 1, uncheckedValue: 0 },
    {
        title: t('financing.t028'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180,
    },
])
</script>
  
<script>
export default { name: 'deposit:index' }
</script>