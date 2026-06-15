<template>
  <div class="ma-content-block p-4 survey-form-page">
    <a-card title="用户提交记录" bordered>
      <template #extra>
        <a-space>
          <a-input v-model="query.survey_code" placeholder="按问卷标识筛选" style="width: 200px" />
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
          <a-table-column title="ID" data-index="id" :width="90" />
          <a-table-column title="问卷编号" data-index="response_no" :width="200" />
          <a-table-column title="问卷" :width="220">
            <template #cell="{ record }">
              <div>{{ record.survey_title || '-' }}</div>
              <a-tag size="small">{{ record.survey_code }}</a-tag>
            </template>
          </a-table-column>
          <a-table-column title="用户ID" data-index="user_id" :width="100" />
          <a-table-column title="设备型号" :width="160">
            <template #cell="{ record }">
              <div>{{ record.submit_device_model || '-' }}</div>
              <a-tag size="small">{{ record.submit_device || '-' }}</a-tag>
            </template>
          </a-table-column>
          <a-table-column title="提交时间" data-index="submitted_at" :width="180" />
          <a-table-column title="提交IP" data-index="submit_ip" :width="140" />
          <a-table-column title="问卷详情" :width="420">
            <template #cell="{ record }">
              <a-space direction="vertical" fill>
                <div class="answer-line" v-for="(ans, idx) in record.answers" :key="`${record.id}_${idx}`">
                  <span class="q-title">{{ ans.question_code }}. {{ ans.question_title }}</span>
                  <span class="q-value" v-if="ans.answer_option_codes">{{ ans.answer_option_codes }}</span>
                  <span class="q-value" v-else>{{ ans.answer_text || '-' }}</span>
                </div>
              </a-space>
            </template>
          </a-table-column>
        </template>
      </a-table>
    </a-card>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import surveyFormApi from '@/api/setting/survey/surveyForm'

const loading = ref(false)
const list = ref([])
const query = reactive({
  survey_code: '',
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
  survey_code: query.survey_code || undefined,
  user_id: query.user_id ? Number(query.user_id) : undefined,
})

const loadData = async () => {
  loading.value = true
  const res = await surveyFormApi.getList(buildParams())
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
  query.survey_code = ''
  query.user_id = ''
  pagination.current = 1
  await loadData()
}

onMounted(() => {
  loadData()
})
</script>

<script>
export default { name: 'surveyForm:index' }
</script>

<style scoped>
.survey-form-page .answer-line {
  line-height: 1.5;
  color: var(--color-text-2);
}

.survey-form-page .q-title {
  font-weight: 600;
  margin-right: 6px;
}

.survey-form-page .q-value {
  color: var(--color-text-1);
}
</style>
