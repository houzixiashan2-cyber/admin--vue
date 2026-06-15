<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-form v-model="form" :columns="columnsOptions" ref="crudForm" @onSubmit="handlerSubmit" />
    </div>
</template>
  
<script setup>
import { ref, reactive, onMounted } from 'vue'
import appConfig from '@/api/setting/appConfig'
import { Message } from '@arco-design/web-vue'
import {useI18n} from "vue-i18n";
const{t}=useI18n()

const crudForm = ref()
const form = ref({
    list: [{}],
})

onMounted(async () => {
    let res = await appConfig.get('new_user_singin')
    form.value.list = res.data.list
})

const columnsOptions = reactive([
    {
        title: t('app.t43'), dataIndex: 'list', formType: 'children-form', type: 'group', emptyRow: 1, hide: true, formList: [
            { title: t('app.t44'), dataIndex: 'day', formType: 'input-number' },
            { title: t('app.t45'), dataIndex: 'amount', formType: 'input-number' },
        ]
    }
])
const handlerSubmit = (data) => {
    if (data) {
        appConfig.update('new_user_singin', {
            'value': form.value,
        }).then(res => {
            if (res.code == 200 && res.success) {
                Message.success(res.message)
            }
        }).catch(e => {
            console.error(e)
            Message.error(t('app.t46'))
        })
    }
}
</script>
  
<script>
export default { name: 'appConfig:appVersion' }
</script>
  