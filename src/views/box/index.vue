<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <template #name="{ record }">
                {{ record.name?.[0]?.text || '' }}
            </template>
            <!-- 排序列 -->
            <template #sort="{ record }">
                <a-input-number :default-value="record.sort" mode="button" @change="changeSort($event, record.id)" :min="0"
                    :max="1000" />
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import box from '@/api/setting/box'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()
const currentParentId = ref()

const changeSort = async (value, id) => {
    const response = await box.numberOperation({ id, numberName: 'sort', numberValue: value })
    if (response.success) {
        Message.success(response.message)
    }
}

const crud = reactive({
    api: box.getList,
    recycleApi: box.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: box.save, },
    edit: { show: true, api: box.update, },
    delete: {
        show: true,
        api: box.deletes,
        realApi: box.realDeletes
    },
    recovery: { show: true, api: box.recoverys, },
    formOption: { viewType: 'drawer', width: 600 },
    beforeOpenAdd: () => {
        columns[1].addDefaultValue = 0
        return true
    },
    beforeEdit: (params) => {
        delete params.children
        return true
    }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    {
        title: t('dashbord.t50'), dataIndex: 'name', formType: 'children-form', type: 'group', emptyRow: 1, formList: [
            {
                title: t('dashbord.t51'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('dashbord.t52'), dataIndex: 'text', commonRules: [{ required: true, message: '名称必填' }] },
        ],
        required: true
    },
    { title: t('dashbord.t53'), dataIndex: 'image', formType: 'upload', type: 'image', width: 120 },
    { title: t('dashbord.t38'), dataIndex: 'ratio_min', formType: 'input-number', min: 0.1, width: 120 },
    { title: t('dashbord.t39'), dataIndex: 'ratio_max', formType: 'input-number', min: 0.1, width: 120 },
    { title: t('dashbord.t54'), dataIndex: 'price', formType: 'input-number' },
    {
        title: t('dashbord.t55'), dataIndex: 'sort', formType: 'input-number', addDefaultValue: 100, width: 180,
        min: 0, max: 1000
    },
    {
        title: t('dashbord.t17'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180,
    },
])
</script>
  
<script>
export default { name: 'box:index' }
</script>