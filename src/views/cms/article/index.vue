<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">

            <template #cate_id="{ record }">
                {{ record.cate?.name || '-' }}
            </template>
            <!-- 排序列 -->
            <template #sort="{ record }">
                <a-input-number :default-value="record.sort" mode="button" @change="changeSort($event, record.id)" :min="0"
                    :max="1000" />
            </template>
            <!-- 图标列 -->
            <template #cover="{ record }">
                <a-image width="100" :src="record.cover" />
            </template>
            <!-- 状态列 -->
            <template #status="{ record }">
                <a-switch :checked-value="1" unchecked-value="2" @change="changeStatus($event, record.id)"
                    :default-checked="record.status == 1" />
            </template>


        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import {useI18n} from 'vue-i18n'
import article from '@/api/cms/article'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
const{t}=useI18n();
const crudRef = ref()
const currentParentId = ref()

const changeStatus = async (status, id) => {
    const response = await article.changeStatus({ id, status })
    if (response.success) {
        Message.success(response.message)
    }
}

const changeSort = async (value, id) => {
    const response = await article.numberOperation({ id, numberName: 'sort', numberValue: value })
    if (response.success) {
        Message.success(response.message)
    }
}

const crud = reactive({
    api: article.getList,
    recycleApi: article.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: article.save, },
    edit: { show: true, api: article.update, },
    delete: {
        show: true,
        api: article.deletes,
        realApi: article.realDeletes
    },
    recovery: { show: true, api: article.recoverys, },
    formOption: { viewType: 'drawer', width: 600 },
    beforeOpenAdd: () => {
        columns[1].addDefaultValue = 0
        return true
    },
    beforeEdit: (params) => {
        delete params.cate
        return true
    }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    {
        title: t('cms.t14'), dataIndex: 'cate_id', formType: 'tree-select',
        dict: { url: 'cms/category/tree' }, addDefaultValue: 0,
        editDefaultValue: (record) => {
            return record.cate_id == 0 ? undefined : record.cate_id
        }
    },
    {
        title: t('cms.t15'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
        dict: {
            data: fixedParams.lang,
            translation: true
        },
        addDefaultValue: 'zh_CN',
    },
    { title: t('cms.t16'), dataIndex: 'title', search: true, commonRules: [{ required: true, message: t('cms.t17') }], width: 100 },
    { title: t('cms.t18'), dataIndex: 'subtitle', width: 100, hide: true },
    { title: t('cms.t19'), dataIndex: 'code' },
    { title: t('cms.t20'), dataIndex: 'cover', formType: 'upload', type: 'image', width: 120 },
    { title: t('cms.t21'), dataIndex: 'video', formType: 'upload', type: 'file', width: 120, hide: true },
    { title: t('cms.t22'), dataIndex: 'video_duration', hide: true },
    { title: t('cms.t23'), dataIndex: 'release_at', hide: true },
    { title: t('cms.t24'), dataIndex: 'brief', hide: true },
    { title: t('cms.t25'), dataIndex: 'sort', formType: 'input-number', addDefaultValue: 100, min: 0, max: 1000, width: 150 },
    { title: t('cms.t26'), dataIndex: 'comment_num', formType: 'input-number', addDefaultValue: 0, min: 0, width: 150, hide: true },
    { title: t('cms.t27'), dataIndex: 'browse_num', formType: 'input-number', addDefaultValue: 0, min: 0, width: 150 },
    { title: t('cms.t28'), dataIndex: 'like_num', formType: 'input-number', addDefaultValue: 0, min: 0, width: 150, hide: true },
    {
        title: t('cms.t29'), dataIndex: 'status', formType: 'radio', width: 120,
        dict: {
            data: [{ label: t('cms.t30'), value: '1' }, { label: t('cms.t31'), value: '2' }],
            translation: true
        },
        addDefaultValue: '1',
    },

    { title: t('cms.t32'), dataIndex: 'content', formType: 'editor', commonRules: [{ required: true, message: t('cms.t34') }], hide: true },
    { title: t('cms.t33'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180, },
])
</script>
  
<script>
export default { name: 'cms:article' }
</script>
  
<style scoped>
.icon {
    width: 1em;
}
</style>
  