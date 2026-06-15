<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef"></ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import contractOperation from '@/api/setting/orders/contractOperation'
import financingProduct from '@/api/setting/financing/financingProduct'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
import { useRoute } from 'vue-router'
import {useI18n} from "vue-i18n";
const{t}=useI18n()
const route = useRoute()
const crudRef = ref()
const currentParentId = ref()

const crud = reactive({
    api: contractOperation.getList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: false,
    add: { show: false, },
    delete: {
        show: false,
    },
    formOption: { viewType: 'drawer', width: 600 },
    beforeRequest: params => {
        params.cid = route.query.cid
    }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    { title: t('order.t35'), dataIndex: 'user.nickname', addDisplay: false, editDisplay: false },
    { title: t('order.t36'), dataIndex: 'user.phone', addDisplay: false, editDisplay: false },
    {
        title: t('order.t37'), dataIndex: 'currency_id', formType: 'select', addDisplay: false, editDisplay: false,
        dict: { url: 'financingProduct/currency', translation: true }
    },
    {
        title: t('order.t38'), dataIndex: 'type', formType: 'select', addDisplay: false, editDisplay: false,
        dict: {
            data: [
                { label: t('order.t39'), value: '1' },
                { label: t('order.t40'), value: '2' },
                { label: t('order.t41'), value: '3' },
                { label: t('order.t42'), value: '4' },
                { label: t('order.t43'), value: '5' },
                { label: t('order.t44'), value: '6' },
            ],
            translation: true
        }
    },
    {
        title: t('order.t45'), dataIndex: 'otype', formType: 'select', addDisplay: false, editDisplay: false,
        dict: {
            data: [{ label: t('order.t46'), value: '1' }, { label: t('order.t47'), value: '2' }],
            translation: true
        }
    },
    {
        title: t('order.t48'), dataIndex: 'ttype', formType: 'select', addDisplay: false, editDisplay: false,
        dict: {
            data: [{ label: t('order.t49'), value: '1' }, { label: t('order.t50'), value: '2' }, { label: t('order.t51'), value: '3' }],
            translation: true
        }
    },
    { title: t('order.t52'), dataIndex: 'price', addDisplay: false, editDisplay: false, },
    { title: t('order.t53'), dataIndex: 'wprice', addDisplay: false, editDisplay: false, },
    { title: t('order.t54'), dataIndex: 't_price', addDisplay: false, editDisplay: false, },
    { title: t('order.t55'), dataIndex: 'uamount', addDisplay: false, editDisplay: false, },
    { title: t('order.t56'), dataIndex: 'amount', addDisplay: false, editDisplay: false, },
    { title: t('order.t57'), dataIndex: 'profit', addDisplay: false, editDisplay: false, },
    {
        title: t('order.t58'), dataIndex: 'status', formType: 'select', addDisplay: false, editDisplay: false,
        dict: {
            data: [
                { label: t('order.t59'), value: '1' },
                { label: t('order.t60'), value: '2' },
                { label: t('order.t61'), value: '3' }
            ],
            translation: true
        }
    },
    { title: t('order.t62'), dataIndex: 'charge', addDisplay: false, editDisplay: false, },
    { title: t('order.t63'), dataIndex: 'price_up', addDisplay: false, editDisplay: false, },
    { title: t('order.t64'), dataIndex: 'price_down', addDisplay: false, editDisplay: false, },
    { title: t('order.t65'), dataIndex: 'closed_at', addDisplay: false, editDisplay: false, },
    { title: t('order.t66'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180, },

])
</script>
  
<script>
export default { name: 'orders:contractOperation' }
</script>
