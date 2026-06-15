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
    <a-modal v-model:visible="visible" fullscreen :footer="false">
        <template #title>{{ currentRow.title }}{{$t('setting.t269')}}</template>
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <!-- 排序列 -->
            <template #sort="{ record }">
                <a-input-number :default-value="record.sort" mode="button" @change="changeSort($event, record.id)"
                                :min="0"
                                :max="1000"/>
            </template>
            <!-- 状态列 -->
            <template #status="{ record }">
                <a-switch :checked-value="1" unchecked-value="2" @change="changeStatus($event, record.id)"
                          :default-checked="record.status == 1"/>
            </template>
            <template #display="{ record }">
                <a-switch :checked-value="1" unchecked-value="2"
                          :default-checked="record.display == 1"/>
            </template>
           <template #currency_id="{ record }">
               <template v-if="record.cm">
                   <text v-if="record.cm.currency_type === 0">
                       {{ record.currency?.symbol }}
                   </text>
                   <text v-if="record.cm.currency_type === 1">
                       {{ record.option?.symbol }}
                   </text>
                   <text v-if="record.cm.currency_type === 2">
                       {{ record.forex?.symbol }}
                   </text>
               </template>
           </template>

            <template #source="{ record }">
                <text>
                    {{record.source === 1 ? $t('setting.t270'):$t('setting.t271')}}
                </text>
            </template>
<!--            <template #operationCell="{ record }">-->
<!--                <a-button>编辑</a-button>-->
<!--                <a-button>删除</a-button>-->
<!--            </template>-->
        </ma-crud>
    </a-modal>
</template>

<script setup>
import {ref, reactive, watch} from 'vue'
import {Message} from '@arco-design/web-vue'
import matchesApi from '@/api/setting/currencyMatches'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()
const visible = ref(false)
const currentRow = ref({id: undefined, name: undefined})

const currency = ref();

const changeStatus = async (status, id) => {
    const response = await matchesApi.changeStatus({id, status})
    if (response.success) {
        Message.success(response.message)
    }
}

const changeSort = async (value, id) => {
    const response = await matchesApi.numberOperation({id, numberName: 'sort', numberValue: value})
    if (response.success) {
        Message.success(response.message)
    }
}
const columns = reactive(
    [
    {title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50, hide: false},
    {
        title: t('setting.t263'),
        dataIndex: 'cm_id',
        search: true,
        width: 50,
        addDisplay: false,
        hide: true,
        editDisplay: false,
    },
    {
        title: t('setting.t272'),
        dataIndex: 'currency_id',
        search: true,
        width: 100,
        formType: "select",
        commonRules: {
            required: true,
            message: t('setting.t273')
        },
        multiple: false,
        dict: {
            remote:"setting/currency/remote",
            openPage: false,
            props: {label: 'symbol', value: 'id'},
            remoteOption: {
                sort: {id: 'desc'},
                select: ['id', 'symbol'],
                filter: {
                    // is_trade:['=',currentRow.value?.is_trade]
                }
            },
            translation: true
        }
    },
    {
        title: t('setting.t274'),
        dataIndex: 'status',
        search: true,
        width: 100,
        formType: "radio",
        dict: {name: "data_status"},
        commonRules: [{required: true, message: ''}],
        addDefaultValue: 1,
    },
    {
        title: t('setting.t275'), dataIndex: 'display', search: true, width: 100, formType: "radio",
        commonRules: [{required: true, message: ''}], addDefaultValue: 1, dict: {name: "data_status"}
    },
    {
        title: t('setting.t276'), dataIndex: 'face_value', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: t('setting.t277'), dataIndex: 'fee_open', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: t('setting.t278'), dataIndex: 'fee_close', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: t('setting.t279'), dataIndex: 'min_sell', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: t('setting.t280'), dataIndex: 'max_sell', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: t('setting.t281'), dataIndex: 'max_amount', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: t('setting.t282'), dataIndex: 'min_amount', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: t('setting.t283'), dataIndex: 'sort', formType: 'input-number', width: 180,
        min: 0, max: 1000, search: false
    },
    {
        title: t('setting.t284'), dataIndex: 'min_lever', formType: 'input-number', width: 100,
        min: 0, max: 1000, search: false
    },
    {
        title: t('setting.t285'), dataIndex: 'max_lever', formType: 'input-number', width: 100,
        min: 0, max: 1000, search: false
    },
    {
        title: t('setting.t286'), dataIndex: 'keep_rate', formType: 'input-number', width: 100,
        min: 0, max: 1000, search: false
    },
    {
        title: t('setting.t287'), dataIndex: 'out_type', formType: 'select', addDefaultValue: 0, width: 100,
        min: 0, max: 1000, search: false, dict: {
            data: [{label: t('setting.t288'), value: 0}, {label: t('setting.t289'), value: 1}, {label: '固定', value: 2}]
        },
        control: (val) => {
            if (parseInt(val) !== 0) {
                return {
                    out_dor_val: {display: true}
                }
            } else {
                return {
                    out_dor_val: {display: false}
                }
            }
        },
        hide: true,
    },
    {
        title: t('setting.t291'), dataIndex: 'out_dor_val', formType: 'input-number', width: 100,
        min: 0, max: 1000, search: false,
        hide: true
    },
    {
        title: t('setting.t292'), dataIndex: 'source', search: false, width: 100, formType: "radio", dict: {
            data: [
                {
                    label: t('setting.t271'),
                    value: 0
                },
                {
                    label: t('setting.t270'),
                    value: 1
                },
            ]
        },
        control: (val) => {
            if (parseInt(val) === 1) {
                return {
                    source_symbol: {display: true}
                }
            } else {
                return {
                    source_symbol: {display: false}
                }
            }
        },
        hide: true
    },
    {
        title: t('setting.t293'), dataIndex: 'source_symbol', formType: 'input', width: 100, placeholder: t('setting.t294'),
        hide: true
    },
]
);


const setRow = (row)=>{
    console.log(row);
    currentRow.value = row
}

const open = (row) => {
    visible.value = true;
    crudRef.value.requestData()
}

// watch(
//     currency.value,
//     vl=>columns[2].matchesApi.data = vl
// );

const crud = reactive({
    autoRequest: false,
    api: matchesApi.getCmList,
    showIndex: false,
    pk: 'id',
    pageLayout: 'fixed',
    rowSelection: {showCheckedAll: true},
    operationColumn: true,
    operationWidth: 160,
    beforeAdd: (form) => {
        form.cm_id = currentRow.value.id;
        return true
    },
    add: {show: true, api: matchesApi.cmSaveList},
    edit: {show: true, api: matchesApi.cmEditList},
    delete: {show: true, api: matchesApi.deleteMatches},
    beforeRequest: (params) => {
        params.cm_id = currentRow.value.id
    }
})

defineExpose({open,setRow})
</script>

<style scoped></style>