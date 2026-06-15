<template>
    <a-modal v-model:visible="visible" fullscreen :footer="false">
        <template #title>{{ currentRow.title }}开单档位</template>
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
        </ma-crud>
    </a-modal>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { Message } from '@arco-design/web-vue'
import matchesApi from '@/api/setting/currencyMatches'

const crudRef = ref()
const visible = ref(false)
const currentRow = ref({ id: undefined, name: undefined })
import { success, info, error } from '@/utils/common'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const currency = ref();

const open = (row) => {
    console.log(row);
    currentRow.value = row
    crudRef.value.requestData()
    visible.value = true
    //加载币种
    // matchesApi.currencyMatches({
    //     is_trade:row.is_trade,
    //     is_contract:row.is_contract,
    //     is_futures:row.is_futures
    // }).then(res=>{
    //     currency.value = res.data;
    // })

}

// watch(
//     currency.value,
//     vl=>columns[2].matchesApi.data = vl
// );

const crud = reactive({
    autoRequest: false,
    api: matchesApi.futuresDepList,
    showIndex: false,
    pk: 'id',
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 160,
    beforeAdd: (form) => {
        form.currency_id = currentRow.value.currency_id;
        form.p = 0;
        return true
    },
    add: { show: true, api: matchesApi.addFuturesDep },
    edit: { show: true, api: matchesApi.futuresDepEdit },
    delete:{show:true,api:matchesApi.futuresDepDelete},
    beforeRequest: (params) => {
        params.currency_id = currentRow.value.currency_id;
        return true;
    },
    beforeEdit(params){
        params.p = 0;
        matchesApi.futuresDepEdit(params).then((res)=>{
            success(t('setting.t295'));
            crudRef.value.requestData()
            crudRef.value?.crudFormRef?.close()
        });
        return false;
    }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50, hide: false },
    {
        title: t('setting.t272'), dataIndex: 'currency.symbol', search: false, width: 100,
        formType: "text",
        addDisplay: false,
        editDisplay: false,
    },
    {
        title: '结算周期（分钟）', dataIndex: 'interval', search: false, width: 100,placeholder:t('setting.t297'),editDisplay: true,
        commonRules: [{ required: true, message: '' }],
    },
    {
        title: '看涨收益', dataIndex: 'up', search: false, width: 100,placeholder:t('setting.t298'),editDisplay: true,
        commonRules: [{ required: true, message: '' }],
    },
    {
        title: '看跌收益', dataIndex: 'down', search: false, width: 100,placeholder:t('setting.t298'),editDisplay: true,
        commonRules: [{ required: true, message: '' }],
    },
    {
        title: t('setting.t302'), dataIndex: 'charge', search: false, width: 100,placeholder:t('setting.t299'),editDisplay: true,
        commonRules: [{ required: true, message: '' }],
    },
    {
        title: '最低金额', dataIndex: 'min_amount', search: false, width: 100, formType: 'input-number', min: 0, editDisplay: true,
        commonRules: [{ required: true, message: '请输入最低金额' }],
    },
    {
        title: '最高金额', dataIndex: 'max_amount', search: false, width: 100, formType: 'input-number', min: 0, editDisplay: true,
        commonRules: [{ required: true, message: '请输入最高金额' }],
    }
])

defineExpose({ open })
</script>

<style scoped></style>