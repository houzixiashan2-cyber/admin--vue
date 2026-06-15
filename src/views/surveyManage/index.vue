<template>
  <div class="ma-content-block p-4 survey-manage-page">
    <a-row :gutter="16" class="mb-4">
      <a-col :span="8">
        <a-card title="选择问卷" bordered>
          <a-space direction="vertical" fill>
            <a-select v-model="currentSurveyId" placeholder="请选择问卷" @change="handleSurveyChange">
              <a-option v-for="item in surveyList" :key="item.id" :value="item.id">
                {{ item.title }} ({{ item.survey_code }})
              </a-option>
            </a-select>
            <a-button type="primary" @click="openSurveyModal">新建问卷</a-button>
          </a-space>
        </a-card>
      </a-col>
      <a-col :span="16">
        <a-card title="快捷说明" bordered>
          <a-typography-paragraph class="mb-0">
            在当前页可直接添加题目和回答选项。单选/多选题至少添加一个回答选项。
          </a-typography-paragraph>
        </a-card>
      </a-col>
    </a-row>

    <a-card title="题目列表" bordered>
      <template #extra>
        <a-space>
          <a-button @click="loadQuestions" :disabled="!currentSurveyId">刷新</a-button>
          <a-button type="primary" @click="openQuestionModal" :disabled="!currentSurveyId">添加问题</a-button>
        </a-space>
      </template>

      <a-empty v-if="questionList.length === 0" description="暂无题目，请先添加问题" />

      <a-collapse v-else>
        <a-collapse-item v-for="item in questionList" :key="item.id" :header="`${item.question_code} - ${item.title}`">
          <a-space direction="vertical" fill>
            <div class="meta-line">
              题型：{{ questionTypeLabel(item.question_type) }}
              <a-divider direction="vertical" />
              必答：{{ item.is_required === 1 ? '是' : '否' }}
              <a-divider direction="vertical" />
              排序：{{ item.sort }}
            </div>

            <a-space wrap>
              <a-tag v-for="opt in item.options" :key="`${item.id}_${opt.option_code}`" color="arcoblue">
                {{ opt.option_code }}. {{ opt.content }}
              </a-tag>
            </a-space>

            <a-space>
              <a-button size="small" @click="openQuestionModal(item)">编辑</a-button>
              <a-popconfirm content="确认删除该题目吗？" @ok="removeQuestion(item)">
                <a-button size="small" status="danger">删除</a-button>
              </a-popconfirm>
            </a-space>
          </a-space>
        </a-collapse-item>
      </a-collapse>
    </a-card>

    <a-modal v-model:visible="surveyModalVisible" title="新建问卷" @ok="submitSurvey" :ok-loading="surveySubmitting">
      <a-form :model="surveyForm" layout="vertical">
        <a-form-item label="问卷标识">
          <a-input v-model="surveyForm.survey_code" placeholder="如：survey" />
        </a-form-item>
        <a-form-item label="问卷标题">
          <a-input v-model="surveyForm.title" placeholder="请输入问卷标题" />
        </a-form-item>
        <a-form-item label="简介">
          <a-input v-model="surveyForm.intro" placeholder="问卷简介（可选）" />
        </a-form-item>
      </a-form>
    </a-modal>

    <a-modal
      v-model:visible="questionModalVisible"
      :title="questionForm.id ? '编辑问题' : '添加问题'"
      @ok="submitQuestion"
      width="780px"
      :ok-loading="questionSubmitting"
    >
      <a-form :model="questionForm" layout="vertical">
        <a-row :gutter="12">
          <a-col :span="8">
            <a-form-item label="题目标识">
              <a-input v-model="questionForm.question_code" placeholder="如：q1" />
            </a-form-item>
          </a-col>
          <a-col :span="8">
            <a-form-item label="题型">
              <a-select v-model="questionForm.question_type">
                <a-option :value="1">单选</a-option>
                <a-option :value="2">多选</a-option>
                <a-option :value="3">文本</a-option>
                <a-option :value="4">评分</a-option>
              </a-select>
            </a-form-item>
          </a-col>
          <a-col :span="8">
            <a-form-item label="是否必答">
              <a-select v-model="questionForm.is_required">
                <a-option :value="1">是</a-option>
                <a-option :value="0">否</a-option>
              </a-select>
            </a-form-item>
          </a-col>
        </a-row>

        <a-form-item label="题目内容">
          <a-input v-model="questionForm.title" placeholder="请输入题目" />
        </a-form-item>

        <a-row :gutter="12" v-if="questionForm.question_type === 2">
          <a-col :span="12">
            <a-form-item label="最少选择">
              <a-input-number v-model="questionForm.min_select" :min="0" mode="button" style="width: 100%" />
            </a-form-item>
          </a-col>
          <a-col :span="12">
            <a-form-item label="最多选择(0不限)">
              <a-input-number v-model="questionForm.max_select" :min="0" mode="button" style="width: 100%" />
            </a-form-item>
          </a-col>
        </a-row>

        <a-form-item label="回答选项" v-if="questionForm.question_type !== 3">
          <a-space direction="vertical" fill>
            <div class="option-row" v-for="(opt, index) in questionForm.options" :key="`opt_${index}`">
              <a-row :gutter="8">
                <a-col :span="5">
                  <a-input v-model="opt.option_code" placeholder="A" />
                </a-col>
                <a-col :span="15">
                  <a-input v-model="opt.content" placeholder="回答内容" />
                </a-col>
                <a-col :span="4">
                  <a-button status="danger" @click="removeOption(index)">删除</a-button>
                </a-col>
              </a-row>
            </div>
            <a-button @click="addOption">添加回答</a-button>
          </a-space>
        </a-form-item>
      </a-form>
    </a-modal>
  </div>
