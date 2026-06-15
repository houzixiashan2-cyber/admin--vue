<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <template #sort="{ record }">
                <a-input-number :default-value="record.sort" mode="button" @change="changeSort($event, record.id)" :min="0"
                    :max="1000" />
            </template>
            <template #icon="{ record }">
                <a-image width="100" :src="record.icon" />
            </template>
            <template #repeat="{ record }">
                {{ record.repeat == 1 ? $t('setting.t201') : $t('setting.t202') }}
            </template>
            <template #title="{ record }">
                {{ record.title[0]['text'] }}
            </template>
            <!-- 操作前置扩展 -->
            <template #operationBeforeExtend="{ record }">
                <a-link @click="openSetting(record)"><icon-plus /> {{$t('setting.t203')}}</a-link>
            </template>
        </ma-crud>
        <TaskReward ref="taskReward" />
    </div>
</template>
  
<script setup>
import { ref, reactive } from 'vue'
import userTask from '@/api/setting/userTask'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
import TaskReward from './taskReward.vue'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()
const taskReward = ref()

const openSetting = async (row) => {
    taskReward.value.open(row)
}

const changeSort = async (value, id) => {
    const response = await userTask.numberOperation({ id, numberName: 'sort', numberValue: value })
    if (response.success) {
        Message.success(response.message)
    }
}

const crud = reactive({
    api: userTask.getList,
    recycleApi: userTask.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: userTask.save, },
    edit: { show: true, api: userTask.update, },
    delete: {
        show: true,
        api: userTask.deletes,
        realApi: userTask.realDeletes
    },
    formOption: { viewType: 'drawer', width: 600 },
    beforeAdd: (formData) => {
        formData.icon = formData.icon[0]
        return formData
    },
    beforeOpenEdit: (record) => {
        record.icon = [record.icon]
        return record
    },
    beforeEdit: (formData) => {
        formData.icon = formData.icon[0]
        return formData
    },
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    { title: t('setting.t204'), dataIndex: 'code', commonRules: [{ required: true, message: t('setting.t205') }] },
    { title: t('setting.t206'), dataIndex: 'icon', formType: 'resource', type: 'image', width: 120, commonRules: [{ required: true, message: t('setting.t207') }] },
    {
        title: t('setting.t208'), dataIndex: 'currency_id_requirement', formType: 'select', commonRules: [{ required: true, message: t('setting.t209') }],
        dict: {
            url: 'setting/userTask/currency',
            translation: true
        }, addDefaultValue: 0
    },
    {
        title: t('setting.t210'), dataIndex: 'currency_id_amount', formType: 'select', commonRules: [{ required: true, message: t('setting.t211') }],
        dict: {
            url: 'setting/userTask/currency',
            translation: true
        }, addDefaultValue: 0
    },
    {
        title: t('setting.t212'), dataIndex: 'sort', formType: 'input-number', addDefaultValue: 100, width: 180,
        min: 0, max: 1000
    },
    { title: t('setting.t213'), dataIndex: 'path' },
    { title: t('setting.t214'), dataIndex: 'repeat', formType: 'switch', checkedValue: 1, uncheckedValue: 0 },
    {
        title: t('setting.t215'), dataIndex: 'btn_text', formType: 'children-form', type: 'group', emptyRow: 1, hide: true, formList: [
            {
                title: t('setting.t216'), dataIndex: 'lang', formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('setting.t217'), dataIndex: 'text', formType: 'textarea', autoSize: true, commonRules: [{ required: true, message: t('setting.t218') }] },
        ]
    },
    {
        title: t('setting.t219'), dataIndex: 'title', formType: 'children-form', type: 'group', emptyRow: 1, formList: [
            {
                title: t('setting.t219'), dataIndex: 'lang', formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('setting.t220'), dataIndex: 'text', formType: 'textarea', autoSize: true, commonRules: [{ required: true, message: t('setting.t221') }] },
        ]
    },
    {
        title: t('setting.t222'), dataIndex: 'desc', formType: 'children-form', type: 'group', emptyRow: 1, hide: true, formList: [
            {
                title: t('setting.t219'), dataIndex: 'lang', formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('setting.t222'), dataIndex: 'text', formType: 'textarea', autoSize: true, commonRules: [{ required: true, message: t('setting.t223') }] },
        ]
    },
    {
        title: t('setting.t224'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180,
    },
])
</script>
  
<script>
export default { name: 'setting:userTask' }
</script>
  
<style scoped>
.icon {
    width: 1em;
}
</style>
  