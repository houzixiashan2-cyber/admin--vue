<template>
  <a-modal v-model:visible="visible" fullscreen :footer="false">
    <template #title>{{$t('order.t01')}}-{{ titleText }}</template>

    <div class="ma-content-block lg:flex justify-between p-4">
      <ma-crud :options="options" :columns="columns" ref="crudRef">
        <template #operationBeforeExtend="{ record }">
          <a-link @click="prevkline(record)">
            <icon-list/>
            {{$t('setting.t334')}}
          </a-link>
          <a-link @click="clearkline(record)">
            <icon-list/>
            {{$t('setting.t335')}}
          </a-link>
        </template>

        <template #form-preset_start_at>
          <div class="start-time-box">
            <a-radio-group v-model="startTimeMode" type="button" @change="handleStartTimeModeChange">
              <a-radio value="custom">自定义时间</a-radio>
              <a-radio value="realtime">实时时间</a-radio>
            </a-radio-group>
            <a-date-picker
              v-if="startTimeMode === 'custom'"
              show-time
              format="YYYY-MM-DD HH:mm:ss"
              :model-value="customStartTime"
              style="width: 100%; margin-top: 10px"
              @change="handleCustomStartTimeChange"
            />
            <div v-else class="start-time-realtime-tip">无需选择时间，点击保存后立即生效</div>
          </div>
        </template>

        <template #form-system_preset>
          <div class="system-preset-box">
            <div class="system-preset-title">系统预设</div>
            <div class="system-preset-actions">
              <a-button
                v-for="item in durationButtons"
                :key="item.value"
                size="small"
                :type="activeDuration === item.value ? 'primary' : 'outline'"
                @click="applyPresetDuration(item.value)"
              >
                {{ item.label }}
              </a-button>
            </div>
            <div v-if="presetPreviewText" class="system-preset-preview">{{ presetPreviewText }}</div>
          </div>
        </template>

        <template #form-order_stop_price>
          <div class="order-stop-price-box">
            <div class="order-stop-price-title">
              实时爆仓价
              <span v-if="stopPriceRefreshing" class="order-stop-price-refreshing">刷新中</span>
            </div>
            <div v-if="stopPriceLoading && !hasStopPrice" class="order-stop-price-loading">加载中...</div>
            <div v-else-if="hasStopPrice" class="order-stop-price-content">
              <span class="order-stop-price-value">{{ formatStopPrice(stopPriceInfo.stop_price) }}</span>
              <span v-if="stopPriceInfo.symbol" class="order-stop-price-symbol">{{ stopPriceInfo.symbol }}</span>
              <span v-if="stopPriceInfo.current_price" class="order-stop-price-current">
                当前价 {{ formatStopPrice(stopPriceInfo.current_price) }}
              </span>
              <span v-if="stopPriceInfo.fetched_at" class="order-stop-price-time">
                更新于 {{ stopPriceInfo.fetched_at }}
              </span>
            </div>
            <div v-else class="order-stop-price-empty">{{ stopPriceEmptyText }}</div>
          </div>
        </template>

        <template #form-order_direction>
          <div class="order-direction-box">
            <span class="order-direction-label">方向</span>
            <a-tag :color="orderDirectionColor">{{ orderDirectionLabel }}</a-tag>
          </div>
        </template>
      </ma-crud>
      <kline-preview ref="preview"/>
    </div>
  </a-modal>
</template>

<script setup>
import { ref, reactive, computed, watch, onUnmounted } from 'vue'
import kline from '@/api/setting/orders/kline'
import KlinePreview from './klinePreview.vue'
import { Message } from '@arco-design/web-vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const crudRef = ref()
const preview = ref()
const activeDuration = ref(5)
const presetPreviewText = ref('')
const startTimeMode = ref('realtime')
const customStartTime = ref('')
const START_TIME_MODE = {
  CUSTOM: 'custom',
  REALTIME: 'realtime'
}
const stopPriceLoading = ref(false)
const stopPriceRefreshing = ref(false)
const stopPriceInfo = ref({})
let stopPriceTimer = null
let stopPriceFetching = false

