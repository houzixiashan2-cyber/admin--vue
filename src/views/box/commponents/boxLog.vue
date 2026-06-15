<template>
    <ma-crud :options="crud" :columns="columns" ref="crudRef"></ma-crud>
</template>
  
<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import box from '@/api/setting/box'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()

const crud = reactive({
    api: box.getLog,
    showIndex: false,
    pageLayout: 'fixed',
    add: { show: false },
    delete: {
        show: false,
    },
    edit: { show: true, api: box.update, },
    formOption: { viewType: 'drawer', width: 600 },
})
const columns = reactive([
    { title: t('dashbord.t32'), dataIndex: 'user.email', addDisplay: false, editDisplay: false },
    { title: t('dashbord.t33'), dataIndex: 'user.phone', addDisplay: false, editDisplay: false },
    { title: t('dashbord.t34'), dataIndex: 'num', addDisplay: false, editDisplay: false },
    { title: t('dashbord.t35'), dataIndex: 'winning_amount', addDisplay: false, editDisplay: false },
    { title: t('dashbord.t36'), dataIndex: 'box', addDisplay: false, editDisplay: false, },
    { title: t('dashbord.t17'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180, },
])
const tm = ref()
onMounted(() => {
    tm.value = setInterval(() => {
        crudRef.value.refresh()
    }, 3000);

})
onUnmounted(() => {
    clearTimeout(tm.value)
})
</script>
  