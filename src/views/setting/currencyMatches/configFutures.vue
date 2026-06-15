<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="options" :columns="columns" ref="crudRef">
            <template #operationBeforeExtend="{ record }">
                <a-link @click="openDictList(record)">
                    <icon-storage />
                    {{$t('setting.t264')}}
                </a-link>
            </template>
        </ma-crud>
        <data-list ref="datalist" />
    </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import currencyMatchesList from '@/api/setting/currencyMatchesList'
import DataList from './futuresOp.vue'
import {useI18n} from "vue-i18n";
const{t}=useI18n();

const crudRef = ref()

const datalist = ref()

const openDictList = async (row) => {
    datalist.value.open(row)
}

const options = reactive({
    id: 'currency_matches',
    rowSelection: {
        showCheckedAll: true
    },
    pk: 'id',
    operationColumn: true,
    operationWidth: 160,
    formOption: {
        viewType: 'drawer',
        width: 600
    },
    api: currencyMatchesList.getList,
    add: {
        show: false,
        api: currencyMatchesList.save,
    },
    edit: {
        show: true,
        api: currencyMatchesList.update,
    },
    delete: {
        show: true,
        api: currencyMatchesList.deletes,
    },
    beforeRequest: (params) => {
        params.cm_id = 3
    }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50, hide: false },
    { title: t('setting.t128'), dataIndex: "currency.symbol", addDisplay: false, editDisplay: false,search:true },
    { title: '开仓手续费', dataIndex: "fee_open", addDisplay: false, editDisplay: true },
    {
        title: t('setting.t266'), dataIndex: 'display', search: true, width: 100, formType: "radio", dict: {
            data: [
                { label: t('setting.t267'), value: 1 },
                { label: t('setting.t128'), value: 0 },
            ],
            translation: true
        }
    },
])
</script>
<script>
export default { name: 'setting:currencyMatchesList' } </script>