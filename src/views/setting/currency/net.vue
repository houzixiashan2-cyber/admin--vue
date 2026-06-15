<template>
    <div class="ma-content-block p-4">
        <div class="net-page-head">
            <div class="net-page-title">网络节点 - {{ currencySymbol || '-' }}</div>
            <div class="net-page-actions">
                <a-button type="primary" @click="addNetRow">新增节点</a-button>
                <a-button class="ml-2" @click="submitNetRows">提交</a-button>
            </div>
        </div>

        <div class="net-editor-list">
            <div class="net-editor-row" v-for="(row, idx) in netRows" :key="`net-row-${idx}`">
                <a-input v-model="row.network" placeholder="网络，例如 TRC20" allow-clear />
                <a-input v-model="row.recharge_address" placeholder="充值地址" allow-clear />
                <a-button status="danger" @click="removeNetRow(idx)">删除</a-button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { Message } from '@arco-design/web-vue'
import currency from '@/api/setting/currency'

const route = useRoute()
const currencyId = ref(0)
const currencySymbol = ref('')
const netRows = ref([])

const loadNetList = async () => {
    if (currencyId.value <= 0) {
        Message.error('参数错误：缺少币种ID')
        return
    }
    const res = await currency.getNetList(currencyId.value)
    const rows = Array.isArray(res?.data?.items) ? res.data.items : []
    netRows.value = rows.length > 0
        ? rows.map(item => ({
            network: item.network || '',
            recharge_address: item.recharge_address || '',
            sort: item.sort || 0,
            status: item.status || 1,
        }))
        : [{ network: '', recharge_address: '', sort: 1, status: 1 }]
}

const addNetRow = () => {
    netRows.value.push({ network: '', recharge_address: '', sort: netRows.value.length + 1, status: 1 })
}

const removeNetRow = (index) => {
    netRows.value.splice(index, 1)
    if (netRows.value.length === 0) {
        addNetRow()
    }
}

const submitNetRows = async () => {
    const list = netRows.value
        .map((item, idx) => ({
            network: String(item.network || '').trim(),
            recharge_address: String(item.recharge_address || '').trim(),
            sort: idx + 1,
            status: 1,
        }))
        .filter(item => item.network !== '' || item.recharge_address !== '')

    for (const item of list) {
        if (!item.network || !item.recharge_address) {
            Message.error('网络和充值地址均为必填')
            return
        }
    }

    const res = await currency.saveNetList({
        currency_id: currencyId.value,
        list,
    })

    if (res?.success) {
        Message.success('网络节点已保存')
        await loadNetList()
    }
}

onMounted(() => {
    currencyId.value = Number(route.query.currency_id || 0)
    currencySymbol.value = String(route.query.symbol || '')
    loadNetList()
})
</script>

<style scoped>
.net-page-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;
}

.net-page-title {
    font-size: 16px;
    font-weight: 600;
    color: #1f2937;
}

.net-editor-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.net-editor-row {
    display: grid;
    grid-template-columns: minmax(180px, 1fr) minmax(280px, 2fr) auto;
    gap: 10px;
    align-items: center;
}

@media (max-width: 900px) {
    .net-page-head {
        flex-direction: column;
        align-items: flex-start;
    }

    .net-editor-row {
        grid-template-columns: 1fr;
    }
}
</style>
