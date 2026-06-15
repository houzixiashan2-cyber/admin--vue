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
    api: userDetail.getWithdrawList,
    showIndex: true,
    pageLayout: 'fixed',
    beforeRequest: params => {
        params.id = uid.value
    }
})

const columns = reactive([
    { title: t('setting.t144'), dataIndex: 'network.symbol', },
    { title: t('setting.t128'), dataIndex: 'currency.name', },
    { title: t('setting.t146'), dataIndex: 'address' },
    { title: t('setting.t147'), dataIndex: 'amount' },
    {
        title: t('setting.t159'), dataIndex: 'status', formType: 'select', addDisplay: false, editDisplay: false,
        dict: {
            data: [{ label: t('setting.t159'), value: '0' }, { label: t('setting.t162'), value: '1' }, { label: t('setting.t161'), value: '2' }],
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