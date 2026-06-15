<!--
 - MineAdmin is committed to providing solutions for quickly building web applications
 - Please view the LICENSE file that was distributed with this source code,
 - For the full copyright and license information.
 - Thank you very much for using MineAdmin.
 -
 - @Author X.Mo<root@imoi.cn>
 - @Link   https://gitee.com/xmo/mineadmin-vue
-->
<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive } from 'vue'
import userDetail from '@/api/setting/userDetail'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()

const crud = reactive({
    api: userDetail.getTradeList,
    showIndex: true,
    pageLayout: 'fixed',
    beforeRequest: params => {
        params.id = uid.value
    }
})

const columns = reactive([
    { title: t('setting.t128'), dataIndex: 'currency.name', },
    {
        title: t('setting.t129'), dataIndex: 'account', formType: 'select', addDisplay: false, editDisplay: false, search: true,
        dict: {
            data: [
                { label: t('setting.t149'), value: '1' },
                { label: t('setting.t150'), value: '2' },
                { label: t('setting.t151'), value: '3' },
                { label: t('setting.t152'), value: '4' },
                { label: t('setting.t153'), value: '5' },
            ],
            translation: true
        }
    },
    { title: t('setting.t154'), dataIndex: 'before', },
    { title: t('setting.t155'), dataIndex: 'after' },
    { title: t('setting.t156'), dataIndex: 'amount' },
    {
        title: t('setting.t157'), dataIndex: 'type', formType: 'select', addDisplay: false, editDisplay: false, search: true,
        dict: {
            url: 'setting/userDetail/capitalFlowType',
            translation: true
        }
    },
    { title: t('setting.t158'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, formType: 'range', width: 180, },
])
const uid = ref(0)
const refresh = (id) => {
    uid.value = id
    crudRef.value.requestData()
}
defineExpose({ refresh })
</script>