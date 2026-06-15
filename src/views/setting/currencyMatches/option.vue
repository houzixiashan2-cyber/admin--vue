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
        <template #title>{{ currentRow.title }}期货交易标的</template>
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
                <text v-if="record.cm.currency_type === 0">
                    {{ record.currency.symbol }}
                </text>
                <text v-if="record.cm.currency_type === 1">
                    {{ record.option.symbol }}
                </text>
                <text v-if="record.cm.currency_type === 2">
                    {{ record.forex.symbol }}
                </text>
            </template>

            <template #source="{ record }">
                <text>
                    {{ record.source === 1 ? '挂靠行情' : '正常行情' }}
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
        title: '交易对',
        dataIndex: 'cm_id',
        search: true,
        width: 50,
        addDisplay: false,
        hide: true,
        editDisplay: false,
    },
    {
        title: "期货标的",
        dataIndex: 'currency_id',
        search: true,
        width: 100,
        formType: "select",
        commonRules: {
            required: true,
            message: "请选择交易币种"
        },
        multiple: false,
        dict: {
            remote:"setting/option/remote",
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
        title: '是否启用',
        dataIndex: 'status',
        search: true,
        width: 100,
        formType: "radio",
        dict: {name: "data_status"},
        commonRules: [{required: true, message: ''}],
        addDefaultValue: 1,
    },
    {
        title: '是否显示', dataIndex: 'display', search: true, width: 100, formType: "radio",
        commonRules: [{required: true, message: ''}], addDefaultValue: 1, dict: {name: "data_status"}
    },
    {
        title: '合约面值', dataIndex: 'face_value', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: '手续费 买/开', dataIndex: 'fee_open', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: '手续费 卖/平', dataIndex: 'fee_close', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: '最低(现货) 卖/挂(u)', dataIndex: 'min_sell', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: '最高(现货) 卖/挂(u)', dataIndex: 'max_sell', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: '最高(合约) 挂/开(u)', dataIndex: 'max_amount', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: '最低(合约) 挂/开(u)', dataIndex: 'min_amount', search: false, width: 100,
        commonRules: [{required: true, message: ''}],
    },
    {
        title: '排序', dataIndex: 'sort', formType: 'input-number', width: 180,
        min: 0, max: 1000, search: false
    },
    {
        title: '最低杠杆', dataIndex: 'min_lever', formType: 'input-number', width: 100,
        min: 0, max: 1000, search: false
    },
    {
        title: '最高杠杆', dataIndex: 'max_lever', formType: 'input-number', width: 100,
        min: 0, max: 1000, search: false
    },
    {
        title: '爆仓维持', dataIndex: 'keep_rate', formType: 'input-number', width: 100,
        min: 0, max: 1000, search: false
    }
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