const hasStopPrice = computed(() => {
  const price = stopPriceInfo.value?.stop_price
  return price !== undefined && price !== null && price !== ''
})

const durationOptions = [
  { label: '1分钟', value: 1 },
  { label: '5分钟', value: 5 },
  { label: '15分钟', value: 15 },
  { label: '30分钟', value: 30 },
  { label: '1小时', value: 60 }
]

const durationButtons = [
  { label: '1分', value: 1 },
  { label: '5分', value: 5 },
  { label: '15分', value: 15 },
  { label: '30分', value: 30 },
  { label: '1小时', value: 60 }
]

const titleText = computed(() => {
  const user = currentRow.value && currentRow.value.user
  const cm = currentRow.value && currentRow.value.cm
  const userPart = (user && (user.phone || user.email)) || ''
  const cmPart = formatMatchTitle(cm && cm.title)
  return (userPart || '') + '|' + (cmPart || '')
})

const formatMatchTitle = (title) => {
  if (!title) return ''
  if (typeof title === 'string') return title
  if (Array.isArray(title)) {
    const map = {}
    title.forEach((item) => {
      if (item?.lang) map[item.lang] = item.text
    })
    return map['zh_CN'] || map['zh-Hant'] || map['en'] || Object.values(map)[0] || ''
  }
  return ''
}

const pad2 = (num) => String(num).padStart(2, '0')

