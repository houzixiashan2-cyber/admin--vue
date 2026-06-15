<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">

        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import {useI18n} from 'vue-i18n'
import adPosition from '@/api/cms/adPosition'
import { Message } from '@arco-design/web-vue'
const{t}=useI18n();
const crudRef = ref()
const currentParentId = ref()

const crud = reactive({
    api: adPosition.getList,
    recycleApi: adPosition.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: adPosition.save, },
    edit: { show: true, api: adPosition.update, },
    delete: {
        show: true,
        api: adPosition.deletes,
        realApi: adPosition.realDeletes
    },
    recovery: { show: true, api: adPosition.recoverys, },
    formOption: { viewType: 'drawer', width: 600 },
    beforeEdit: (params) => {
        delete params.ads
        return true
    }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50, hide: true },
    {
        title: t('cms.t35'), dataIndex: 'name', search: true, commonRules: [{ required: true, message: t('cms.t36') }], width: 100,
    },
    {
        title: t('cms.t37'), dataIndex: 'code', commonRules: [{ required: true, message: t('cms.t38') }], width: 100,
    },
    {
        title: t('cms.t39'), dataIndex: 'ad_id', formType: 'select', multiple: true, commonRules: [{ required: true, message: t('cms.t40') }],
        dict: { url: 'cms/adPosition/adc' }, hide: true
    },
    {
        title: t('cms.t41'), dataIndex: 'ads', addDisplay: false, editDisplay: false
    },
    {
        title: t('cms.t42'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180,
    },
])
</script>
  
<script>
export default { name: 'cms:adPosition' }
</script>
  
<style scoped></style>
  