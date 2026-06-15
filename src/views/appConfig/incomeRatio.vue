<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="options" :columns="columns" ref="crudRef">
            <template #tableBeforeButtons>
                {{$t('app.t26')}}(%)： <a-input-number :style="{ width: '120px' }" v-model="income_ratio_agent" mode="button"
                    @change="setGlobalIncomeRatio(1)" />
                {{$t('app.t27')}}(%)： <a-input-number :style="{ width: '120px' }" v-model="income_ratio_contract_agent" mode="button"
                    @change="setGlobalIncomeRatio(2)" />
                {{$t('app.t28')}}(%)： <a-input-number :style="{ width: '120px' }" v-model="income_ratio_trade_agent" mode="button"
                    @change="setGlobalIncomeRatio(3)" />
            </template>
            <template #income_ratio="{ record }">
                <a-input-number :style="{ width: '120px' }" v-model="record.income_ratio"
                    @change="setIncomeRatio($event, record.id)" />
            </template>
        </ma-crud>
    </div>
</template>
<script setup>
import { ref, reactive, onMounted } from 'vue'
import appConfig from '@/api/setting/appConfig'
import { Message } from '@arco-design/web-vue'
import {useI18n} from "vue-i18n";
const{t}=useI18n()
const income_ratio_agent = ref(0)
const income_ratio_contract_agent = ref(0)
const income_ratio_trade_agent = ref(0)

const setGlobalIncomeRatio = async (t) => {
    let field = 'income_ratio_agent'
    let value = income_ratio_agent.value
    if (t == 2) {
        field = 'income_ratio_contract_agent'
        value = income_ratio_contract_agent.value
    }
    if (t == 3) {
        field = 'income_ratio_trade_agent'
        value = income_ratio_trade_agent.value
    }

    let res = await appConfig.update(field, {
        'value': value
    })
    if (res.success) {
        Message.success(res.message)
    }
}

const setIncomeRatio = async (v, id) => {
    let res = await appConfig.setAgentIncomeRatio(id, {
        'income_ratio': v
    })
    if (res.success) {
        Message.success(res.message)
    }
}

onMounted(() => {
    getIncomeRatioAgent()
    getIncomeRatioContractAgent()
    getIncomeRatioTradeAgent()
})

const getIncomeRatioAgent = async () => {
    let res = await appConfig.get('income_ratio_agent')
    income_ratio_agent.value = parseFloat(res.data.value)
}

const getIncomeRatioContractAgent = async () => {
    let res = await appConfig.get('income_ratio_contract_agent')
    income_ratio_contract_agent.value = parseFloat(res.data.value)
}

const getIncomeRatioTradeAgent = async () => {
    let res = await appConfig.get('income_ratio_trade_agent')
    income_ratio_trade_agent.value = parseFloat(res.data.value)
}

const options = reactive({
    id: 'setting_chain_network',
    rowSelection: {
        showCheckedAll: true
    },
    pk: 'id',
    operationColumn: false,
    operationWidth: 160,
    formOption: {
        viewType: 'drawer',
        width: 600,
    },
    api: appConfig.getAgent,
})

const columns = reactive([
    { title: "Id", dataIndex: "id", },
    { title: t('app.t29'), dataIndex: "nickname", },
    { title: t('app.t30'), dataIndex: "phone", },
    { title: t('app.t31'), dataIndex: "income_ratio", },
])
</script>
<script>
export default { name: 'setting:chainNetwork' } </script>