</template>

<script setup>
import { onMounted, reactive, ref } from 'vue'
import { Message } from '@arco-design/web-vue'
import surveyApi from '@/api/setting/survey/survey'
import surveyQuestionApi from '@/api/setting/survey/surveyQuestion'

const surveyList = ref([])
const currentSurveyId = ref(undefined)
const questionList = ref([])

const surveyModalVisible = ref(false)
const surveySubmitting = ref(false)
const surveyForm = reactive({
  survey_code: 'survey',
  title: '',
  intro: '',
})

const questionModalVisible = ref(false)
const questionSubmitting = ref(false)
const questionForm = reactive({
  id: 0,
  survey_id: 0,
  question_code: '',
  title: '',
  question_type: 1,
  is_required: 1,
  min_select: 0,
  max_select: 0,
  options: [],
})

const resetQuestionForm = () => {
  questionForm.id = 0
  questionForm.survey_id = Number(currentSurveyId.value || 0)
  questionForm.question_code = ''
  questionForm.title = ''
  questionForm.question_type = 1
  questionForm.is_required = 1
  questionForm.min_select = 0
  questionForm.max_select = 0
  questionForm.options = [
    { option_code: 'A', content: '', score: 0, sort: 10, status: 1 },
  ]
}

const loadSurveyList = async () => {
  const res = await surveyApi.getList({ pageSize: 200, page: 1 })
  surveyList.value = res?.data?.items || []
  if (!currentSurveyId.value && surveyList.value.length > 0) {
    currentSurveyId.value = surveyList.value[0].id
  }
}

const loadQuestions = async () => {
  if (!currentSurveyId.value) {
    questionList.value = []
    return
  }
  const res = await surveyQuestionApi.getList({ survey_id: currentSurveyId.value })
  questionList.value = res?.data?.items || []
}

const handleSurveyChange = async () => {
  await loadQuestions()
}

const openSurveyModal = () => {
  surveyModalVisible.value = true
}

