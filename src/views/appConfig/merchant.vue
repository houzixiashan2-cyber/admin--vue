<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <template #sort="{ record }">
                <a-input-number :default-value="record.sort" mode="button" @change="changeSort($event, record.id)" :min="0"
                    :max="1000" />
            </template>
            <template #logo="{ record }">
                <a-image width="100" :src="record.logo" />
            </template>
            <template #qrcode="{ record }">
                <a-image width="100" :src="record.qrcode" />
            </template>
            <template #name="{ record }">
                {{ record.name[0].text }}
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive } from 'vue'
import merchant from '@/api/setting/merchant'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
import {useI18n} from "vue-i18n";
const{t}=useI18n()
const crudRef = ref()

const changeSort = async (value, id) => {
    const response = await merchant.numberOperation({ id, numberName: 'sort', numberValue: value })
    if (response.success) {
        Message.success(response.message)
    }
}

const crud = reactive({
    api: merchant.getList,
    recycleApi: merchant.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: merchant.save, },
    edit: { show: true, api: merchant.update, },
    delete: {
        show: true,
        api: merchant.deletes,
        realApi: merchant.realDeletes
    },
    recovery: { show: true, api: merchant.recoverys, },
    formOption: { viewType: 'drawer', width: 800 },
    beforeAdd: (formData) => {
        formData.logo = formData.logo[0]
        formData.merchant_qrcode = formData.merchant_qrcode[0]
        return formData
    },
    beforeOpenEdit: (record) => {
        record.logo = [record.logo]
        record.merchant_qrcode = [record.merchant_qrcode]
        return record
    },
    beforeEdit: (formData) => {
        formData.logo = formData.logo[0]
        formData.merchant_qrcode = formData.merchant_qrcode[0]
        return formData
    },
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', width: 50 },
    {
        title: t('app.t32'), dataIndex: 'name', formType: 'children-form', type: 'group', emptyRow: 1, formList: [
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
    { title: t('app.t33'), dataIndex: 'register_at', formType: 'date' },
    {
        title: t('app.t07'), dataIndex: 'sort', formType: 'input-number', addDefaultValue: 100, min: 0, max: 1000
    },
    { title: 'logo', dataIndex: 'logo', formType: 'resource', type: 'image' },
    { title: t('app.t34'), dataIndex: 'buy_haddle_time', hide: true, addDefaultValue: 5 },
    { title: t('app.t35'), dataIndex: 'buy_haddle_time', hide: true, sale_haddle_time: 5 },
    {
        title: t('app.t36'), dataIndex: 'type', formType: 'select', width: 100,
        dict: {
            data: [{ label: t('app.t37'), value: '1' }, { label: '支付宝', value: '2' }, { label: '银行卡', value: '3' }],
            translation: true
        },
        addDefaultValue: '1',
    },
    { title: t('app.t38'), dataIndex: 'merchant_name', width: 100 },
    { title: t('app.t39'), dataIndex: 'merchant_account', width: 100 },
    { title: t('app.t40'), dataIndex: 'bank_name', width: 100 },
    { title: t('app.t41'), dataIndex: 'merchant_bank', width: 100 },
    { title: t('app.t42'), dataIndex: 'merchant_qrcode', hide: true, formType: 'resource', type: 'image' },
])
</script>
  
<script>
export default { name: 'appConfig:merchant' }
</script>
  
<style scoped>
.icon {
    width: 1em;
}
</style>
  