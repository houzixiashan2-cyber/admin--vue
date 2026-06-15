<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="crud" :columns="columns" ref="crudRef">
            <!-- 状态列 -->
            <template #status="{ record }">
                <a-select v-model="record.status" :options="s" @change="changeStatus($event, record.id)" />
            </template>
        </ma-crud>
    </div>
</template>
  
<script setup>
import { ref, reactive, computed } from 'vue'
import financingProductBuy from '@/api/setting/financing/financingProductBuy'
import { Message } from '@arco-design/web-vue'
import fixedParams from '@/utils/fixedParams'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()
const currentParentId = ref()

const s = ref([
    { label: '待审核', value: 4 },
    { label: t('order.t150'), value: 1 },
    { label: t('order.t151'), value: 2 },
])

const changeStatus = async (status, id) => {
    const response = await financingProductBuy.changeStatus({ id, status })
    if (response.success) {
        Message.success(response.message)
    }
}

const crud = reactive({
    api: financingProductBuy.getList,
    recycleApi: financingProductBuy.getRecycleList,
    showIndex: false,
    pageLayout: 'fixed',
    operationColumn: false,
    operationWidth: 200,
    beforeOpenAdd: () => {
        columns[1].addDefaultValue = 0
        return true
    },
    beforeEdit: (params) => {
        delete params.children
        return true
    }
})

const columns = reactive([
    { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50 },
    { title: t('order.t136'), dataIndex: 'product_name', addDisplay: false, editDisplay: false },
    { title: '产品分类', dataIndex: 'category_name', addDisplay: false, editDisplay: false, width: 120 },
    { title: '结算方式', dataIndex: 'settlement_type_label', addDisplay: false, editDisplay: false, width: 120 },
    { title: '违约金率(%)', dataIndex: 'penalty_rate', addDisplay: false, editDisplay: false, width: 120 },
    { title: t('order.t07'), dataIndex: 'user.nickname', addDisplay: false, editDisplay: false },
    { title: t('order.t154'), dataIndex: 'amount', addDisplay: false, editDisplay: false, },
    { title: t('order.t155'), dataIndex: 'income', addDisplay: false, editDisplay: false, },
    { title: t('order.t156'), dataIndex: 'extract_time', addDisplay: false, editDisplay: false, },
    { title: t('order.t157'), dataIndex: 'extract_amount', addDisplay: false, editDisplay: false, },
    { title: t('order.t158'), dataIndex: 'status', formType: 'select', width: '130' },

    { title: t('order.t34'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180, },
])
</script>
  
<script>
export default { name: 'financing:financingProductBuy' }
</script>
  
<style scoped>
.icon {
    width: 1em;
}
</style>
  