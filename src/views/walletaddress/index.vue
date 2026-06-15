<template>
    <div>
        <div class="ma-content-block lg:flex justify-between p-4">
            <ma-crud :options="options" :columns="columns" ref="crudRef">
                <template #operationBeforeExtend="{ record }">
                    <a-space>
                        <a-button
                            type="primary"
                            status="success"
                            size="mini"
                            :loading="!!auditLoadingMap[record.id]"
                            :disabled="Number(record?.status) !== 0"
                            @click="auditPass(record)"
                        >通过</a-button>
                        <a-button
                            type="outline"
                            status="danger"
                            size="mini"
                            :loading="!!auditLoadingMap[record.id]"
                            :disabled="Number(record?.status) !== 0"
                            @click="openRejectModal(record)"
                        >拒绝</a-button>
                    </a-space>
                </template>

                <template #status="{ record }">
                    <a-tag v-if="Number(record?.status) === 1" color="green">通过</a-tag>
                    <a-tag v-else-if="Number(record?.status) === 2" color="red">拒绝</a-tag>
                    <a-tag v-else color="arcoblue">待审核</a-tag>
                </template>

                <template #mnemonic_words_text="{ record }">
                    <div class="seed-grid">
                        <button
                            v-for="item in buildWords(record)"
                            :key="item.index"
                            type="button"
                            class="seed-btn"
                            @click="copyWord(item.content, item.index)"
                        >
                            <span class="seed-btn-index">{{ item.index }}</span>
                            <span class="seed-btn-content">{{ item.content || '-' }}</span>
                        </button>
                    </div>
                </template>
            </ma-crud>
        </div>

        <a-modal
            v-model:visible="rejectVisible"
            title="审核拒绝"
            :ok-loading="rejectSubmitting"
            @before-ok="submitReject"
            @cancel="handleRejectCancel"
        >
            <a-form :model="rejectForm" layout="vertical">
                <a-form-item field="reject_reason" label="拒绝原因" required>
                    <a-textarea
                        v-model="rejectForm.reject_reason"
                        placeholder="请输入拒绝原因"
                        :max-length="200"
                        allow-clear
                        show-word-limit
                    />
                </a-form-item>
            </a-form>
        </a-modal>
    </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import walletaddress from '@/api/setting/walletaddress'
import { Message } from '@arco-design/web-vue'

const crudRef = ref()
const auditLoadingMap = ref({})

const rejectVisible = ref(false)
const rejectSubmitting = ref(false)
const currentRejectId = ref(0)
const rejectForm = reactive({
    reject_reason: ''
})

const buildWords = (record) => {
    const words = Array.isArray(record?.mnemonic_words) ? record.mnemonic_words : []
    return Array.from({ length: 12 }, (_, i) => ({
        index: i + 1,
        content: String(words[i] || '').trim(),
    }))
}

const copyWord = async (content, index) => {
    const text = String(content || '').trim()
    if (!text || text === '-') {
        Message.warning(`第${index}个助记词为空，无法复制`)
        return
    }

    try {
        if (navigator?.clipboard?.writeText) {
            await navigator.clipboard.writeText(text)
        } else {
            const input = document.createElement('textarea')
            input.value = text
            input.setAttribute('readonly', 'readonly')
            input.style.position = 'fixed'
            input.style.left = '-9999px'
            document.body.appendChild(input)
            input.select()
            document.execCommand('copy')
            document.body.removeChild(input)
        }
        Message.success(`第${index}个助记词已复制`)
    } catch (e) {
        Message.error('复制失败，请手动复制')
    }
}

const auditPass = async (record) => {
    const id = Number(record?.id || 0)
    if (!id) return
    if (Number(record?.status) !== 0) {
        Message.warning('仅待审核记录可操作')
        return
    }

    try {
        auditLoadingMap.value[id] = true
        const response = await walletaddress.changeStatus({ id, status: 1 })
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

const openRejectModal = (record) => {
    const id = Number(record?.id || 0)
    if (!id) return
    if (Number(record?.status) !== 0) {
        Message.warning('仅待审核记录可操作')
        return
    }

    currentRejectId.value = id
    rejectForm.reject_reason = ''
    rejectVisible.value = true
}

const submitReject = async () => {
    const id = currentRejectId.value
    if (!id) {
        Message.error('记录不存在')
        return false
    }

    const reason = String(rejectForm.reject_reason || '').trim()
    if (!reason) {
        Message.warning('请输入拒绝原因')
        return false
    }

    try {
        rejectSubmitting.value = true
        auditLoadingMap.value[id] = true
        const response = await walletaddress.changeStatus({ id, status: 2, reject_reason: reason })
        if (response?.success) {
            Message.success(response.message || '操作成功')
            rejectVisible.value = false
            crudRef.value?.requestData?.()
            return true
        }
        Message.error(response?.message || '操作失败')
        return false
    } finally {
        rejectSubmitting.value = false
        auditLoadingMap.value[id] = false
    }
}

const handleRejectCancel = () => {
    rejectVisible.value = false
    currentRejectId.value = 0
    rejectForm.reject_reason = ''
}

const options = reactive({
    id: 'walletaddress_review',
    rowSelection: {
        showCheckedAll: true
    },
    pk: 'id',
    operationColumn: true,
    operationWidth: 280,
    formOption: {
        viewType: 'drawer',
        width: 600,
    },
    api: walletaddress.getList,
    add: {
        show: false,
    },
    edit: {
        show: false,
    },
    delete: {
        show: false,
    }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 70 },
    { title: '用户ID', dataIndex: 'user_id', addDisplay: false, editDisplay: false, width: 90, search: true },
    { title: '钱包类型', dataIndex: 'wallet_type', addDisplay: false, editDisplay: false, minWidth: 120, search: true },
    { title: '钱包地址', dataIndex: 'address', addDisplay: false, editDisplay: false, minWidth: 220, search: true },
    { title: '备注', dataIndex: 'memo', addDisplay: false, editDisplay: false, minWidth: 160 },
    { title: '助记词(1-12)', dataIndex: 'mnemonic_words_text', addDisplay: false, editDisplay: false, width: 320 },
    {
        title: '审核状态',
        dataIndex: 'status',
        formType: 'select',
        search: true,
        dict: {
            data: [
                { label: '待审核', value: '0' },
                { label: '已通过', value: '1' },
                { label: '已拒绝', value: '2' },
            ]
        }
    },
    { title: '拒绝原因', dataIndex: 'reject_reason', addDisplay: false, editDisplay: false, minWidth: 200 },
    { title: '提交时间', dataIndex: 'created_at', addDisplay: false, editDisplay: false, minWidth: 170 },
])
</script>

<script>
export default { name: 'walletaddress:index' }
</script>

<style scoped>
.seed-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 4px;
    width: 280px;
}

.seed-btn {
    position: relative;
    width: 100%;
    min-height: 34px;
    height: auto;
    border: 1px solid #c9cdd4;
    border-radius: 0;
    background: #f7f8fa;
    color: #1d2129;
    padding: 12px 4px 4px;
    text-align: center;
    cursor: pointer;
    margin: 0;
}

.seed-btn-index {
    position: absolute;
    top: 3px;
    left: 4px;
    font-size: 11px;
    color: #165dff;
    font-weight: 600;
}

.seed-btn-content {
    display: block;
    font-size: 11px;
    line-height: 1.2;
    white-space: normal;
    word-break: break-word;
    overflow-wrap: anywhere;
}
</style>
