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
            <template #cover="{ record }">
                <a-image width="100" :src="record.cover" />
            </template>
            <template #cover_dark="{ record }">
                <a-image width="100" :src="record.cover_dark" />
            </template>
            <!-- 状态列 -->
            <template #status="{ record }">
                <a-switch :checked-value="1" unchecked-value="2" @change="changeStatus($event, record.id)"
                    :default-checked="record.status == 1" />
            </template>

            <!-- 操作前置扩展 -->
            <template #operationBeforeExtend="{ record }">
                <a-link @click="openAdd(record.id)" v-if="record.type === 'M' && !isRecovery"><icon-plus /> {{$t('user.t13')}}</a-link>
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import {useI18n} from 'vue-i18n'
import ad from '@/api/cms/ad'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
const{t}=useI18n()
const crudRef = ref()
const currentParentId = ref()

let isRecovery = computed(() => crudRef.value ? crudRef.value.isRecovery : false)

const changeStatus = async (status, id) => {
    const response = await ad.changeStatus({ id, status })
    if (response.success) {
        Message.success(response.message)
    }
}

const openAdd = (id) => {
    columns[1].addDefaultValue = id
    crudRef.value.crudFormRef.add()
}

const changeSort = async (value, id) => {
    const response = await ad.numberOperation({ id, numberName: 'sort', numberValue: value })
    if (response.success) {
        Message.success(response.message)
    }
}

const crud = reactive({
    api: ad.getList,
    recycleApi: ad.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: ad.save, },
    edit: { show: true, api: ad.update, },
    delete: {
        show: true,
        api: ad.deletes,
        realApi: ad.realDeletes
    },
    recovery: { show: true, api: ad.recoverys, },
    formOption: { viewType: 'drawer', width: 600 }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    { title: t('cms.t43'), dataIndex: 'name', search: true, commonRules: [{ required: true, message: t('cms.t44') }], width: 100 },
    {
        title: t('cms.t45'), dataIndex: 'object_type', formType: 'radio', width: 100,
        dict: {
            data: [{ label: t('cms.t46'), value: '1' }, { label: t('cms.t47'), value: '2' }, { label: t('cms.t48'), value: '3' }, { label: t('cms.t49'), value: '4' }, { label: t('cms.t50'), value: '5' }],
            translation: true
        },
        addDefaultValue: '1',
        control: (val) => {
            if (parseInt(val) === 1 || parseInt(val) === 5) {
                return {
                    content: { display: false },
                    image: { display: false },
                    object_id: { display: false },
                    title: { display: true, title: t('cms.t51') },
                    desc: { display: true, title: t('cms.t52') },
                    url: { display: true, title: t('cms.t53') }
                }
            }
            if (parseInt(val) === 2) {
                return {
                    content: { display: false },
                    image: { display: false },
                    object_id: { display: false },
                    title: { display: true, title: t('cms.t54') },
                    desc: { display: true, title: t('cms.t55') },
                    url: { display: true, title: t('cms.t56') }
                }
            }
            if (parseInt(val) === 3) {
                return {
                    title: { display: true, title: t('cms.t57') },
                    image: { display: true, title: t('cms.t58') },
                    desc: { display: true, title: t('cms.t59') },
                    url: { title: t('cms.t60') },
                    content: { display: true, title: t('cms.t61') },
                    object_id: { display: false, title: t('cms.t62') }
                }
            }
            if (parseInt(val) === 4) {
                return {
                    content: { display: false },
                    image: { display: false },
                    object_id: { display: true, title: t('cms.t63') },
                    title: { display: false },
                    desc: { display: false },
                    url: { display: false }
                }
            }
        }
    },
    { title: t('cms.t64'), dataIndex: 'cover', formType: 'resource', type: 'image', commonRules: [{ required: true, message: t('cms.t65') }], width: 100 },
    { title: t('cms.t64a'), dataIndex: 'cover_dark', formType: 'resource', type: 'image', commonRules: [{ required: true, message: t('cms.t65') }], width: 100 },

    {
        title: t('cms.t66'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
        dict: {
            data: fixedParams.lang,
            translation: true
        },
        addDefaultValue: 'zh_CN',
    },
    { title: t('cms.t67'), dataIndex: 'sort', formType: 'input-number', addDefaultValue: 100, width: 180, min: 0, max: 1000 },
    {
        title: t('cms.t68'), dataIndex: 'object_id', commonRules: [{ required: true, message: t('cms.t69') }], hide: true, formType: 'select',
        dict: { url: 'cms/adc/article' },
    },
    { title: t('cms.t70'), dataIndex: 'title', commonRules: [{ required: true, message: t('cms.t71') }], hide: true },
    { title: t('cms.t72'), dataIndex: 'image', formType: 'resource', type: 'image', commonRules: [{ required: true, message: t('cms.t71') }], width: 120, hide: true },
    { title: t('cms.t74'), dataIndex: 'desc', commonRules: [{ required: true, message: t('cms.t71') }], hide: true },
    { title: t('cms.t76'), dataIndex: 'url', commonRules: [ { required: true, message: t('cms.t71') }], hide: true },
    {
        title: t('cms.t78'), dataIndex: 'status', formType: 'radio', width: 120,
        dict: {
            data: [{ label: t('cms.t79'), value: '1' }, { label: t('cms.t80'), value: '2' }],
            translation: true
        },
        addDefaultValue: '1',
    },
    { title: t('cms.t81'), dataIndex: 'content', formType: 'textarea', hide: true },
    { title: t('cms.t82'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180, },
])
</script>
  
<script>
export default { name: 'cms:ad' }
</script>
  
<style scoped>
.icon {
    width: 1em;
}
</style>
  