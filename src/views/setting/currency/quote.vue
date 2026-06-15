<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="options" :columns="columns" ref="crudRef">
            <template #operationBeforeExtend="{ record }">
                <a-link @click="editInfo(record)">
                    <icon-storage />
                    {{$t('setting.t415')}}
                </a-link>
            </template>
        </ma-crud>
        <!--        <ma-form-modal title="币种介绍数据" :column="column" :submit="submit" ref="editInfoPanel" v-model="defaultForm">-->

        <!--        </ma-form-modal>-->
    </div>
</template>
<script setup lang="ts">
import MaFormModal from "@cps/ma-form-modal/index.vue";

import { ref, reactive } from 'vue'
import currency from '@/api/setting/currency'
import { Message } from '@arco-design/web-vue'
import tool from '@/utils/tool'
import * as common from '@/utils/common'

import api from '@/api/setting/forex';
import fixedParams from "@/utils/fixedParams";
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const columns = reactive([
    {
        title: t('setting.t417'),
        dataIndex: "id",
        formType: "input",
        search: true,
        addDisplay: false,
        editDisplay: false,
        sortable: {
            sortDirections: [
                "ascend",
                "descend"
            ],
            sorter: true
        }
    },
    {
        title: t('setting.t420'),
        dataIndex: "title",
        formType: "children-form",
        type:"group",
        search: false,
        formList: [
            {
                title: t('setting.t216'), dataIndex: 'lang', search: true, formType: 'select', width: 120,
                dict: {
                    data: fixedParams.lang,
                    translation: true
                },
                addDefaultValue: 'zh_CN',
            },
            { title: t('setting.t424'), dataIndex: 'text', commonRules: [{ required: true, message: t('setting.t221') }] },
        ],
        commonRules: {
            required: true,
            message: t('setting.t421')
        }
    },
    {
        title: t('setting.t418'),
        dataIndex: "symbol",
        formType: "input",
        search: true,
        commonRules: {
            required: true,
            message: t('setting.t419')
        }
    },
    {
        title: t('setting.t422'),
        dataIndex: "ticker",
        formType: "input",
        search: true,
        commonRules: {
            required: true,
            message: t('setting.t423')
        }
    },
    {
        title: t('setting.t212'),
        dataIndex: "sort",
        formType: "input-number",
        min: 0,
        addDefaultValue: 100
    },
    {
        title: t('setting.t391'),
        dataIndex: "icon",
        formType: "upload",
        commonRules: {
            required: true,
            message: ""
        }
    },
    {
        title: t('setting.t404'),
        dataIndex: "decimals",
        formType: "input-number",
        min: 0,
        max: 18,
        commonRules: {
            required: true,
            message: t('setting.t405')
        }
    },
    {
        title: t('setting.t406'),
        dataIndex: "trade_decimals",
        formType: "input-number",
        min: 0,
        max: 18,
        commonRules: {
            required: true,
            message: t('setting.t407')
        }
    },
    {
        title: t('setting.t13'),
        dataIndex: "created_at",
        formType: "input",
        addDisplay:false,
        editDisplay:false,
        with:200,
        commonRules: {
            required: true,
            message: t('setting.t407')
        }
    }
])

const options = reactive({
    id: 'currency_forex',
    rowSelection: {
        showCheckedAll: true
    },
    pk: 'id',
    operationColumn: true,
    operationWidth: 160,
    pageLayout:'fixed',
    formOption: {
        viewType: 'drawer',
        width: 600,
        tagId: '101',
        // tagName: '币种管理',
        titleDataIndex: 'name'
    },
    api: api.list,
    add: {
        show: true,
        api: api.add,
        auth: ['setting:option:save']
    },
    edit: {
        show: true,
        api: api.edit
    },
    beforeEdit(data){
        console.log(data);
        return data;
    },
    delete: {
        show: true,
        api: api.del,
        auth: ['setting:option:delete']
    }
})
</script>