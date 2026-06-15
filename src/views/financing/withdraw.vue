<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <template #operationBeforeExtend="{ record }">
                <a-space>
                    <a-button
                        type="primary"
                        status="success"
                        size="mini"
                        :loading="!!auditLoadingMap[record.id]"
                        :disabled="Number(record?.status) !== 0"
                        @click="auditWithdraw(record, 1)"
                    >通过</a-button>
                    <a-button
                        type="outline"
                        status="danger"
                        size="mini"
                        :loading="!!auditLoadingMap[record.id]"
                        :disabled="Number(record?.status) !== 0"
                        @click="auditWithdraw(record, 2)"
                    >拒绝</a-button>
                </a-space>
            </template>
            <template #t="{record}">
                <text>{{record.amount - record.currency.with_charge}}</text>
            </template>
            <template #network="{ record }">
                {{ record?.currency_network || '-' }}
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import withdraw from '@/api/setting/financing/withdraw'
import financingProduct from '@/api/setting/financing/financingProduct'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()
const currentParentId = ref()
const auditLoadingMap = ref({})

const auditWithdraw = async (record, status) => {
    const id = Number(record?.id || 0)
    if (!id) return
    if (Number(record?.status) !== 0) {
        Message.warning('仅待审核记录可操作')
        return
    }
    try {
        auditLoadingMap.value[id] = true
        const response = await withdraw.update(id, { status })
        if (response?.success) {
            Message.success(response.message || '操作成功')
            crudRef.value?.requestData?.()
            return
        }
        Message.error(response?.message || '操作失败')
    } finally {
        auditLoadingMap.value[id] = false
    }
}

const changeStatus = async (status, id) => {
    const response = await withdraw.changeStatus({ id, status })
    if (response.success) {
        Message.success(response.message)
    }
}

const changeSort = async (value, id) => {
    const response = await withdraw.numberOperation({ id, numberName: 'sort', numberValue: value })
    if (response.success) {
        Message.success(response.message)
    }
}

const crud = reactive({
    api: withdraw.getList,
    recycleApi: withdraw.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    operationColumn: true,
    operationWidth: 220,
    add: { show: false },
    edit: { show: false },
    delete: {
        show: false,
    },
    formOption: { viewType: 'drawer', width: 600 },
})

const columns = reactive([

    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    { title: t('financing.t001'), dataIndex: 'user_id', addDisplay: false, editDisplay: false,search: true },
    // { title: '用户昵称', dataIndex: 'user.nickname', addDisplay: false, editDisplay: false },
    // { title: '用户手机', dataIndex: 'user.phone', addDisplay: false, editDisplay: false },
    {
        title: t('financing.t002'), dataIndex: 'currency_id', formType: 'select', addDisplay: false, editDisplay: false, search: true,
        dict: { url: 'financingProduct/currency', translation: true }
    },
    {
        title: t('financing.t003'), dataIndex: 'network', addDisplay: false, editDisplay: false, search: false,
    },
    { title: '订单号', dataIndex: 'withdraw_no', addDisplay: false, editDisplay: false, search: true, width: 180 },
    { title: '提币地址', dataIndex: 'address', addDisplay: false, editDisplay: false, search: true},
    { title: "提币数量", dataIndex: 'amount', addDisplay: false, editDisplay: false, },
    { title: "手续费", dataIndex: 'currency.with_charge', addDisplay: false, editDisplay: false, },
    { title: "应付数量", dataIndex: 't', addDisplay: false, editDisplay: false, },
    {
        title: t('financing.t007'), dataIndex: 'status', formType: 'select', addDisplay: false, editDisplay: true, search: false,
        dict: {
            data: [
                { label: t('financing.t029'), value: '0' },
                { label: t('financing.t030'), value: '1' },
                { label: t('financing.t031'), value: '2' },
            ],
            translation: true
        }
    },
    { title: t('financing.t028'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180, },

])
</script>
  
<script>
export default { name: 'financing:withdraw' }
</script>
  
<style scoped>
.icon {
    width: 1em;
}
</style>
  