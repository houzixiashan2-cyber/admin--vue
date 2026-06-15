<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <template #name="{ record }">
                {{ record.name[0]['text'] }}
            </template>
            <!-- 排序列 -->
            <template #sort="{ record }">
                <a-input-number :default-value="record.sort" mode="button" @change="changeSort($event, record.id)" :min="0"
                    :max="1000" />
            </template>
            <template #img1="{ record }">
                <a-image width="100" :src="record.img1" />
            </template>
            <template #img2="{ record }">
                <a-image width="100" :src="record.img2" />
            </template>
        </ma-crud>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import appActive from '@/api/setting/appActive'
import fixedParams from '@/utils/fixedParams'
import { Message } from '@arco-design/web-vue'
import {useI18n} from "vue-i18n";
const{t}=useI18n()
const changeSort = async (value, id) => {
    const response = await appActive.numberOperation({ id, numberName: 'sort', numberValue: value })
    if (response.success) {
        Message.success(response.message)
    }
}
const crudRef = ref()
const crud = reactive({
    api: appActive.getList,
    recycleApi: appActive.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: appActive.save, },
    edit: { show: true, api: appActive.update, },
    delete: {
        show: true,
        api: appActive.deletes,
        realApi: appActive.realDeletes
    },
    formOption: { viewType: 'drawer', width: 800 },
    beforeAdd: (formData) => {
        formData.img1 = formData.img1[0]
        formData.img2 = formData.img2[0]
        return formData
    },
    beforeOpenEdit: (record) => {
        record.img1 = [record.img1]
        record.img2 = [record.img2]
        return record
    },
    beforeEdit: (formData) => {
        formData.img1 = formData.img1[0]
        formData.img2 = formData.img2[0]
        return formData
    },
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    {
        title: t('app.t01'), dataIndex: 'title', formType: 'children-form', type: 'group', emptyRow: 1, hide: true, formList: [
            {
                title: t('app.t02'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('app.t03'), dataIndex: 'text', formType: 'textarea', autoSize: true, commonRules: [{ required: true, message: t('app.t04') }] },
        ]
    },
    {
        title: t('app.t05'), dataIndex: 'subtitle', formType: 'children-form', type: 'group', emptyRow: 1, hide: true, formList: [
            {
                title: t('app.t02'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('app.t03'), dataIndex: 'text', formType: 'textarea', autoSize: true, commonRules: [{ required: true, message: t('app.t04') }] },
        ],
    },
    {
        title: t('app.t06'), dataIndex: 'brief', formType: 'children-form', type: 'group', emptyRow: 1, hide: true, formList: [
            {
                title: t('app.t02'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('app.t03'), dataIndex: 'text', formType: 'textarea', autoSize: true, commonRules: [{ required: true, message: t('app.t04') }] },
        ],
    },
    { title: t('app.t07'), dataIndex: 'sort', formType: 'input-number', addDefaultValue: 100, min: 0, width: 150, },
    { title: t('app.t08'), dataIndex: 'path', commonRules: [{ required: true, message: t('app.t14') }] },
    { title: t('app.t09'), dataIndex: 'img1', formType: 'resource', type: 'image' },
    { title: t('app.t10'), dataIndex: 'img2', formType: 'resource', type: 'image' },
    { title: t('app.t11'), dataIndex: 'start_at', formType: 'date', commonRules: [{ required: true, message: t('app.t15') }], },
    { title: t('app.t12'), dataIndex: 'end_at', formType: 'date', commonRules: [{ required: true, message: t('app.t16') }], },
    { title: t('app.t13'), dataIndex: 'is_login', formType: 'radio',addDefaultValue:0,dict:{data:[{label:t('app.t17'),value:0},{label:t('app.t18'),value:1}]} },
    {
        title: t('app.t19'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180,
    },
])
</script>

<script>
export default { name: 'appConfig:appActive' }
</script>