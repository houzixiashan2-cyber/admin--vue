<template>
    <ma-crud :options="crud" :columns="columns" ref="crudRef"></ma-crud>
</template>
  
<script setup>
import { ref, reactive } from 'vue'
import box from '@/api/setting/box'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()
const currentParentId = ref()

const crud = reactive({
    api: box.getSetting,
    showIndex: false,
    pageLayout: 'fixed',
    operationColumn: true,
    operationWidth: 200,
    add: { show: false },
    delete: {
        show: false,
    },
    edit: { show: true, api: box.updateUserRatio, },
    formOption: { viewType: 'drawer', width: 600 },
})
const columns = reactive([
    { title: t('dashbord.t37'), dataIndex: 'user', addDisplay: false, editDisplay: false, search: true, hide: true, searchPlaceholder: t('dashbord.t47') },
    { title: t('dashbord.t32'), dataIndex: 'user.email', addDisplay: false, editDisplay: false },
    { title: t('dashbord.t34'), dataIndex: 'user.phone', addDisplay: false, editDisplay: false },
    { title: t('dashbord.t38'), dataIndex: 'ratio_min', formType: 'input-number', addDisplay: false, min: 0.1, width: 120 },
    { title: t('dashbord.t39'), dataIndex: 'ratio_max', formType: 'input-number', addDisplay: false, min: 0.1, width: 120 },
    { title: t('dashbord.t40'), dataIndex: 'use_amount', addDisplay: false, editDisplay: false, },
    { title: t('dashbord.t35'), dataIndex: 'winning_amount', addDisplay: false, editDisplay: false, },
    { title: t('dashbord.t41'), dataIndex: 'box1_num', addDisplay: false, editDisplay: false, width: 120 },
    { title: t('dashbord.t42'), dataIndex: 'box2_num', addDisplay: false, editDisplay: false, width: 120 },
    { title: t('dashbord.t43'), dataIndex: 'box3_num', addDisplay: false, editDisplay: false, width: 120 },
    { title: t('dashbord.t44'), dataIndex: 'box4_num', addDisplay: false, editDisplay: false, width: 120 },
    { title: t('dashbord.t45'), dataIndex: 'box5_num', addDisplay: false, editDisplay: false, width: 120 },
    { title: t('dashbord.t46'), dataIndex: 'box6_num', addDisplay: false, editDisplay: false, width: 120 },
])
</script>
  