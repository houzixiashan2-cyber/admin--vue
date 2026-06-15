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
            <template #tableBeforeButtons>
                <a-button type="primary" size="small" v-if="!show" @click="show = true;">{{$t('setting.t127')}}</a-button>
                <a-select v-if="show" :style="{ width: '150px' }" :options="currency" :placeholder="$t('setting.t128')" allow-clear
                    v-model="currency_id" :field-names="{ value: 'id', label: 'name' }">
                </a-select>
                <a-select v-if="show" :style="{ width: '150px' }" :options="balanceAccount" :placeholder="$t('setting.t129')" allow-clear
                    v-model="account">
                </a-select>
                <a-input-number v-if="show" :style="{ width: '180px' }" v-model="amount" :placeholder="$t('setting.t130')" mode="button" />
                <a-button v-if="show" @click="changeBalance" type="primary" size="small">{{$t('setting.t131')}}</a-button>
                <a-button v-if="show" size="small" @click="cancel">{{$t('setting.t132')}}</a-button>
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, onMounted } from 'vue'
import userDetail from '@/api/setting/userDetail'
import { Message } from '@arco-design/web-vue'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()
const balanceAccount = ref([])
const currency = ref([])
const currency_id = ref(null)
const account = ref(null)
const amount = ref(null)
const show = ref(false)

const crud = reactive({
    api: userDetail.getBalanceList,
    showIndex: true,
    pageLayout: 'fixed',
    beforeRequest: params => {
        params.id = uid.value
    }
})

const columns = reactive([
    { title: t('setting.t128'), dataIndex: 'currency.name', },
    { title: t('setting.t133'), dataIndex: 'balance', width: 160 },
    { title: t('setting.t134'), dataIndex: 'lock_balance', width: 160 },
    { title: t('setting.t135'), dataIndex: 'trade_balance', width: 160 },
    { title: t('setting.t136'), dataIndex: 'lock_trade', width: 160 },
    { title: t('setting.t137'), dataIndex: 'contract_balance', width: 160 },
    { title: t('setting.t138'), dataIndex: 'lock_contract', width: 160 },
    { title: t('setting.t139'), dataIndex: 'future_balance', width: 160 },
    { title: t('setting.t140'), dataIndex: 'lock_future', width: 160 },
    { title: t('setting.t141'), dataIndex: 'finance_balance', width: 160 },
    { title: t('setting.t142'), dataIndex: 'lock_finance', width: 160 },
    { title: t('setting.t143'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, formType: 'range', width: 180, },
])
onMounted(() => {
    getCurrency()
    getBalanceAccount()
})

const getCurrency = async () => {
    let res = await userDetail.currency()
    currency.value = res.data.list
}

const getBalanceAccount = async () => {
    let res = await userDetail.balanceAccount()
    balanceAccount.value = res.data.list
}

const changeBalance = async () => {
    let res = await userDetail.changeBalance({
        'user_id': uid.value,
        'currency_id': currency_id.value,
        'account': account.value,
        'amount': amount.value,
    })
    if (res.success) {
        crudRef.value.requestData()
        Message.success(res.message)
        cancel()
    }
}

const cancel = () => {
    show.value = false
    currency_id.value = null
    amount.value = null
    account.value = null
}

const uid = ref(0)
const refresh = (id) => {
    uid.value = id
    crudRef.value.requestData()
}
defineExpose({ refresh })
</script>