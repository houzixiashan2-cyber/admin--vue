<template>
  <div class="ma-content-block p-4 risk-assessment-page">
    <a-card title="风险评估提交记录" bordered>
      <template #extra>
        <a-space>
          <a-input v-model="query.response_no" placeholder="按评估编号筛选" style="width: 220px" />
          <a-input v-model="query.user_id" placeholder="按用户ID筛选" style="width: 160px" />
          <a-button type="primary" @click="loadData">查询</a-button>
          <a-button @click="resetQuery">重置</a-button>
        </a-space>
      </template>

      <a-table
        :data="list"
        :loading="loading"
        row-key="id"
        :pagination="pagination"
        @page-change="onPageChange"
      >
        <template #columns>
          <a-table-column title="ID" data-index="id" :width="80" />
          <a-table-column title="评估编号" data-index="response_no" :width="200" />
          <a-table-column title="用户ID" data-index="user_id" :width="100" />
          <a-table-column title="职业与税收" data-index="occupation" :width="220" />
          <a-table-column title="其他账户" data-index="other_accounts" :width="220" />
          <a-table-column title="财产价值" data-index="property_value" :width="180" />
          <a-table-column title="银行存款" data-index="bank_deposit" :width="180" />
          <a-table-column title="居住信息" data-index="residence_detail" :width="220" />
          <a-table-column title="资料图片" :width="300">
            <template #cell="{ record }">
              <a-space>
                <a-image v-if="record.occupation_file" :src="record.occupation_file" width="52" height="52" />
                <a-image v-if="record.other_accounts_file" :src="record.other_accounts_file" width="52" height="52" />
                <a-image v-if="record.property_file" :src="record.property_file" width="52" height="52" />
                <a-image v-if="record.bank_deposit_file" :src="record.bank_deposit_file" width="52" height="52" />
                <a-image v-if="record.residence_file" :src="record.residence_file" width="52" height="52" />
              </a-space>
            </template>
          </a-table-column>
          <a-table-column title="提交IP" data-index="submit_ip" :width="150" />
          <a-table-column title="提交时间" data-index="submitted_at" :width="180" />
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import riskAssessmentApi from '@/api/setting/survey/riskAssessment'

const loading = ref(false)
const list = ref([])
const query = reactive({
  response_no: '',
  user_id: '',
})
const pagination = reactive({
  current: 1,
  pageSize: 20,
  total: 0,
})

const buildParams = () => ({
  page: pagination.current,
  pageSize: pagination.pageSize,
  response_no: query.response_no || undefined,
  user_id: query.user_id ? Number(query.user_id) : undefined,
})

const loadData = async () => {
  loading.value = true
  const res = await riskAssessmentApi.getList(buildParams())
  loading.value = false

  const data = res?.data || {}
  list.value = data.items || []
  pagination.total = data.pageInfo?.total || 0
}

const onPageChange = (page) => {
  pagination.current = page
  loadData()
}

const resetQuery = async () => {
  query.response_no = ''
  query.user_id = ''
  pagination.current = 1
  await loadData()
}

onMounted(() => {
  loadData()
})
</script>

<script>
export default { name: 'riskAssessment:index' }
</script>

<style scoped>
.risk-assessment-page :deep(.arco-image) {
  border-radius: 6px;
  overflow: hidden;
}
</style>
