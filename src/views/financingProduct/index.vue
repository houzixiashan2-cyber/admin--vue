<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <template #name="{ record }">
                {{ record.name[0]['text'] }}
            </template>

            <template #category_id="{ record }">
                {{ record.category_name || (Number(record.category_id) > 0 ? `ID:${record.category_id}` : '-') }}
            </template>

            <!-- 排序列 -->
            <template #sort="{ record }">
                <a-input-number :default-value="record.sort" mode="button" @change="changeSort($event, record.id)" :min="0"
                    :max="1000" />
            </template>
            <!-- 图标列 -->
            <template #cover="{ record }">
                <a-image width="100" :src="record.cover" />
            </template>
            <!-- 状态列 -->
            <template #status="{ record }">
                <a-switch :checked-value="1" unchecked-value="2" @change="changeStatus($event, record.id)"
                    :default-checked="record.status == 1" />
            </template>

            <template #settlement_type="{ record }">
                {{ Number(record?.settlement_type) === 0 ? '每日结算' : '一次性结算' }}
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import financingProduct from '@/api/setting/financing/financingProduct'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()
const currentParentId = ref()

const normalizeCategoryId = (formData) => {
    const cid = Number(formData?.category_id)
    if (!Number.isInteger(cid) || cid <= 0) {
        Message.error('请选择有效的产品分类')
        return false
    }
    formData.category_id = cid
    return formData
}

const changeStatus = async (status, id) => {
    const response = await financingProduct.changeStatus({ id, status })
    if (response.success) {
        Message.success(response.message)
    }
}

const changeSort = async (value, id) => {
    const response = await financingProduct.numberOperation({ id, numberName: 'sort', numberValue: value })
    if (response.success) {
        Message.success(response.message)
    }
}

const crud = reactive({
    id: 'financing_product',
    pk: 'id',
    api: financingProduct.getList,
    recycleApi: financingProduct.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: financingProduct.save, },
    edit: { show: true, api: financingProduct.update, },
    delete: {
        show: true,
        api: financingProduct.deletes,
        realApi: financingProduct.realDeletes
    },
    recovery: { show: true, api: financingProduct.recoverys, },
    formOption: {
        viewType: 'drawer',
        width: 600
    },
    beforeOpenAdd: () => true,
    beforeAdd: (formData) => normalizeCategoryId(formData),
    beforeEdit: (params) => {
        delete params.children
        return normalizeCategoryId(params)
    }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    {
        title: t('order.t136'), dataIndex: 'name', formType: 'children-form', type: 'group', emptyRow: 1, formList: [
            {
                title: t('setting.t246'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('setting.t245'), dataIndex: 'text', commonRules: [{ required: true, message: t('order.t137') }] },
        ],
        required: true
    },
    {
        title: '产品分类',
        dataIndex: 'category_id',
        formType: 'select',
        dict: {
            url: 'financingProduct/category',
            translation: true
        },
        commonRules: [{ required: true, message: '请选择产品分类' }],
        width: 140,
    },
    { title: t('order.t138'), dataIndex: 'eay', formType: 'input-number', addDefaultValue: 0, min: 0, required: true },
    { title: t('order.t139'), dataIndex: 'time_limit', formType: 'input-number', addDefaultValue: 0, min: 0, required: true },
    {
        title: t('order.t140'), dataIndex: 'pay_currency_id', formType: 'select', commonRules: [{ required: true, message: t('order.t141') }],
        dict: {
            url: 'financingProduct/currency',
            translation: true
        }
    },
    {
        title: t('order.t142'), dataIndex: 'buy_currency_id', formType: 'select', commonRules: [{ required: true, message: t('order.t141') }],
        dict: {
            url: 'financingProduct/currency',
            translation: true
        }
    },
    {
        title: '充值地址',
        dataIndex: 'recharge_address',
        formType: 'input',
        width: 220,
    },
    { title: t('order.t143'), dataIndex: 'total_amount', formType: 'input-number', addDefaultValue: 0, min: 0, },
    { title: t('order.t144'), dataIndex: 'min_buy', formType: 'input-number', addDefaultValue: 0, min: 0, },
    { title: t('order.t145'), dataIndex: 'limit_buy', formType: 'input-number', addDefaultValue: 0, min: 0, },
    {
        title: '项目进度(%)',
        dataIndex: 'project_progress',
        formType: 'input-number',
        addDefaultValue: 1,
        min: 1,
        max: 100,
        commonRules: [{ required: true, message: '请输入项目进度(1-100)' }],
        width: 130,
    },
    {
        title: '结算方式',
        dataIndex: 'settlement_type',
        formType: 'select',
        addDefaultValue: 1,
        dict: {
            data: [
                { label: '每日结算', value: 0 },
                { label: '一次性结算', value: 1 },
            ],
        },
        commonRules: [{ required: true, message: '请选择结算方式' }],
        width: 140,
    },
    {
        title: '违约金比例(%)',
        dataIndex: 'penalty_rate',
        formType: 'input-number',
        addDefaultValue: 0,
        min: 0,
        max: 100,
        commonRules: [{ required: true, message: '请输入违约金比例' }],
        width: 150,
    },
    { title: t('order.t146'), dataIndex: 'start_at', formType: 'date', required: true, showTime: true },
    { title: t('order.t147'), dataIndex: 'end_at', formType: 'date', required: true, showTime: true },
    { title: t('setting.t283'), dataIndex: 'sort', formType: 'input-number', addDefaultValue: 100, min: 0, width: 150, },
    { title: t('setting.t13'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180, },
    {
        title: t('order.t148'), dataIndex: 'content', formType: 'children-form', type: 'group', emptyRow: 1, hide: true, formList: [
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
])
</script>
  
<script>
export default { name: 'financing:financingProduct' }
</script>
  
<style scoped>
.icon {
    width: 1em;
}
</style>
  