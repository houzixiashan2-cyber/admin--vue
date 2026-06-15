<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">

            <!-- 排序列 -->
            <template #sort="{ record }">
                <a-input-number :default-value="record.sort" mode="button" @change="changeSort($event, record.id)" :min="0"
                    :max="1000" />
            </template>
            <!-- 图标列 -->
            <template #icon="{ record }">
                <a-image width="100" :src="record.icon" />
            </template>
            <!-- 状态列 -->
            <template #status="{ record }">
                <a-switch :checked-value="1" unchecked-value="2" @change="changeStatus($event, record.id)"
                    :default-checked="record.status == 1" />
            </template>

            <!-- 操作前置扩展 -->
            <template #operationBeforeExtend="{ record }">
                <a-link @click="openAdd(record.id)"><icon-plus /> {{$t('cms.t13')}}</a-link>
            </template>

            <template #top="{ record }">
                <a-switch :checked-value="1" unchecked-value="0" @change="changeTop($event, record.id)"
                          :default-checked="parseInt(record.top) === 1" />
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import {useI18n} from 'vue-i18n'
import category from '@/api/cms/category'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
const{t}=useI18n();
const crudRef = ref()
const currentParentId = ref()

const changeStatus = async (status, id) => {
    const response = await category.changeStatus({ id, status })
    if (response.success) {
        Message.success(response.message)
    }
}

const changeTop = async (status,id)=>{
    let response = await category.changeTop({id,status});
    if(response.success){
        Message.success(response.messages);
    }
}

const openAdd = (id) => {
    columns[1].addDefaultValue = id
    crudRef.value.crudFormRef.add()
}

const changeSort = async (value, id) => {
    const response = await category.numberOperation({ id, numberName: 'sort', numberValue: value })
    if (response.success) {
        Message.success(response.message)
    }
}

const crud = reactive({
    api: category.getList,
    recycleApi: category.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: category.save, },
    edit: { show: true, api: category.update, },
    delete: {
        show: true,
        api: category.deletes,
        realApi: category.realDeletes
    },
    recovery: { show: true, api: category.recoverys, },
    formOption: { viewType: 'drawer', width: 600 },
    isExpand: true,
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
        title: t('cms.t02'), dataIndex: 'parent_id', hide: true, formType: 'tree-select',
        dict: { url: 'cms/category/tree' }, addDefaultValue: 0,
        editDefaultValue: (record) => {
            return record.parent_id == 0 ? undefined : record.parent_id
        }
    },
    {
        title: t('cms.t01'), dataIndex: 'name', search: true, commonRules: [{ required: true, message: t('cms.t03') }], width: 100,
    },
    // {
    //     title: '语言', dataIndex: 'lang', formType: 'select', width: 120,
    //     dict: {
    //         data: fixedParams.lang,
    //         translation: true
    //     },
    //     addDefaultValue: 'zh_CN',
    // },
    { title: t('cms.t04'), dataIndex: 'icon', formType: 'upload', type: 'image', width: 120 },
    {
        title: t('cms.t05'), dataIndex: 'sort', formType: 'input-number', addDefaultValue: 100, width: 180,
        min: 0, max: 1000
    },
    {
        title: t('cms.t06'), dataIndex: 'status', formType: 'radio', width: 120,
        dict: {
            data: [{ label: t('cms.t07'), value: '1' }, { label: t('cms.t08'), value: '2' }],
            translation: true
        },
        addDefaultValue: '1',
    },
    {
        title: t('cms.t09'), dataIndex: 'top', formType: 'radio', width: 120,
        dict: {
            data: [{ label: t('cms.t10'), value: 1 }, { label: t('cms.t11'), value: 0 }],
            translation: true
        },
        addDefaultValue: 0,
    },
    {
        title: t('cms.t12'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180,
    },
])
</script>
  
<script>
export default { name: 'cms:category' }
</script>
  
<style scoped>
.icon {
    width: 1em;
}
</style>
  