const formatDateTime = (input) => {
  const date = input instanceof Date ? input : new Date(input)
  if (Number.isNaN(date.getTime())) return ''
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())} ${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`
}

const formatNowDateTime = () => formatDateTime(new Date())

const parseDateTime = (value) => {
  if (!value) return null
  const date = value instanceof Date ? value : new Date(String(value).replace(/-/g, '/'))
  return Number.isNaN(date.getTime()) ? null : date
}

const getCrudForm = () => {
  const formRef = crudRef.value?.getFormData?.()
  return formRef?.value ?? formRef ?? null
}

const resolveDurationLabel = (minutes) => {
  const hit = durationOptions.find((item) => item.value === minutes)
  return hit ? hit.label : `${minutes}分钟`
}

const updatePresetPreview = (form) => {
  if (!form?.start_at || !form?.end_at) {
    presetPreviewText.value = ''
    return
  }
  presetPreviewText.value = `生效区间：${form.start_at} ~ ${form.end_at}（${resolveDurationLabel(Number(form.duration_minutes || 0))}）`
}

const isRealtimeStartMode = (form) => {
  const mode = form?.start_time_mode ?? startTimeMode.value
  return mode === START_TIME_MODE.REALTIME
}

const updatePresetPreviewForMode = (form) => {
  if (!form) return
  const minutes = Number(form.duration_minutes || activeDuration.value || 5)
  if (isRealtimeStartMode(form)) {
    presetPreviewText.value = `生效区间：提交后立即生效（${resolveDurationLabel(minutes)}）`
    return
  }
  updatePresetPreview(form)
}

const syncTimeRangeFields = (form, minutesInput, useSubmitTime = false) => {
  if (!form) return false
  const minutes = Number(minutesInput ?? form.duration_minutes)
  if (!minutes || minutes <= 0) {
    Message.error('请选择时段')
    return false
  }
  form.duration_minutes = minutes
  activeDuration.value = minutes

  if (isRealtimeStartMode(form) && !useSubmitTime) {
    form.start_at = ''
    form.end_at = ''
    updatePresetPreviewForMode(form)
    return true
  }

  if (isRealtimeStartMode(form) && useSubmitTime) {
    form.preset_start_at = formatNowDateTime()
  }

  const start = parseDateTime(form.preset_start_at)
  if (!start) {
    Message.error('请设置开始时间')
    return false
  }
  form.start_at = formatDateTime(start)
  form.end_at = formatDateTime(new Date(start.getTime() + minutes * 60 * 1000))
  updatePresetPreview(form)
  return true
}

const handleStartTimeModeChange = (mode) => {
  const form = getCrudForm()
  if (!form) return
  form.start_time_mode = mode
  if (mode === START_TIME_MODE.REALTIME) {
    form.preset_start_at = ''
    customStartTime.value = ''
    syncTimeRangeFields(form)
    return
  }
  if (!form.preset_start_at) {
    form.preset_start_at = formatNowDateTime()
  }
  customStartTime.value = form.preset_start_at
  syncTimeRangeFields(form)
}

const handleCustomStartTimeChange = (value, dateString) => {
  const form = getCrudForm()
  if (!form) return
  let next = dateString
  if (!next && value) {
    next = value instanceof Date ? formatDateTime(value) : value
  }
  if (!next) return
  form.preset_start_at = next
  customStartTime.value = next
  syncTimeRangeFields(form)
}

const applyPresetDuration = (minutes) => {
  const form = getCrudForm()
  if (!form) return
  if (!isRealtimeStartMode(form) && !form.preset_start_at) {
    form.preset_start_at = formatNowDateTime()
    customStartTime.value = form.preset_start_at
  }
  syncTimeRangeFields(form, minutes)
}

const inferDurationMinutes = (startAt, endAt) => {
  const start = parseDateTime(startAt)
  const end = parseDateTime(endAt)
  if (!start || !end) return 5
  const minutes = Math.round((end.getTime() - start.getTime()) / 60000)
  const allowed = durationOptions.map((item) => item.value)
  return allowed.includes(minutes) ? minutes : 5
}

const formatDurationLabel = (startAt, endAt) => {
  const minutes = inferDurationMinutes(startAt, endAt)
  return resolveDurationLabel(minutes)
}

const formatStopPrice = (price) => {
  const value = Number(price)
  if (!Number.isFinite(value)) return '--'
  const decimals = Number(stopPriceInfo.value?.decimals ?? 2)
  return value.toFixed(Math.max(0, decimals))
}

const stopPriceEmptyText = computed(() => {
  if (stopPriceInfo.value?.is_trading === false) {
    return '订单未持仓或已平仓，暂无爆仓价'
  }
  return '暂无爆仓价数据'
})

const formatOrderDirection = (direction) => {
  const val = Number(direction)
  if (val === 1) return '多'
  if (val === 2) return '空'
  return '--'
}

const orderDirectionLabel = computed(() => formatOrderDirection(currentRow.value?.direction))

const orderDirectionColor = computed(() => {
  const val = Number(currentRow.value?.direction)
  if (val === 1) return 'green'
  if (val === 2) return 'red'
  return 'gray'
})

const fetchOrderStopPrice = async (silent = false) => {
  const orderId = currentRow.value?.id
  if (!orderId || !visible.value || stopPriceFetching) return

  const showLoading = !silent && !hasStopPrice.value
  stopPriceFetching = true
  if (showLoading) {
    stopPriceLoading.value = true
  } else if (silent) {
    stopPriceRefreshing.value = true
  }

  try {
    const response = await kline.getStopPrice({ order_id: orderId })
    if (response?.success) {
      stopPriceInfo.value = {
        ...(response.data || {}),
        fetched_at: formatNowDateTime()
      }
    }
  } catch (error) {
    if (!silent) {
      console.warn('[kline] getStopPrice failed', error?.message || error)
    }
  } finally {
    stopPriceFetching = false
    stopPriceLoading.value = false
    stopPriceRefreshing.value = false
  }
}

const startStopPricePolling = () => {
  stopStopPricePolling()
  fetchOrderStopPrice(false)
  stopPriceTimer = setInterval(() => fetchOrderStopPrice(true), 3000)
}

const stopStopPricePolling = () => {
  if (stopPriceTimer) {
    clearInterval(stopPriceTimer)
    stopPriceTimer = null
  }
}

const applyOrderContext = (formData) => {
  if (!formData || !currentRow.value?.id) return formData
  formData.user_id = currentRow.value.user_id
  formData.currency_id = currentRow.value.currency_id
  formData.cm_id = currentRow.value.cm_id
  return formData
}

const prevkline = async (row) => {
  const symbol = currentRow.value?.currency?.symbol || ''
  const cmTitle = formatMatchTitle(currentRow.value?.cm?.title)
  row.title = `${symbol}|${cmTitle}`
  preview.value.open(row, currentRow.value?.id)
}

const clearkline = async (record) => {
  const response = await kline.clearkline({ id: record.id })
  if (response.success) {
    Message.success(response.message)
  }
}

const visible = ref(false)
const currentRow = ref({ cm: { title: '' }, user: {}, currency: {} })

const open = (row) => {
  currentRow.value = row
  visible.value = true
  presetPreviewText.value = ''
  crudRef.value?.requestData?.()
}

watch(visible, (val) => {
  if (val) {
    startStopPricePolling()
  } else {
    stopStopPricePolling()
    stopPriceInfo.value = {}
  }
})

onUnmounted(stopStopPricePolling)

const options = reactive({
  id: 'currency_kline',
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
  api: kline.getList,
  add: {
    show: true,
    api: kline.save
  },
  edit: {
    show: true,
    api: kline.update
  },
  delete: {
    show: true,
    api: kline.deletes
  },
  beforeRequest: (params) => {
    params.user_id = currentRow.value.user_id
  },
  beforeOpenAdd: () => {
    activeDuration.value = 5
    presetPreviewText.value = ''
    startTimeMode.value = START_TIME_MODE.REALTIME
    customStartTime.value = ''
    setTimeout(() => {
      const form = getCrudForm()
      if (form) {
        applyOrderContext(form)
        form.start_time_mode = START_TIME_MODE.REALTIME
        form.preset_start_at = ''
        if (!form.duration_minutes) form.duration_minutes = 5
        syncTimeRangeFields(form, form.duration_minutes)
      }
    }, 300)
    return true
  },
  beforeAdd: (formData) => {
    formData.start_time_mode = formData.start_time_mode || startTimeMode.value
    if (!syncTimeRangeFields(formData, undefined, true)) return false
    applyOrderContext(formData)
    delete formData.start_time_mode
    if (!formData.currency_id) {
      Message.error('当前订单缺少币种信息')
      return false
    }
    return formData
  },
  beforeEdit: (formData) => {
    formData.start_time_mode = formData.start_time_mode || startTimeMode.value
    if (!syncTimeRangeFields(formData, undefined, true)) return false
    applyOrderContext(formData)
    delete formData.start_time_mode
    return formData
  },
  beforeOpenEdit: (record) => {
    startTimeMode.value = START_TIME_MODE.CUSTOM
    record.start_time_mode = START_TIME_MODE.CUSTOM
    record.preset_start_at = record.start_at
    customStartTime.value = record.start_at
    record.duration_minutes = inferDurationMinutes(record.start_at, record.end_at)
    activeDuration.value = record.duration_minutes
    updatePresetPreview(record)
    return true
  }
})

const columns = reactive([
  { title: 'ID', dataIndex: 'id', addDisplay: false, editDisplay: false, width: 50, hide: false },
  { title: t('setting.250'), dataIndex: 'start_at', addDisplay: false, editDisplay: false, width: 170 },
  { title: t('setting.252'), dataIndex: 'end_at', addDisplay: false, editDisplay: false, width: 170 },
  {
    title: '预设时长',
    dataIndex: 'duration_label',
    addDisplay: false,
    editDisplay: false,
    width: 100,
    customRender: ({ record }) => formatDurationLabel(record.start_at, record.end_at)
  },
  {
    title: '方向',
    dataIndex: 'direction',
    addDisplay: false,
    editDisplay: false,
    width: 70,
    customRender: () => formatOrderDirection(currentRow.value?.direction)
  },
  {
    title: t('setting.336'),
    dataIndex: 'duration_minutes',
    formType: 'select',
    hide: true,
    addDefaultValue: 5,
    commonRules: [{ required: true, message: '请选择时段' }],
    dict: {
      data: durationOptions,
      translation: true
    },
    onChange: (val) => {
      const form = getCrudForm()
      if (form) syncTimeRangeFields(form, val)
    }
  },
  {
    title: '开始时间',
    dataIndex: 'preset_start_at',
    formType: 'input',
    hide: true
  },
  {
    title: '系统预设',
    dataIndex: 'system_preset',
    formType: 'input',
    hide: true
  },
  {
    title: '实时爆仓价',
    dataIndex: 'order_stop_price',
    formType: 'input',
    hide: true
  },
  {
    title: '方向',
    dataIndex: 'order_direction',
    formType: 'input',
    hide: true
  },
  { title: t('setting.337'), dataIndex: 'h', formType: 'input-number', min: 0, commonRules: [{ required: true, message: t('setting.340') }] },
  { title: t('setting.338'), dataIndex: 'l', formType: 'input-number', min: 0, commonRules: [{ required: true, message: t('setting.341') }] },
  {
    title: t('setting.263'),
    dataIndex: 'cm_id',
    formType: 'select',
    addDisplay: false,
    editDisplay: false,
    search: true,
    dict: { url: 'contract/cmd', translation: true }
  },
  {
    title: t('setting.128'),
    dataIndex: 'currency_id',
    formType: 'select',
    addDisplay: false,
    editDisplay: false,
    search: true,
    dict: { url: 'financingProduct/currency', translation: true },
    customRender: ({ record }) => currentRow.value?.currency?.symbol || record?.currency_id || '--'
  },
  {
    title: t('setting.157'),
    dataIndex: 'type',
    formType: 'select',
    addDefaultValue: 1,
    dict: {
      data: [
        { label: t('order.t89'), value: 1 },
        { label: t('order.t90'), value: 2 }
      ],
      translation: true
    }
  },
  {
    title: t('setting.345'),
    dataIndex: 'trend',
    formType: 'select',
    addDefaultValue: 1,
    dict: {
      data: [
        { label: t('setting.300'), value: 1 },
        { label: t('setting.301'), value: 2 }
      ],
      translation: true
    }
  }
])

defineExpose({ open })
</script>

<script>
export default { name: 'orders:kline' }
</script>

<style scoped>
.system-preset-box {
  width: 100%;
  padding: 12px;
  border: 1px dashed var(--color-border-2);
  border-radius: 6px;
  background: var(--color-fill-1);
}
.start-time-box {
  width: 100%;
}
.start-time-realtime-tip {
  margin-top: 10px;
  font-size: 12px;
  color: var(--color-text-3);
  line-height: 1.6;
}
.system-preset-title {
  margin-bottom: 10px;
  font-weight: 600;
  color: var(--color-text-1);
}
.system-preset-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.system-preset-preview {
  margin-top: 10px;
  font-size: 12px;
  color: var(--color-text-3);
  line-height: 1.6;
}
.order-stop-price-box {
  width: 100%;
  padding: 12px;
  border: 1px solid rgb(var(--danger-6));
  border-radius: 6px;
  background: rgb(var(--danger-1));
}
.order-stop-price-title {
  margin-bottom: 8px;
  font-weight: 600;
  color: rgb(var(--danger-6));
  display: flex;
  align-items: center;
  gap: 8px;
}
.order-stop-price-refreshing {
  font-size: 12px;
  font-weight: 400;
  color: var(--color-text-3);
}
.order-stop-price-loading,
.order-stop-price-empty {
  font-size: 13px;
  color: var(--color-text-3);
}
.order-stop-price-content {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 8px;
}
.order-stop-price-value {
  font-size: 22px;
  font-weight: 700;
  color: rgb(var(--danger-6));
  line-height: 1.2;
}
.order-stop-price-symbol {
  font-size: 14px;
  color: var(--color-text-2);
}
.order-stop-price-current,
.order-stop-price-time {
  font-size: 12px;
  color: var(--color-text-3);
}
.order-direction-box {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px 12px;
  border: 1px solid var(--color-border-2);
  border-radius: 6px;
  background: var(--color-fill-1);
}
.order-direction-label {
  font-weight: 600;
  color: var(--color-text-1);
}
</style>
