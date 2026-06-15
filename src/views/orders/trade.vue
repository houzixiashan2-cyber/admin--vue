<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef"></ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import trade from '@/api/setting/orders/trade'
import financingProduct from '@/api/setting/financing/financingProduct'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
import {useI18n} from "vue-i18n";
const{t}=useI18n()
const crudRef = ref()
const currentParentId = ref()

const changeStatus = async (status, id) => {
    const response = await trade.changeStatus({ id, status })
    if (response.success) {
        Message.success(response.message)
    }
}

const changeSort = async (value, id) => {
    const response = await trade.numberOperation({ id, numberName: 'sort', numberValue: value })
    if (response.success) {
        Message.success(response.message)
    }
}

const crud = reactive({
    api: trade.getList,
    recycleApi: trade.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: trade.save },
    edit: { show: true, api: trade.update },
    delete: {
        show: true,
        api: trade.deletes,
        realApi: trade.realDeletes
    },
    recovery: { show: true, api: trade.recoverys },
    formOption: { viewType: 'drawer', width: 600 },
})

const columns = reactive([
    { title: t('order.t123'), dataIndex: 'user', addDisplay: false, editDisplay: false, search: true, hide: true, searchPlaceholder: t('order.t124') },
    { title: t('order.t125'), dataIndex: 'date', formType: 'range', addDisplay: false, editDisplay: false, search: true, hide: true },

    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    { title: t('order.t125'), dataIndex: 'order_no', addDisplay: false, editDisplay: false },
    { title: t('order.t07'), dataIndex: 'user.nickname', addDisplay: false, editDisplay: false },
    { title: t('order.t08'), dataIndex: 'user.phone', addDisplay: false, editDisplay: false },
    {
        title: t('order.t37'), dataIndex: 'currency_id', formType: 'select', addDisplay: false, editDisplay: false, search: true,
        dict: { url: 'financingProduct/currency', translation: true }
    },
    {
        title: t('order.t10'), dataIndex: 'cm_id', formType: 'select', addDisplay: false, editDisplay: false, search: true,
        dict: { url: 'trade/cmd', translation: true }
    },
    {
        title: t('order.t15'), dataIndex: 'order_type', formType: 'select', addDisplay: false, editDisplay: false,
        dict: {
            data: [{ label: t('order.t127'), value: '1' }, { label: t('order.t128'), value: '2' }],
            translation: true
        }
    },
    {
        title: t('order.t114'), dataIndex: 'direction', formType: 'select', addDisplay: false, editDisplay: false,
        dict: {
            data: [{ label: t('order.t115'), value: '1' }, { label: '卖出', value: '2' }],
            translation: true
        }
    },
    {
        title: t('order.t11'), dataIndex: 'trade_type', formType: 'select', addDisplay: false, editDisplay: false,
        dict: {
            data: [{ label: t('order.t129'), value: '1' }, { label: t('order.t130'), value: '2' }],
            translation: true
        }
    },
    { title: t('order.t20'), dataIndex: 'amount', addDisplay: false, editDisplay: false, },
    {
        title: t('order.t27'), dataIndex: 'status', formType: 'select', addDisplay: false, editDisplay: false, search: true,
        dict: {
            data: [
                { label: t('order.t131'), value: '0' },
                { label: t('order.t132'), value: '1' },
                { label: t('order.t133'), value: '2' },
                { label: t('order.t134'), value: '3' }
            ],
            translation: true
        }
    },
    { title: t('order.t31'), dataIndex: 'charge', addDisplay: false, editDisplay: false, },
    { title: t('order.t135'), dataIndex: 'price', addDisplay: false, editDisplay: false, },
    { title: t('order.t54'), dataIndex: 't_price', addDisplay: false, editDisplay: false, },
    { title: t('order.t65'), dataIndex: 'traded_at', addDisplay: false, editDisplay: false, },
    { title: t('order.t66'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180, },

])
</script>
  
<script>
export default { name: 'orders:trade' }
</script>
  
<style scoped>
.icon {
    width: 1em;
}
</style>
  