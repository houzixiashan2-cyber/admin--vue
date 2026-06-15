<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <!-- CRUD 组件 -->
    <ma-form v-model="form" :columns="columnsOptions" ref="crudForm" @onSubmit="handlerSubmit"/>
  </div>
</template>

<script setup>
import {ref, reactive, onMounted} from 'vue'
import appConfig from '@/api/setting/appConfig'
import {Message} from '@arco-design/web-vue'
import {useI18n} from "vue-i18n";
const{t}=useI18n()

const crudForm = ref()
const form = ref({
  amount_usdt: '',
  register_day: '',
})

onMounted(async () => {
  let res = await appConfig.get('apply_trader')
  form.value = res.data
})

const columnsOptions = reactive([
  {
    title: t('app.t47'),
    dataIndex: 'amount_usdt',
    formType: 'input-number'
  },
  {
    title: t('app.t48'),
    dataIndex: 'register_day',
    formType: 'input-number'
  },
])
const handlerSubmit = (data) => {
  if (data) {
    appConfig.update('apply_trader', {value: form.value}).then(res => {
      if (res.success) {
        Message.success(res.message)
      }
    }).catch(() => {
      Message.error(t('app.t46'))
    })
  }
}
</script>

<script>
export default {name: 'appConfig:trader'}
</script>
