<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="options" :columns="columns" ref="crudRef">

        </ma-crud>
    </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import currencyMatchesList from '@/api/setting/currencyMatchesList'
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
        show: true,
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
        params.cm_id = 1
    }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50, hide: false },
    { title: t('setting.t128'), dataIndex: "currency.symbol", addDisplay: false, editDisplay: false },
    { title: t('setting.t263'), dataIndex: "cm.title", addDisplay: false, editDisplay: false },
])
</script>
<script>
export default { name: 'setting:currencyMatchesList' } </script>