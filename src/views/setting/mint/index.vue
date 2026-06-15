<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <template #name="{ record }">
                {{ record.name[0]['text'] }}
            </template>
            <template #status="{ record }">
                <a-switch :checked-value="1" unchecked-value="2" @change="changeStatus($event, record.id)"
                    :default-checked="record.status == 1" />
            </template>
            <template #auto="{ record }">
                <a-switch :checked-value="1" unchecked-value="2" @change="changeStatus($event, record.id)"
                    :default-checked="record.auto == 1" />
            </template>
            <template #logo="{ record }">
                <a-image width="100" :src="record.logo" />
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive } from 'vue'
import mint from '@/api/setting/mint'
import fixedParams from '@/utils/fixedParams'
import {useI18n} from "vue-i18n";
const{t}=useI18n();

const crudRef = ref()
const crud = reactive({
    api: mint.getList,
    recycleApi: mint.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: mint.save, },
    edit: { show: true, api: mint.update, },
    delete: {
        show: true,
        api: mint.deletes,
        realApi: mint.realDeletes
    },
    formOption: { viewType: 'drawer', width: 800 },
    beforeAdd: (formData) => {
        formData.logo = formData.logo[0]
        return formData
    },
    beforeOpenEdit: (record) => {
        record.logo = [record.logo]
        return record
    },
    beforeEdit: (formData) => {
        formData.logo = formData.logo[0]
        return formData
    },
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    {
        title: t('setting.t220'), dataIndex: 'title', formType: 'children-form', type: 'group', emptyRow: 1, hide: true, formList: [
            {
                title: t('setting.t216'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('setting.t245'), dataIndex: 'text', formType: 'textarea', autoSize: true, commonRules: [{ required: true, message: t('setting.t246') }] },
        ]
    },
    {
        title: t('setting.t247'), dataIndex: 'subtitle', formType: 'children-form', type: 'group', emptyRow: 1, hide: true, formList: [
            {
                title: t('setting.t216'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('setting.t245'), dataIndex: 'text', formType: 'textarea', autoSize: true, commonRules: [{ required: true, message: t('setting.t246') }] },
        ]
    },
    {
        title: t('setting.t248'), dataIndex: 'brief', formType: 'children-form', type: 'group', emptyRow: 1, hide: true, formList: [
            {
                title: t('setting.t216'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('setting.t245'), dataIndex: 'text', formType: 'textarea', autoSize: true, commonRules: [{ required: true, message: t('setting.t246') }] },
        ]
    },
    { title: 'code', dataIndex: 'code', commonRules: [{ required: true, message: t('setting.t249') }], editDisplay: false },
    { title: 'logo', dataIndex: 'logo', formType: 'resource', type: 'image' },
    {
        title: t('setting.t128'), dataIndex: 'currency_id', formType: 'select', commonRules: [{ required: true, message: t('setting.t205') }],
        dict: {
            url: 'financingProduct/currency',
            translation: true
        }
    },
    { title: t('setting.t250'), dataIndex: 'start_at', formType: 'date', commonRules: [{ required: true, message: t('setting.t251') }], },
    { title: t('setting.t252'), dataIndex: 'end_at', formType: 'date', commonRules: [{ required: true, message: t('setting.t253') }], },
    { title: t('setting.t254'), dataIndex: 'total_amount', formType: 'input-number', min: 0 },
    { title: t('setting.t255'), dataIndex: 'cycle', formType: 'input-number', min: 0 },
    { title: t('setting.t256'), dataIndex: 'income', formType: 'input-number', },
    { title: t('setting.t257'), dataIndex: 'level1_income', formType: 'input-number', },
    { title: t('setting.t258'), dataIndex: 'level2_income', formType: 'input-number', },
    {
        title: t('setting.t13'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180,
    },
])
</script>
  
<script>
export default { name: 'mint:index' }
</script>