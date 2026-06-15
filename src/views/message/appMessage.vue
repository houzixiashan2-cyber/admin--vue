<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <template #title="{ record }">
                {{ record.title[0]['text'] }}
            </template>
            <template #content="{ record }">
                {{ record.content[0]['text'] }}
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import appMessage from '@/api/setting/message/appMessage'
import fixedParams from '@/utils/fixedParams'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()
const currentParentId = ref()

const crud = reactive({
    api: appMessage.getList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: appMessage.save, },
    edit: { show: true, api: appMessage.update, },
    delete: {
        show: true,
        api: appMessage.deletes
    },
    formOption: { viewType: 'drawer', width: 600 }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50, hide: true },
    {
        title: t('setting.t220'), dataIndex: 'title', formType: 'children-form', type: 'group', emptyRow: 1, formList: [
            {
                title: t('setting.t216'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('setting.t245'), dataIndex: 'text', commonRules: [{ required: true, message: t('setting.t221') }] },
        ],
        required: true
    },
    {
        title: t('setting.t245'), dataIndex: 'content', formType: 'children-form', type: 'group', emptyRow: 1, formList: [
            {
                title: t('setting.t216'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('setting.t245'), dataIndex: 'text', formType: 'textarea', commonRules: [{ required: true, message: t('setting.t246') }] },
        ],
        required: true
    },
    {
        title: t('setting.t66'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180,
    },
])
</script>
  
<script>
export default { name: 'message:appMessage' }
</script>
  
<style scoped></style>
  