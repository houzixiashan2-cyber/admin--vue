<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="options" :columns="columns" ref="crudRef">
            <template #operationBeforeExtend="{ record }">
                <a-link @click="openDictList(record)" v-if="record.currency_type === 0">
                    <icon-storage />
                    币种
                </a-link>
                <a-link @click="openDictList(record)" v-if="record.currency_type !== 0">
                    <icon-storage />
                    标的
                </a-link>
            </template>
            <template #is_trade="{ record }">
                <!-- 对标题加上 tag -->
                <a-tag color="blue">{{ parseInt(record.is_trade) == 1 ? $t('setting.t304') : $t('setting.t305') }}</a-tag>
            </template>
            <template #is_contract="{ record }">
                <!-- 对标题加上 tag -->
                <a-tag color="blue">{{ parseInt(record.is_contract) == 1 ? $t('setting.t304') : $t('setting.t305') }}</a-tag>
            </template>
            <template #is_futures="{ record }">
                <!-- 对标题加上 tag -->
                <a-tag color="blue">{{ parseInt(record.is_futures) == 1 ? $t('setting.t304') : $t('setting.t305') }}</a-tag>
            </template>
            <template #currency_type="{ record }">
                <!-- 对标题加上 tag -->
                <a-tag color="blue" v-if="record.currency_type === 0">{{$t('setting.t306')}}</a-tag>
                <a-tag color="blue" v-if="record.currency_type === 1">{{$t('setting.t307')}}</a-tag>
                <a-tag color="blue" v-if="record.currency_type === 2">{{$t('setting.t308')}}</a-tag>
            </template>
            <template #status="{ record }">
                <!-- 对标题加上 tag -->
                <a-tag color="blue">{{ parseInt(record.status) == 1 ? $t('setting.t238') : $t('setting.t309') }}</a-tag>
            </template>
        </ma-crud>
        <data-list ref="datalist" />
        <option-component ref="_option" />
        <forex ref="_forex" />
    </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import currencyMatches from '@/api/setting/currencyMatches'
import DataList from './dataList.vue'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
import OptionComponent from './option.vue'
import forex from './forex.vue'
import fixedParams from "@/utils/fixedParams";
const crudRef = ref()

const datalist = ref()
const _option = ref();
const _forex = ref()

const openDictList = async (row) => {
    if(row.currency_type === 0){
        datalist.value.setRow(row);
        datalist.value.open(row)
    }
    if(row.currency_type === 1){
        _option.value.setRow(row);
        _option.value.open(row)
    }
    if(row.currency_type === 2){
        _forex.value.setRow(row);
        _forex.value.open(row)
    }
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
    api: currencyMatches.getList,
    add: {
        show: true,
        api: currencyMatches.save,
        auth: ['setting:currencyMatches:save']
    },
    edit: {
        show: true,
        api: currencyMatches.update,
        auth: ['setting:currencyMatches:update']
    },
    delete: {
        show: true,
        api: currencyMatches.deletes,
        auth: ['setting:currencyMatches:delete']
    }
})

const columns = reactive([
    {
        title: t('setting.t310'),
        dataIndex: "id",
        formType: "input",
        search: true,
        addDisplay: false,
        editDisplay: false
    },
    {
        title: t('setting.t311'),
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
            message: t('setting.t312')
        }
    },
    {
        title: t('setting.t313'),
        dataIndex: "legal_id",
        formType: "select",
        commonRules: {
            required: true,
            message: t('setting.t314')
        },
        dict: {
            remote: "setting/currency/remote",
            openPage: false,
            props: { label: 'symbol', value: 'id' },
            remoteOption: {
                sort: { id: 'desc' },
                select: ['id', 'symbol'],
                filter: {
                    // is_trade:['=',currentRow.value?.is_trade]
                }
            },
            translation: true
        }
    },
    {
        title: t('setting.t315'),
        dataIndex: "is_trade",
        formType: "switch",
        commonRules: {
            required: true,
            message: t('setting.t316')
        },
        multiple: false,
        checkedValue: "1",
        uncheckedValue: "0",
        addDefaultValue: 0
    },
    {
        title: t('setting.t317'),
        dataIndex: "is_contract",
        formType: "switch",
        commonRules: {
            required: true,
            message: t('setting.t318')
        },
        multiple: false,
        checkedValue: "1",
        uncheckedValue: "0",
        addDefaultValue: 0
    },
    {
        title: t('setting.t319'),
        dataIndex: "is_futures",
        formType: "switch",
        commonRules: {
            required: true,
            message: t('setting.t320')
        },
        multiple: false,
        checkedValue: "1",
        uncheckedValue: "0",
        addDefaultValue: 0
    },
    {
        title: t('setting.t321'),
        dataIndex: "currency_type",
        formType: "radio",
        commonRules: {
            required: true,
            message: t('setting.t322')
        },
        addDefaultValue:0,
        dict: {
            data: [{ label: t('setting.t323'), value: 0 }, { label: t('setting.t324'), value: 1 }, { label: t('setting.t325'), value: 2 }]
        }
    },
    {
        title: t('setting.t326'),
        dataIndex: "sort",
        formType: "input"
    },
    {
        title: t('setting.t327'),
        dataIndex: "status",
        formType: "switch",
        commonRules: {
            required: true,
            message: t('setting.t328')
        },
        checkedValue: "1",
        uncheckedValue: "0"
    },
    {
        title: t('setting.t329'),
        dataIndex: "risk_control",
        formType: "select",
        multiple: false,
        dict: {
            data: [
                {
                    label: t('setting.t330'),
                    value: "1"
                },
                {
                    label: t('setting.t331'),
                    value: "2"
                },
                {
                    label: t('setting.t332'),
                    value: "3"
                }
            ],
            translation: true
        }
    },
    {
        title: "",
        dataIndex: "created_at",
        formType: "date",
        addDisplay: false,
        editDisplay: false,
        hide: true,
        showTime: true
    },
    {
        title: "",
        dataIndex: "updated_at",
        formType: "date",
        addDisplay: false,
        editDisplay: false,
        hide: true,
        showTime: true
    }
])
</script>
<script>
export default { name: 'setting:currencyMatches' } </script>