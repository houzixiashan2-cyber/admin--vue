<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <template #type="{ record }">
                {{ getTypeLabel(record) }}
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import tradeTransaction from '@/api/setting/financing/tradeTransaction'
import financingProduct from '@/api/setting/financing/financingProduct'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
import {useI18n} from "vue-i18n";
const{t}=useI18n();

const crudRef = ref()
const currentParentId = ref()

const defaultTypeMap = {
    1: t('financing.t019'),
    2: t('financing.t020'),
    3: t('financing.t021'),
    4: t('financing.t022'),
    5: t('financing.t023'),
    6: t('financing.t024'),
    7: t('financing.t025'),
    8: t('financing.t026'),
    9: t('financing.t027'),
    19: '充值',
    22: '理财申购',
    26: 'c2c购买',
    27: '提现冻结',
    40: '提现成功扣除',
    41: '提现拒绝返回',
    62: '理财撤回',
    70: '看多下单',
    71: '看空下单',
    72: '盈利',
    73: '亏损',
    74: '开仓手续费',
    75: '加仓订单',
    86: '贷款放款',
}

const getCurrencySymbol = (record) => {
    const symbol = String(
        record?.currency?.symbol ||
        record?.currency_symbol ||
        record?.currency_text ||
        record?.currency_id_text ||
        ''
    ).trim()
    return symbol
}

const getTypeLabel = (record) => {
    const pairText = String(record?.transfer_pair_text || '').trim()
    if (pairText) return pairText
    const type = Number(record?.type || 0)
    if (type === 22) {
        const symbol = getCurrencySymbol(record)
        const amount = Number(record?.amount || 0)
        if (amount > 0) {
            return symbol ? `申购${symbol}(冻结中)` : '理财申购'
        }
        return '申购支出'
    }
    return defaultTypeMap[type] || String(type || '-')
}

const changeStatus = async (status, id) => {
    const response = await tradeTransaction.changeStatus({ id, status })
    if (response.success) {
        Message.success(response.message)
    }
}

const changeSort = async (value, id) => {
    const response = await tradeTransaction.numberOperation({ id, numberName: 'sort', numberValue: value })
    if (response.success) {
        Message.success(response.message)
    }
}

const crud = reactive({
    api: tradeTransaction.getList,
    recycleApi: tradeTransaction.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    operationColumn: false,
    operationWidth: 200,
    add: { show: false },
    delete: {
        show: false,
    },
    formOption: { viewType: 'drawer', width: 600 },
})

const columns = reactive([

    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    { title: t('financing.t001'), dataIndex: 'user_id', addDisplay: false, editDisplay: false,search: true },
    // { title: '用户手机', dataIndex: 'user.phone', addDisplay: false, editDisplay: false },
    {
        title: t('financing.t002'), dataIndex: 'currency_id', formType: 'select', addDisplay: false, editDisplay: false, search: false,
        dict: { url: 'financingProduct/currency', translation: true }
    },
    {
        title: t('financing.t009'), dataIndex: 'account', formType: 'select', addDisplay: false, editDisplay: false,
        dict: {
            data: [
                { label: t('financing.t010'), value: '1' },
                { label: t('financing.t011'), value: '2' },
                { label: t('financing.t012'), value: '3' },
                { label: t('financing.t013'), value: '4' },
                { label: t('financing.t014'), value: '5' },
            ],
            translation: true
        },
        search: true
    },
    { title: t('financing.t015'), dataIndex: 'amount', addDisplay: false, editDisplay: false, },
    { title: t('financing.t016'), dataIndex: 'before', addDisplay: false, editDisplay: false, },
    { title: t('financing.t017'), dataIndex: 'after', addDisplay: false, editDisplay: false, },
    {
        title: t('financing.t018'), dataIndex: 'type', formType: 'select', addDisplay: false, editDisplay: false, search: true,
        dict: {
            data: [
                { label: t('financing.t019'), value: '1' },
                { label: t('financing.t020'), value: '2' },
                { label: t('financing.t021'), value: '3' },
                { label: t('financing.t022'), value: '4' },
                { label: t('financing.t023'), value: '5' },
                { label: t('financing.t024'), value: '6' },
                { label: t('financing.t025'), value: '7' },
                { label: t('financing.t026'), value: '8' },
                { label: t('financing.t027'), value: '9' },
                { label: '充值', value: '19' },
                { label: '理财申购', value: '22' },
                { label: 'c2c购买', value: '26' },
                { label: '提现冻结', value: '27' },
                { label: '提现成功扣除', value: '40' },
                { label: '提现拒绝返回', value: '41' },
                { label: '理财撤回', value: '62' },
                { label: '看多下单', value: '70' },
                { label: '看空下单', value: '71' },
                { label: '盈利', value: '72' },
                { label: '亏损', value: '73' },
                { label: '开仓手续费', value: '74' },
                { label: '加仓订单', value: '75' },
                { label: '贷款放款', value: '86' },
            ],
            translation: true
        }
    },
    { title: t('financing.t028'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180, },

])
</script>
  
<script>
export default { name: 'financing:tradeTransaction' }
</script>
  
<style scoped>
.icon {
    width: 1em;
}
</style>
  