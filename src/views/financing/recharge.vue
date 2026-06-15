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
                        @click="auditRecharge(record, 1)"
                    >通过</a-button>
                    <a-button
                        type="outline"
                        status="danger"
                        size="mini"
                        :loading="!!auditLoadingMap[record.id]"
                        :disabled="Number(record?.status) !== 0"
                        @click="auditRecharge(record, -1)"
                    >拒绝</a-button>
                </a-space>
            </template>
            <template #chain_network="{ record }">
                {{ record?.currency_network || '-' }}
            </template>
            <template #voucher_img="{ record }">
                <a-image v-if="record?.voucher_img" width="80" :src="record.voucher_img" />
                <span v-else>-</span>
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import recharge from '@/api/setting/financing/recharge'
import financingProduct from '@/api/setting/financing/financingProduct'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
import {useI18n} from "vue-i18n";
const{t}=useI18n();

const crudRef = ref()
const currentParentId = ref()
const auditLoadingMap = ref({})

const auditRecharge = async (record, status) => {
    const id = Number(record?.id || 0)
    if (!id) return
    if (Number(record?.status) !== 0) {
        Message.warning('仅待审核记录可操作')
        return
    }
    try {
        auditLoadingMap.value[id] = true
        const response = await recharge.update(id, { status })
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
    const response = await recharge.changeStatus({ id, status })
    if (response.success) {
        Message.success(response.message)
    }
}

const changeSort = async (value, id) => {
    const response = await recharge.numberOperation({ id, numberName: 'sort', numberValue: value })
    if (response.success) {
        Message.success(response.message)
    }
}

const crud = reactive({
    api: recharge.getList,
    recycleApi: recharge.getRecycleList,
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
    { title: t('financing.t001'), dataIndex: 'user.id', addDisplay: false, editDisplay: false,search: true },
    // { title: '用户手机', dataIndex: 'user.phone', addDisplay: false, editDisplay: false },
    {
        title: t('financing.t002'), dataIndex: 'currency_id', formType: 'select', addDisplay: false, editDisplay: false, search: false,
        dict: { url: 'financingProduct/currency', translation: true }
    },
    {
        title: '网络', dataIndex: 'chain_network', addDisplay: false, editDisplay: false, search: false,
    },
    { title: '订单号', dataIndex: 'recharge_no', addDisplay: false, editDisplay: false, search: true, width: 180 },
    { title: t('financing.t005'), dataIndex: 'to', addDisplay: false, editDisplay: false,search: true },
    { title: t('financing.t006'), dataIndex: 'amount', addDisplay: false, editDisplay: false, },
    { title: '充值截图', dataIndex: 'voucher_img', addDisplay: false, editDisplay: false, width: 110 },
    { title: t('financing.t008'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180, },

])
</script>
  
<script>
export default { name: 'financing:recharge' }
</script>
  
<style scoped>
.icon {
    width: 1em;
}
</style>
  