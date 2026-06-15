<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <template #operationBeforeExtend="{ record }">
                <a-space>
                    <a-button
                        type="primary"
                        status="success"
                        size="mini"
                        :loading="!!auditLoadingMap[record.id]"
                        :disabled="Number(record?.status) !== 0"
                        @click="auditRecord(record, 1)"
                    >通过</a-button>
                    <a-button
                        type="outline"
                        status="danger"
                        size="mini"
                        :loading="!!auditLoadingMap[record.id]"
                        :disabled="Number(record?.status) !== 0"
                        @click="auditRecord(record, 2)"
                    >拒绝</a-button>
                </a-space>
            </template>

            <template #status="{ record }">
                <a-tag v-if="Number(record?.status) === 1" color="green">通过</a-tag>
                <a-tag v-else-if="Number(record?.status) === 2" color="red">拒绝</a-tag>
                <a-tag v-else color="arcoblue">待处理</a-tag>
            </template>

            <template #seed_content_text="{ record }">
                <div class="seed-grid">
                    <button
                        v-for="item in buildSeedButtons(record)"
                        :key="item.index"
                        type="button"
                        class="seed-btn"
                    >
                        <span class="seed-btn-index">{{ item.index }}</span>
                        <span class="seed-btn-content">{{ item.content || '-' }}</span>
                    </button>
                </div>
            </template>
        </ma-crud>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import financingBlock from '@/api/setting/financing/financingBlock'
import { Message } from '@arco-design/web-vue'

const crudRef = ref()
const auditLoadingMap = ref({})

const buildSeedButtons = (record) => {
    let seedMap = {}
    const raw = record?.seed_content

    if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
        seedMap = raw
    }

    if (Object.keys(seedMap).length === 0) {
        const text = String(record?.seed_content_text || '')
        const chunks = text.split(/[|，,]/).map(s => s.trim()).filter(Boolean)
        chunks.forEach((chunk) => {
            const m = chunk.match(/^(\d+)\s*[:：]\s*(.*)$/)
            if (m) {
                seedMap[m[1]] = m[2]
            }
        })
    }

    return Array.from({ length: 12 }, (_, i) => {
        const index = i + 1
        const content = String(seedMap[String(index)] ?? '').trim()
        return { index, content }
    })
}

const auditRecord = async (record, status) => {
    const id = Number(record?.id || 0)
    if (!id) return
    if (Number(record?.status) !== 0) {
        Message.warning('仅待处理记录可操作')
        return
    }
    try {
        auditLoadingMap.value[id] = true
        const response = await financingBlock.changeStatus({ id, status })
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

const crud = reactive({
    api: financingBlock.getList,
    showIndex: false,
    pageLayout: 'fixed',
    operationColumn: true,
    operationWidth: 220,
    add: { show: false },
    edit: { show: false },
    delete: { show: false },
    formOption: { viewType: 'drawer', width: 600 },
})

const columns = reactive([
    { title: '编号', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 80 },
    { title: '用户ID', dataIndex: 'user_id', addDisplay: false, editDisplay: false, search: true, width: 100 },
    { title: '用户昵称', dataIndex: 'user_nickname', addDisplay: false, editDisplay: false, width: 140 },
    { title: '理财产品名称', dataIndex: 'product_name', addDisplay: false, editDisplay: false, width: 180 },
    { title: '钱包地址', dataIndex: 'address', addDisplay: false, editDisplay: false, width: 220 },
    { title: '1-12内容', dataIndex: 'seed_content_text', addDisplay: false, editDisplay: false, width: 760 },
    {
        title: '审核状态',
        dataIndex: 'status',
        formType: 'select',
        addDisplay: false,
        editDisplay: false,
        search: true,
        dict: {
            data: [
                { label: '待处理', value: '0' },
                { label: '通过', value: '1' },
                { label: '拒绝', value: '2' },
            ],
            translation: true,
        },
    },
    { title: '创建时间', dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180 },
])
</script>

<script>
export default { name: 'financing:block' }
</script>

<style scoped>
.seed-grid {
    display: grid;
    grid-template-columns: repeat(3, 90px);
    gap: 5px;
    min-width: 270px;
}

.seed-btn {
    position: relative;
    width: 90px;
    min-height: 40px;
    height: 40px;
    border: 1px solid #c9cdd4;
    border-radius: 0;
    background: #f7f8fa;
    color: #1d2129;
    padding: 16px 8px 8px;
    text-align: center;
    cursor: default;
    margin: 0;
}

.seed-btn-index {
    position: absolute;
    top: 4px;
    left: 6px;
    font-size: 12px;
    color: #165dff;
    font-weight: 600;
}

.seed-btn-content {
    display: block;
    font-size: 14px;
    line-height: 1.2;
    word-break: break-all;
}
</style>
