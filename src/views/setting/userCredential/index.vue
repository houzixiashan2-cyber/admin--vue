<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="options" :columns="columns" ref="crudRef">
            <template #operationBeforeExtend="{ record }">
                <a-space>
                    <a-button
                        type="primary"
                        status="success"
                        size="mini"
                        :loading="!!auditLoadingMap[record.id]"
                        :disabled="Number(record?.status) !== 0"
                        @click="auditCredential(record, 1)"
                    >通过</a-button>
                    <a-button
                        type="outline"
                        status="danger"
                        size="mini"
                        :loading="!!auditLoadingMap[record.id]"
                        :disabled="Number(record?.status) !== 0"
                        @click="auditCredential(record, 2)"
                    >拒绝</a-button>
                </a-space>
            </template>
            <template #img1="{ record }">
                <a-image width="72" height="72" fit="contain" :src="record.img1"/>
            </template>
            <template #img2="{ record }">
                <a-image width="72" height="72" fit="contain" :src="record.img2"/>
            </template>
        </ma-crud>
    </div>
</template>
<script setup>
import {ref, reactive} from 'vue'
import userCredential from '@/api/setting/userCredential'
import {useI18n} from "vue-i18n";
import { Message } from '@arco-design/web-vue'

const {t} = useI18n();
const crudRef = ref()
const auditLoadingMap = ref({})

const auditCredential = async (record, status) => {
    const id = Number(record?.id || 0)
    if (!id) return
    if (Number(record?.status) !== 0) {
        Message.warning('仅待审核记录可操作')
        return
    }
    try {
        auditLoadingMap.value[id] = true
        const response = await userCredential.update(id, { status })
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


const options = reactive({
    id: 'setting_chain_network',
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
    api: userCredential.getList,
    add: {
        show: false,
        api: userCredential.save
    },
    edit: {
        show: false,
        api: userCredential.update
    },
    delete: {
        show: false,
        api: userCredential.deletes
    }
})

const columns = reactive([
    {title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50},
    {title: '用户ID', dataIndex: 'user_id', addDisplay: false, editDisplay: false, width: 80,search: true},
    {title: t("setting.t110"), dataIndex: 'code', addDisplay: false, editDisplay: false},
    {
        title: t("setting.t111"), dataIndex: 'type', formType: 'select',
        dict: {
            data: [
                {label: t("setting.t112"), value: '1'},
                {label: t("setting.t113"), value: '2'},
                {label: t("setting.t114"), value: '3'},
                {label: t("setting.t115"), value: '4'},
            ], translation: true
        }, addDisplay: false, editDisplay: false
    },
    {title: t("setting.t116"), dataIndex: 'surname', addDisplay: false, editDisplay: false},
    {title: t("setting.t117"), dataIndex: 'name', addDisplay: false, editDisplay: false},
    {title: t("setting.t118"), dataIndex: 'no', addDisplay: false, editDisplay: false},
    {title: t("setting.t119"), dataIndex: 'img1', addDisplay: false, editDisplay: false},
    {title: t("setting.t120"), dataIndex: 'img2', addDisplay: false, editDisplay: false},
    {
        title: t("setting.t121"), dataIndex: 'status', formType: 'select', search: true,
        dict: {
            data: [
                {label: t("setting.t122"), value: '0'},
                {label: t("setting.t123"), value: '1'},
                {label: t("setting.t124"), value: '2'},
            ], translation: true
        }
    },
])
</script>
<script>
export default {name: 'setting:userCredential'} </script>