const submitSurvey = async () => {
  if (!surveyForm.survey_code.trim()) {
    Message.warning('请填写问卷标识')
    return false
  }
  if (!surveyForm.title.trim()) {
    Message.warning('请填写问卷标题')
    return false
  }

  surveySubmitting.value = true
  const res = await surveyApi.save({ ...surveyForm })
  surveySubmitting.value = false
  if (!res?.success) {
    return false
  }

  Message.success('问卷创建成功')
  surveyModalVisible.value = false
  await loadSurveyList()
  const created = surveyList.value.find((s) => s.survey_code === surveyForm.survey_code)
  if (created) {
    currentSurveyId.value = created.id
  }
  await loadQuestions()
  return true
}

const openQuestionModal = (row = null) => {
  if (!currentSurveyId.value) {
    Message.warning('请先创建或选择问卷')
    return
  }

  if (!row) {
    resetQuestionForm()
  } else {
    questionForm.id = Number(row.id)
    questionForm.survey_id = Number(currentSurveyId.value)
    questionForm.question_code = row.question_code
    questionForm.title = row.title
    questionForm.question_type = Number(row.question_type)
    questionForm.is_required = Number(row.is_required)
    questionForm.min_select = Number(row.min_select || 0)
    questionForm.max_select = Number(row.max_select || 0)
    questionForm.options = (row.options || []).map((opt, idx) => ({
      option_code: opt.option_code || String.fromCharCode(65 + idx),
      content: opt.content || '',
      score: Number(opt.score || 0),
      sort: Number(opt.sort || (idx + 1) * 10),
      status: Number(opt.status || 1),
    }))
    if (questionForm.options.length === 0 && questionForm.question_type !== 3) {
      questionForm.options = [{ option_code: 'A', content: '', score: 0, sort: 10, status: 1 }]
    }
  }

  questionModalVisible.value = true
}

const addOption = () => {
  const nextCode = String.fromCharCode(65 + questionForm.options.length)
  questionForm.options.push({ option_code: nextCode, content: '', score: 0, sort: (questionForm.options.length + 1) * 10, status: 1 })
}

const removeOption = (index) => {
  questionForm.options.splice(index, 1)
}

const submitQuestion = async () => {
  if (!questionForm.title.trim()) {
    Message.warning('请填写题目内容')
    return false
  }

  if (questionForm.question_type !== 3) {
    const validOptions = questionForm.options.filter((o) => o.content && o.content.trim())
    if (validOptions.length === 0) {
      Message.warning('请至少添加一个回答选项')
      return false
    }
  }

  questionSubmitting.value = true
  const payload = {
    survey_id: Number(currentSurveyId.value),
    question_code: questionForm.question_code,
    title: questionForm.title,
    question_type: Number(questionForm.question_type),
    is_required: Number(questionForm.is_required),
    min_select: Number(questionForm.min_select || 0),
    max_select: Number(questionForm.max_select || 0),
    options: questionForm.options,
  }

  const res = questionForm.id
    ? await surveyQuestionApi.update(questionForm.id, payload)
    : await surveyQuestionApi.save(payload)
  questionSubmitting.value = false
  if (!res?.success) {
    return false
  }

  Message.success(questionForm.id ? '题目更新成功' : '题目创建成功')
  questionModalVisible.value = false
  await loadQuestions()
  return true
}

const removeQuestion = async (row) => {
  const res = await surveyQuestionApi.deletes({ ids: [row.id] })
  if (res?.success) {
    Message.success('删除成功')
    await loadQuestions()
  }
}

const questionTypeLabel = (type) => {
  const map = { 1: '单选', 2: '多选', 3: '文本', 4: '评分' }
  return map[type] || '未知'
}

onMounted(async () => {
  await loadSurveyList()
  await loadQuestions()
})
</script>

<script>
export default { name: 'surveyManage:index' }
</script>

<style scoped>
.survey-manage-page .mb-4 {
  margin-bottom: 16px;
}

.survey-manage-page .mb-0 {
  margin-bottom: 0;
}

.survey-manage-page .meta-line {
  color: var(--color-text-2);
}

.survey-manage-page .option-row {
  width: 100%;
}
</style>
