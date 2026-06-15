<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <!-- 操作前置扩展 -->
            <template #operationBeforeExtend="{ record }">
                <a-link @click="openDetail(record)"><icon-list />
                    {{$t('order.t01')}}</a-link>
                <a-link @click="router.push({ path: '/orders/contractOperation', query: { cid: record.id } })"><icon-list />
                    {{$t('order.t02')}}</a-link>
            </template>
        </ma-crud>
        <detail ref="setting"></detail>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import contract from '@/api/setting/orders/contract'
import financingProduct from '@/api/setting/financing/financingProduct'
import { Message } from '@arco-design/web-vue'
import { useRouter } from 'vue-router'
import Detail from './kline.vue'
import {useI18n} from "vue-i18n";
const{t}=useI18n()
const router = useRouter()

const formatMatchTitle = (title) => {
    if (!title) return ''
    if (typeof title === 'string') return title
    if (Array.isArray(title)) {
        const map = {}
        title.forEach((item) => {
            if (item?.lang) map[item.lang] = item.text
        })
        return map['zh_CN'] || map['zh-Hant'] || map['en'] || Object.values(map)[0] || ''
    }
    return ''
}

const setting = ref()
const openDetail = async (row) => {
    console.log('openDetail called, setting:', setting.value)
    if (!setting.value || typeof setting.value.open !== 'function') {
        console.error('detail component ref missing or open() not available', setting.value)
        return
    }
    setting.value.open(row)
}

const crudRef = ref()

const crud = reactive({
    api: contract.getList,
    recycleApi: contract.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 300,
    add: { show: false, api: contract.save},
    edit: { show: false, api: contract.update},
    delete: {
        show: true,
        api: contract.deletes,
        realApi: contract.realDeletes
    },
    recovery: { show: true, api: contract.recoverys},
    formOption: { viewType: 'drawer', width: 600 },
})

const columns = reactive([
    { title: t('order.t03'), dataIndex: 'user', addDisplay: false, editDisplay: false, search: true, hide: true, searchPlaceholder: t('order.t05') },
    { title: t('order.t04'), dataIndex: 'date', formType: 'range', addDisplay: false, editDisplay: false, search: true, hide: true },

    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    { title: t('order.t06'), dataIndex: 'order_id', addDisplay: false, editDisplay: false },
    { title: t('order.t07'), dataIndex: 'user.nickname', addDisplay: false, editDisplay: false },
    { title: t('order.t08'), dataIndex: 'user.phone', addDisplay: false, editDisplay: false },
    {
        title: t('order.t09'), dataIndex: 'currency_id', formType: 'select', addDisplay: false, editDisplay: false, search: true,
        dict: { url: 'financingProduct/currency', translation: true }
    },
    {
        title: t('order.t10'), dataIndex: 'cm_id', formType: 'select', addDisplay: false, editDisplay: false, search: true,
        dict: { url: 'contract/cmd', translation: true },
        customRender: ({ record }) => formatMatchTitle(record?.cm?.title) || record?.cm_id || '--'
    },
    {
        title: t('order.t11'), dataIndex: 'direction', formType: 'select', addDisplay: false, editDisplay: false,
        dict: {
            data: [{ label: t('order.t12'), value: '1' }, { label: t('order.t13'), value: '2' }],
            translation: true
        }
    },
    { title: t('order.t14'), dataIndex: 'muilt', formType: 'select', addDisplay: false, editDisplay: false },
    {
        title: t('order.t15'), dataIndex: 'order_type', formType: 'select', addDisplay: false, editDisplay: false,
        dict: {
            data: [{ label: t('order.t16'), value: '1' }, { label: t('order.t17'), value: '2' }, { label: t('order.t18'), value: '3' }],
            translation: true
        }
    },
    { title: t('order.t19'), dataIndex: 'uamount', addDisplay: false, editDisplay: false, },
    { title: t('order.t20'), dataIndex: 'amount', addDisplay: false, editDisplay: false, },
    {
        title: t('order.t21'), dataIndex: 'margin_type', formType: 'select', addDisplay: false, editDisplay: false,
        dict: {
            data: [{ label: t('order.t22'), value: '1' }, { label: '逐仓', value: '2' }],
            translation: true
        }
    },
    { title: t('order.t23'), dataIndex: 'margin', addDisplay: false, editDisplay: false, },
    { title: t('order.t24'), dataIndex: 'price', addDisplay: false, editDisplay: false, },
    { title: t('order.t25'), dataIndex: 'close', addDisplay: false, editDisplay: false, },
    { title: t('order.t26'), dataIndex: 'profit', addDisplay: false, editDisplay: false, },
    {
        title: t('order.t27'), dataIndex: 'status', formType: 'select', addDisplay: false, editDisplay: false, search: true,
        dict: {
            data: [
                { label: t('order.t28'), value: '0' },
                { label: t('order.t29'), value: '1' },
                { label: t('order.t30'), value: '2' }
            ],
            translation: true
        }
    },
    { title: t('order.t31'), dataIndex: 'charge', addDisplay: false, editDisplay: false, },
    { title: t('order.t32'), dataIndex: 'fund_charge', addDisplay: false, editDisplay: false, },
    { title: t('order.t33'), dataIndex: 'closed_at', addDisplay: false, editDisplay: false, },
    { title: t('order.t34'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180, },

])
</script>
  
<script>
export default { name: 'orders:contract' }
</script>
  
<style scoped>
.icon {
    width: 1em;
}
</style>
  