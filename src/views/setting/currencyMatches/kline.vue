<template>
    <a-modal v-model:visible="visible" fullscreen :footer="false">
        <template #title>{{$t('setting.t333')}}-{{ currentRow.currency.symbol + '|' + currentRow.cm.title }}</template>

        <div class="ma-content-block lg:flex justify-between p-4">
            <!-- CRUD 组件 -->
            <ma-crud :options="options" :columns="columns" ref="crudRef">

                <template #operationBeforeExtend="{ record }">
                    <a-link @click="prevkline(record)"><icon-list />{{$t('setting.t334')}}</a-link>
                    <a-link @click="clearkline(record)"><icon-list />{{$t('setting.t335')}}</a-link>
                </template>
            </ma-crud>
            <kline-preview ref="preview" />
        </div>
    </a-modal>
</template>

<script setup>
import { ref, reactive } from 'vue'
import currencyKline from '@/api/setting/currencyKline'
import KlinePreview from './klinePreview.vue'
import { Message } from '@arco-design/web-vue'
import {useI18n} from "vue-i18n";
const {t} = useI18n();
const crudRef = ref()
const preview = ref()

const prevkline = async (row) => {
    row.title = currentRow.value.currency.symbol + '|' + currentRow.value.cm.title
    preview.value.open(row)
}

const clearkline = async (record) => {
    let response = await currencyKline.clearkline({ id: record.id })
    if (response.success) {
        Message.success(response.message)
    }
}

const visible = ref(false)
const currentRow = ref({ currency: { symbol: '' }, cm: { title: '' } })

const open = (row) => {
    console.log(row);
    currentRow.value = row
    visible.value = true
    crudRef.value.requestData()
}

const options = reactive({
    id: 'currency_kline',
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
    api: currencyKline.getList,
    add: {
        show: true,
        api: currencyKline.save,
    },
    edit: {
        show: true,
        api: currencyKline.update,
    },
    delete: {
        show: true,
        api: currencyKline.deletes,
    },
    beforeRequest: (params) => {
        params.matches_list_id = currentRow.value.id
    },
    beforeAdd: (formData) => {
        formData.matches_list_id = currentRow.value.id
        formData.start_at = formData.time_quantum[0]
        formData.end_at = formData.time_quantum[1]
        return formData
    },
    beforeEdit: (formData) => {
        formData.start_at = formData.time_quantum[0]
        formData.end_at = formData.time_quantum[1]
        return formData
    },
    beforeOpenEdit: (record) => {
        record.time_quantum = [record.start_at, record.end_at]
        return true
    }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50, hide: false },
    { title: t('setting.t250'), dataIndex: 'start_at', addDisplay: false, editDisplay: false },
    { title: t('setting.t336'), dataIndex: "time_quantum", formType: 'range', showTime: true, commonRules: [{ required: true, message: t('setting.t339') }], hide: true },
    { title: t('setting.t337'), dataIndex: "h", formType: "input-number", min: 0, commonRules: [{ required: true, message: t('setting.t340') }] },
    { title: t('setting.t338'), dataIndex: "l", formType: "input-number", min: 0, commonRules: [{ required: true, message: t('setting.t341') }] },
    {
        title: t('setting.t342'), dataIndex: "type", formType: 'select', addDefaultValue: 1,
        dict: {
            data: [
                { label: t('setting.t333'), value: 1 },
                { label: t('setting.t343'), value: 2 },
            ],
            translation: true
        },
        placeholder:t('setting.t344')
    },
    {
        title: t('setting.t345'), dataIndex: "trend", formType: 'select', addDefaultValue: 1,
        dict: {
            data: [
                { label: t('setting.t300'), value: 1 },
                { label: t('setting.t301'), value: 2 },
            ],
            translation: true
        }
    },
])
defineExpose({ open })
</script>

<script>
export default { name: 'currencyMatches:kline' }
</script>