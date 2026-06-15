<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <ma-crud :options="crud" :columns="columns" ref="crudRef">
      <template #tableBeforeButtons>
              <a-space>{{$t('order.t93')}}</a-space>
      </template>
      <template #updated_at="{ record }">
          <span v-if="record.type == 1 && Number(record.status) === 1">
                    {{$t('order.t94')}} <a-switch v-model="record.status" :checked-value="2" :unchecked-value="1"
                                   @change="changeStatus($event, record.id)"/>
                </span>
        <span v-else-if="Number(record.status) === 1">
                    {{$t('order.t95')}} <a-switch v-model="record.status" :checked-value="1" unchecked-value="2"
                                   @change="changeStatus($event, record.id)"/>
                </span>
      </template>
      <template #operationBeforeExtend="{ record }">
        <a-upload
          v-if="Number(record.type) === 2"
          :show-file-list="false"
          accept=".jpg,.jpeg,.png,.gif,.webp"
          :disabled="hasVoucher(record)"
          :custom-request="(options) => handleVoucherUpload(options, record)"
        >
          <template #upload-button>
            <a-link :disabled="hasVoucher(record)">付款截图</a-link>
          </template>
        </a-upload>
        <a-divider v-if="Number(record.type) === 2" direction="vertical" />
        <a-link :disabled="isMatchDisabled(record)" @click="openMatch(record)">匹配</a-link>
        <a-divider direction="vertical" />
        <a-link @click="changeStatus(3, record.id)">取消</a-link>
      </template>
      <template #payment_id="{ record }">
        <template v-if="record.payment">
            {{$t('order.t96')}}：{{ record.payment.name }}<br/>
          <div v-if="record.payment.type == 3">
              {{$t('order.t97')}}： {{ record.payment.account }}<br/>
              {{$t('order.t98')}}： {{ record.payment.bank }}<br/>
              {{$t('order.t99')}}： {{ record.payment.subbranch }}
          </div>
          <div v-else>
              {{$t('order.t100')}}： {{ record.payment.account }}<br/>
            {{ record.payment.type == 1 ? $t('order.t101') : $t('order.t102') }}二维码:
            <a-image width="100" :src="record.payment.qrcode"/>
          </div>
        </template>

      </template>
      <template #pay_voucher_url="{ record }">
        <a-image
          v-if="record.pay_voucher_url"
          width="56"
          height="56"
          fit="cover"
          :src="record.pay_voucher_url"
        />
        <span v-else>-</span>
      </template>
    </ma-crud>
    <a-modal :visible="visible" @ok="setStatus" @cancel="visible = false; crudRef.refresh()" :closable=false>
        {{$t('order.t103')}}{{ title }}？
    </a-modal>

    <a-modal
      :visible="matchVisible"
      title="匹配商户"
      @ok="submitMatch"
      @cancel="matchVisible = false"
      :ok-button-props="{ disabled: !selectedMerchantId }"
    >
      <a-select
        v-model="selectedMerchantId"
        :options="merchantOptions"
        :loading="merchantLoading"
        placeholder="请选择商户（merchant_name）"
        allow-search
      />
    </a-modal>
  </div>
</template>

<script setup>
import {ref, reactive} from 'vue'
import merchantOrder from '@/api/setting/orders/merchantOrder'
import merchantApi from '@/api/setting/merchant'
import {Message} from '@arco-design/web-vue'
import {useI18n} from "vue-i18n";
const{t}=useI18n()
const visible = ref(false);
const crudRef = ref()
const currentId = ref()
const currentStatus = ref()
const title = ref()
const matchVisible = ref(false)
const matchOrderId = ref(0)
const selectedMerchantId = ref()
const merchantOptions = ref([])
const merchantLoading = ref(false)
const status = ref([
  {label: t('order.t104'), value: 0},
  {label: t('order.t105'), value: 1},
  {label: t('order.t106'), value: 2},
  {label: t('order.t107'), value: 3},
  {label: '等待买家支付', value: 4},
  {label: '等待买家收款', value: 5},
])
const isMatchDisabled = (record) => {
  const s = Number(record?.status || 0)
  const matchedMerchantId = Number(record?.matched_merchant_id || 0)
  return matchedMerchantId > 0 || s === 4 || s === 5
}
const hasVoucher = (record) => String(record?.pay_voucher_url || '').trim() !== ''

