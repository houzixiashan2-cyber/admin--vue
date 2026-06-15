<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-form v-model="form" :columns="columnsOptions" ref="crudForm" @onSubmit="handlerSubmit" />
    </div>
</template>
  
<script setup>
import { ref, reactive, onMounted } from 'vue'
import appConfig from '@/api/setting/appConfig'
import fixedParams from '@/utils/fixedParams'
import { Message } from '@arco-design/web-vue'
import {useI18n} from "vue-i18n";
const{t}=useI18n()

const crudForm = ref()
const form = ref({
    app_version: '',
    update_at: '',
    download_url: '',
    force_update: 0,
    content: [{}],
    title: [{}],
})

onMounted(async () => {
    let res = await appConfig.get('app_version')
    form.value.app_version = res.data.app_version
    form.value.download_url = res.data.download_url
    form.value.update_at = new Date(res.data.update_at)
    form.value.force_update = res.data.force_update
    form.value.title = res.data.title
    form.value.content = res.data.content
})

const columnsOptions = reactive([
    {
        title: t('app.t20'),
        dataIndex: 'app_version',
    },
    {
        title: t('app.t21'),
        dataIndex: 'download_url',
    },
    {
        title: t('app.t22'),
        dataIndex: 'update_at',
        formType: 'date',
    },
    {
        title: t('app.t23'),
        dataIndex: 'force_update',
        formType: 'switch',
        checkedValue: 1,
        uncheckedValue: 0
    },
    {
        title: t('app.t01'), dataIndex: 'title', formType: 'children-form', type: 'group', emptyRow: 1, hide: true, formList: [
            {
                title: t('app.t02'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title:  t('app.t03'), dataIndex: 'text', formType: 'textarea', autoSize: true, commonRules: [{ required: true, message:  t('app.t04') }] },
        ]
    },
    {
        title:  t('app.t24'), dataIndex: 'content', formType: 'children-form', type: 'group', emptyRow: 1, hide: true, formList: [
            {
                title:  t('app.t02'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title:  t('app.t03'), dataIndex: 'text', formType: 'textarea', autoSize: true, commonRules: [{ required: true, message:  t('app.t04') }] },
        ]
    },
])
const handlerSubmit = (data) => {
    if (data) {
        appConfig.update('app_version', {
            'value': form.value,
        }).then(res => {
            if (res.success) {
                Message.success(res.message)
            }
        }).catch(e => {
            Message.error( t('app.t25'))
        })
    }
}
</script>
  
<script>
export default { name: 'appConfig:appVersion' }
</script>
  