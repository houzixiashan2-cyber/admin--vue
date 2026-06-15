<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <template #name="{ record }">
                {{ record.name[0]['text'] }}
            </template>
            <!-- 排序列 -->
            <template #sort="{ record }">
                <a-input-number :default-value="record.sort" mode="button" @change="changeSort($event, record.id)" :min="0"
                    :max="1000" />
            </template>
            <template #status="{ record }">
                <a-switch :checked-value="1" unchecked-value="2" @change="changeStatus($event, record.id)"
                    :default-checked="record.status == 1" />
            </template>
            <template #auto="{ record }">
                <a-switch :checked-value="1" unchecked-value="2" @change="changeStatus($event, record.id)"
                    :default-checked="record.auto == 1" />
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive } from 'vue'
import mintLevel from '@/api/setting/mintLevel'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()
const crud = reactive({
    api: mintLevel.getList,
    recycleApi: mintLevel.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 200,
    add: { show: true, api: mintLevel.save, },
    edit: { show: true, api: mintLevel.update, },
    delete: {
        show: true,
        api: mintLevel.deletes,
        realApi: mintLevel.realDeletes
    },
    formOption: { viewType: 'drawer', width: 600 }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    { title: t('setting.t259'), dataIndex: 'level', formType: 'input-number', min: 0 },
    { title: t('setting.t260'), dataIndex: 'referrals_num', formType: 'input-number', min: 0 },
    { title: t('setting.t261'), dataIndex: 'income', formType: 'input-number', min: 0 },
])
</script>
  
<script>
export default { name: 'mint:level' }
</script>