const handleVoucherUpload = async (options, record) => {
  try {
    if (hasVoucher(record)) return
    const file = options?.fileItem?.file
    if (!file) {
      throw new Error('请选择图片文件')
    }

    const saveRes = await merchantOrder.uploadVoucherFile(Number(record?.id || 0), file)
    if (!saveRes?.success) {
      throw new Error(saveRes?.message || '保存截图失败')
    }

    Message.success('付款截图上传成功')
    crudRef.value.refresh()
    options?.onSuccess?.(saveRes)
  } catch (e) {
    Message.error(e?.message || '付款截图上传失败')
    options?.onError?.(e)
  }
}

const changeStatus = (value, id) => {
  if (value == 1) {
    title.value = t('order.t95')
  }
  if (value == 2) {
    title.value = t('order.t94')
  }
  if (value == 3) {
    title.value = t('order.t107')
  }
  visible.value = true
  currentId.value = id
  currentStatus.value = value
}
const setStatus = async () => {
  const response = await merchantOrder.setStatus({id: currentId.value, status: currentStatus.value})
  if (response.success) {
    Message.success(response.message)
  }
  crudRef.value.refresh()
  visible.value = false
}

const loadMerchantOptions = async () => {
  if (merchantOptions.value.length > 0) return
  merchantLoading.value = true
  try {
    const res = await merchantApi.getList({ pageSize: 999 })
    const items = Array.isArray(res?.data?.items) ? res.data.items : []
    merchantOptions.value = items.map(item => ({
      label: item?.merchant_name || `商户#${item?.id || ''}`,
      value: Number(item?.id || 0),
    })).filter(item => item.value > 0)
  } finally {
    merchantLoading.value = false
  }
}

const openMatch = async (record) => {
  if (isMatchDisabled(record)) return
  matchOrderId.value = Number(record?.id || 0)
  selectedMerchantId.value = Number(record?.matched_merchant_id || 0) || undefined
  matchVisible.value = true
  await loadMerchantOptions()
}

const submitMatch = async () => {
  if (!matchOrderId.value || !selectedMerchantId.value) {
    Message.warning('请选择商户')
    return
  }
  const res = await merchantOrder.matchMerchant({
    id: matchOrderId.value,
    matched_merchant_id: Number(selectedMerchantId.value),
  })
  if (res?.success) {
    Message.success('匹配成功')
    matchVisible.value = false
    crudRef.value.refresh()
  }
}


const crud = reactive({
  api: merchantOrder.getList,
  recycleApi: merchantOrder.getRecycleList,
  showIndex: false,
  pageLayout: 'fixed',
  operationColumn: true,
})

const columns = reactive([
  // { title: '用户', dataIndex: 'user', addDisplay: false, editDisplay: false, search: true, hide: true, searchPlaceholder: '请输入昵称/手机号/邮箱' },
  // { title: '时间', dataIndex: 'date', formType: 'range', addDisplay: false, editDisplay: false, search: true, hide: true },

  {title: t('order.t108'), dataIndex: 'id', addDisplay: false, editDisplay: false, width: 80},
  {title: t('order.t70'), dataIndex: 'user_id', addDisplay: false, editDisplay: false},
  {
    title: t('order.t09'), dataIndex: 'currency_id', formType: 'select', addDisplay: false, editDisplay: false, search: true,
    dict: {url: 'financingProduct/currency', translation: true}
  },
  {
    title: t('order.t110'), dataIndex: 't_type', formType: 'select', addDisplay: false, editDisplay: false,
    dict: {
      data: [{label: t('order.t101'), value: '1'}, {label: t('order.t111'), value: '2'}, {label: t('order.t112'), value: '3'}],
      translation: true
    }
  },
  {
    title: t('order.t114'), dataIndex: 'type', formType: 'select', addDisplay: false, editDisplay: false,
    dict: {
      data: [{label: t('order.t115'), value: '1'}, {label: t('order.t116'), value: '2'}],
      translation: true
    }
  },
  {
    title: t('order.t117'), dataIndex: 'status', formType: 'select', addDisplay: false,
    dict: {
      data: status.value,
      translation: true
    }
  },
  {title: t('order.t119'), dataIndex: 't_amount', addDisplay: false, editDisplay: false,},
  {title: '付款截图', dataIndex: 'pay_voucher_url', addDisplay: false, editDisplay: false, width: 110},
  {title: t('order.t122'), dataIndex: 'created_at', addDisplay: false, editDisplay: false, width: 180,},
  {title: t('order.t118'), dataIndex: 'updated_at', addDisplay: false, editDisplay: false, width: 120},

])
const tm = ref()
// onMounted(() => {
//     tm.value = setInterval(() => {
//         crudRef.value.refresh()
//     }, 5000);

// })
// onUnmounted(() => {
//     clearTimeout(tm.value)
// })
</script>

<script>
export default {name: 'orders:merchantOrder'}
</script>
