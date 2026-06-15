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
                <template #id_handheld_url="{ record }">
                    <a-image width="72" height="72" fit="contain" :src="record.id_handheld_url"/>
                </template>
                <template #address_doc_url="{ record }">
                    <a-image width="72" height="72" fit="contain" :src="record.address_doc_url"/>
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
import advancedAuth from '@/api/setting/advancedAuth'
import { Message } from '@arco-design/web-vue'

const crudRef = ref()
const auditLoadingMap = ref({})

const rejectVisible = ref(false)
const rejectSubmitting = ref(false)
const currentRejectId = ref(0)
const rejectForm = reactive({
    reject_reason: ''
})

const auditPass = async (record) => {
    const id = Number(record?.id || 0)
    if (!id) return
    if (Number(record?.status) !== 0) {
        Message.warning('仅待审核记录可操作')
        return
    }

    try {
        auditLoadingMap.value[id] = true
        const response = await advancedAuth.update(id, { status: 1 })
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
        const response = await advancedAuth.update(id, { status: 2, reject_reason: reason })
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
    id: 'advanced_auth_review',
    rowSelection: {
        showCheckedAll: true
    },
    pk: 'id',
    operationColumn: true,
    operationWidth: 240,
    formOption: {
        viewType: 'drawer',
        width: 600,
    },
    api: advancedAuth.getList,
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
    { title: '邮箱', dataIndex: 'email', addDisplay: false, editDisplay: false, search: true, minWidth: 180 },
    { title: '手持证件照', dataIndex: 'id_handheld_url', addDisplay: false, editDisplay: false, minWidth: 150 },
    { title: '地址证明', dataIndex: 'address_doc_url', addDisplay: false, editDisplay: false, minWidth: 150 },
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
    { title: '审核人ID', dataIndex: 'reviewed_by', addDisplay: false, editDisplay: false, width: 100 },
    { title: '审核时间', dataIndex: 'reviewed_at', addDisplay: false, editDisplay: false, minWidth: 170 },
    { title: '提交时间', dataIndex: 'created_at', addDisplay: false, editDisplay: false, minWidth: 170 },
])
</script>

<script>
export default { name: 'Advanced:index' }
</script>
