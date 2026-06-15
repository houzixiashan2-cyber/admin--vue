<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <!-- 操作前置扩展 -->
<!--            <template #operationBeforeExtend="{ record }">-->
<!--                <a-link @click="openDetail(record)">-->
<!--                    <icon-list />-->
<!--                    设置-->
<!--                </a-link>-->
<!--            </template>-->

            <template #amount="{ record }">
                <!-- 对标题加上 tag -->
                <text>{{parseFloat(record.amount).toFixed(2)}}U</text>
            </template>

            <template #charge="{ record }">
                <!-- 对标题加上 tag -->
                <text>{{parseFloat(record.charge).toFixed(2)}}U</text>
            </template>

            <template #interval="{ record }">
                <!-- 对标题加上 tag -->
                <text>{{record.dep.interval}}分</text>
            </template>
            <template #dep="{ record }">
                <!-- 对标题加上 tag -->
                <text v-if="record.direction == 1">{{record.dep.up * 100}}%</text>
                <text v-if="record.direction == -1">{{record.dep.down * 100}}%</text>
            </template>
        </ma-crud>
        <ma-info
            :columns="deps"
            :data="depd"
            ref="maInfoRefs"
        />
    </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import contract from '@/api/setting/orders/futures'
import financingProduct from '@/api/setting/financing/financingProduct'
import { Message } from '@arco-design/web-vue'
import { useRouter } from 'vue-router'
import Detail from './kline.vue'
import MaFormModal from "@/components/ma-form-modal/index.vue"
import MaInfo from "@/components/ma-info/index.vue"
import {useI18n} from "vue-i18n";
const{t}=useI18n()
const maInfoRefs = ref([])


const router = useRouter()

const deps = reactive([
    {
        dataIndex:'up',
        title: t('order.t67')
    },
    {
        dataIndex:'down',
        title: t('order.t68')
    }
]);
const depd = ref();
const showDep = (row)=>{
    depd.value = row;
    console.log(this.$refs);
}

const setting = ref()

const crudRef = ref()

const crud = reactive({
    api: contract.getList,
    recycleApi: contract.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    rowSelection: { showCheckedAll: true },
    operationColumn: true,
    operationWidth: 300,
    add: { show: false, api: contract.save},
    edit: { show: true, api: contract.update},
    delete: {
        show: false,
        api: contract.deletes,
        realApi: contract.realDeletes
    },
    recovery: { show: true, api: contract.recoverys},
    formOption: { viewType: 'drawer', width: 600 },
})

const columns = reactive([
    { title: t('order.t69'), dataIndex: 'id', addDisplay: false, editDisplay: false, width: 100,search: true },
    { title: t('order.t70'), dataIndex: 'user_id', addDisplay: false, editDisplay: false,search: true },
    {
        title: t('order.t71'), dataIndex: 'currency_id', formType: 'select', addDisplay: false, editDisplay: false, search: false,
        dict: { url: 'financingProduct/currency', translation: true }
    },
    {
        title: t('order.t72'), dataIndex: 'open', formType: 'text', addDisplay: false, editDisplay: false, search: false
    },
    {
        title: t('order.t73'), dataIndex: 'amount', formType: 'text', addDisplay: false, editDisplay: false
    },
    { title: t('order.t74'), dataIndex: 'charge', formType: 'text', addDisplay: false, editDisplay: false },
    // { title: '开仓档位', dataIndex: 'dep', formType: 'text', addDisplay: false, editDisplay: false },
    { title: t('order.t75'), dataIndex: 'interval', formType: 'text', addDisplay: false, editDisplay: false },
    { title: t('order.t76'), dataIndex: 'dep', addDisplay: false, editDisplay: false, },
    {
        title: t('order.t77'), dataIndex: 'direction', formType: 'select', addDisplay: false, editDisplay: false,
        dict: {
            data: [{ label: t('order.t78'), value: 1 }, { label: '看跌', value: -1 }],
            translation: true
        }
    },
    {
        title: t('order.t79'), dataIndex: 'status', formType: 'select', addDisplay: false, editDisplay: false,search: true,
        dict: {
            data: [{ label: t('order.t80'), value: 0 }, { label: t('order.t81'), value: 1 },{label:t('order.t82'),value:2}],
            translation: true
        }
    },
    { title: t('order.t83'), dataIndex: 'profit', addDisplay: false, editDisplay: false, },
    { title: t('order.t84'), dataIndex: 'created_at', addDisplay: false, editDisplay: false,search:false },
    { title: t('order.t85'), dataIndex: 'closed_at', addDisplay: false, editDisplay: false, },
    { title: t('order.t86'), dataIndex: 'date', formType: 'range', addDisplay: false, editDisplay: false, search: true, hide: true },
    { title: t('order.t87'), dataIndex: 'p', addDisplay: false, editDisplay: true,hide:true ,formType: "select",dict:{
        data:[
            {label:t('order.t88'),value:0},
            {label:'输',value:-1},
            {label:"赢",value:1}
        ]
    }},

])
</script>

<script>
export default { name: 'orders:contract' }
</script>

<style scoped>
.icon {
    width: 1em;
}
</style>
