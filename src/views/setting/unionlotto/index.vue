<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <!-- CRUD 组件 -->
    <ma-crud :options="options" :columns="columns" ref="crudRef">
    </ma-crud>
  </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import unionlotto from '@/api/setting/unionlotto'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()


const options = reactive({
  id: 'setting_chain_network',
  rowSelection: {
    showCheckedAll: true
  },
  pk: 'id',
  operationColumn: true,
  operationWidth: 160,
  formOption: {
    viewType: 'drawer',
    width: 600,
  },
  api: unionlotto.getList,
  add: {
    show: true,
    api: unionlotto.save
  },
  edit: {
    show: true,
    api: unionlotto.update
  },
  delete: {
    show: true,
    api: unionlotto.deletes
  }
})

const columns = reactive([
  { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
  { title: t('setting.t225'), dataIndex: 'times', formType: 'input-number' },
  { title: t('setting.t226'), dataIndex: 'amount', formType: 'input-number' },
  { title: t('setting.t227'), dataIndex: 'user_amount', addDisplay: false, editDisplay: false },
  { title: t('setting.t228'), dataIndex: 'winning_amount', addDisplay: false, editDisplay: false },
  { title: t('setting.t229'), dataIndex: 'winning_no', placeholder: t('setting.t234') },
  {
    title: t('setting.t230'), dataIndex: 'status', formType: 'select',
    dict: {
      data: [
        { label: t('setting.t231'), value: '1' },
        { label: t('setting.t232'), value: '2' },
        { label: t('setting.t233'), value: '3' },
      ], translation: true
    }
  },
])
</script>
<script>
export default { name: 'setting:chainNetwork' } </script>