<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <ma-crud :options="crud" :columns="columns" ref="crudRef" />
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import bankCard from '@/api/setting/bankCard'

const crudRef = ref()

const usFieldKeys = [
  'us_name',
  'us_account_number',
  'us_bank_name',
  'us_bank_address',
  'us_personal_address',
  'us_company_address',
  'us_routing_number',
  'us_swift_code',
  'us_currency',
]
const jpFieldKeys = [
  'jp_bank_name',
  'jp_account_number',
  'jp_branch_name',
  'jp_account_name',
  'jp_branch_number',
]
const caFieldKeys = [
  'ca_beneficiary_name',
  'ca_business_address',
  'ca_account_number',
  'ca_bank_name',
  'ca_swift_code',
  'ca_clearing_code',
  'ca_bank_address',
]
const twFieldKeys = [
  'tw_bank_name',
  'tw_bank_code',
  'tw_account_number',
  'tw_account_name',
  'tw_bank_branch',
]

const fieldGroupMap = {
  US: usFieldKeys,
  JP: jpFieldKeys,
  CA: caFieldKeys,
  TW: twFieldKeys,
}

const setTypeFieldVisibility = (type = 'US') => {
  const currentType = String(type || 'US').toUpperCase()
  const showKeys = new Set(fieldGroupMap[currentType] || usFieldKeys)
  const typeKeys = [...usFieldKeys, ...jpFieldKeys, ...caFieldKeys, ...twFieldKeys]

  columns.forEach((col) => {
    if (typeKeys.includes(col.dataIndex)) {
      const visible = showKeys.has(col.dataIndex)
      col.hide = true
      col.addDisplay = visible
      col.editDisplay = visible
    }
  })
}

const crud = reactive({
  id: 'setting_bank_card',
  api: bankCard.getList,
  showIndex: false,
  pageLayout: 'fixed',
  rowSelection: { showCheckedAll: true },
  operationColumn: true,
  operationWidth: 200,
  add: {
    show: true,
    api: bankCard.save,
  },
  edit: {
    show: true,
    api: bankCard.update,
  },
  delete: {
    show: true,
    api: bankCard.deletes,
  },
  formOption: {
    viewType: 'drawer',
    width: 620,
  },
  beforeAdd: (formData) => {
    formData.account_type = formData.account_type || 'US'
    setTypeFieldVisibility(formData.account_type)
    return formData
  },
  beforeOpenEdit: (record) => {
    setTypeFieldVisibility(record.account_type || 'US')
    return record
  },
})

const columns = reactive([
  { title: 'ID', dataIndex: 'id', width: 80, addDisplay: false, editDisplay: false },
  {
    title: '用户ID',
    dataIndex: 'user_id',
    formType: 'input-number',
    search: true,
    commonRules: [{ required: true, message: '请输入用户ID' }],
  },
  { title: '用户检索', dataIndex: 'keyword', search: true, hide: true, addDisplay: false, editDisplay: false },
  { title: '用户昵称', dataIndex: 'user_nickname', addDisplay: false, editDisplay: false, minWidth: 120 },
  {
    title: '卡账号类型',
    dataIndex: 'account_type',
    minWidth: 120,
    addDisplay: false,
    editDisplay: false,
    dict: {
      data: [
        { label: 'US', value: 'US' },
        { label: 'JP', value: 'JP' },
        { label: 'CA', value: 'CA' },
        { label: 'TW', value: 'TW' },
      ],
      translation: true,
    },
  },
  { title: '持卡人', dataIndex: 'name', hide: true, commonRules: [{ required: true, message: '请输入持卡人' }] },
  { title: '银行卡号', dataIndex: 'account', search: true, commonRules: [{ required: true, message: '请输入银行卡号' }], minWidth: 180 },
  { title: '银行名称', dataIndex: 'bank', search: true, commonRules: [{ required: true, message: '请输入银行名称' }], minWidth: 140 },
  { title: '路由编码', dataIndex: 'subbranch', minWidth: 150 },

  {
    title: '账户类型',
    dataIndex: 'account_type',
    hide: true,
    formType: 'select',
    dict: {
      data: [
        { label: 'US', value: 'US' },
        { label: 'JP', value: 'JP' },
        { label: 'CA', value: 'CA' },
        { label: 'TW', value: 'TW' },
      ],
    },
    addDefaultValue: 'US',
  },

  { title: 'US-姓名', dataIndex: 'us_name', hide: true },
  { title: 'US-账号', dataIndex: 'us_account_number', hide: true },
  { title: 'US-银行名', dataIndex: 'us_bank_name', hide: true },
  { title: 'US-银行地址', dataIndex: 'us_bank_address', hide: true },
  { title: 'US-个人地址', dataIndex: 'us_personal_address', hide: true },
  { title: 'US-公司地址', dataIndex: 'us_company_address', hide: true },
  { title: 'US-路由号', dataIndex: 'us_routing_number', hide: true },
  { title: 'US-SWIFT', dataIndex: 'us_swift_code', hide: true },
  { title: 'US-币种', dataIndex: 'us_currency', hide: true },

  { title: 'JP-银行名', dataIndex: 'jp_bank_name', hide: true },
  { title: 'JP-账号', dataIndex: 'jp_account_number', hide: true },
  { title: 'JP-支店名', dataIndex: 'jp_branch_name', hide: true },
  { title: 'JP-账户名义', dataIndex: 'jp_account_name', hide: true },
  { title: 'JP-支店番号', dataIndex: 'jp_branch_number', hide: true },

  { title: 'CA-受益人', dataIndex: 'ca_beneficiary_name', hide: true },
  { title: 'CA-商业地址', dataIndex: 'ca_business_address', hide: true },
  { title: 'CA-账号', dataIndex: 'ca_account_number', hide: true },
  { title: 'CA-银行名', dataIndex: 'ca_bank_name', hide: true },
  { title: 'CA-SWIFT', dataIndex: 'ca_swift_code', hide: true },
  { title: 'CA-清算码', dataIndex: 'ca_clearing_code', hide: true },
  { title: 'CA-银行地址', dataIndex: 'ca_bank_address', hide: true },

  { title: 'TW-银行名', dataIndex: 'tw_bank_name', hide: true },
  { title: 'TW-银行代码', dataIndex: 'tw_bank_code', hide: true },
  { title: 'TW-账号', dataIndex: 'tw_account_number', hide: true },
  { title: 'TW-账户名', dataIndex: 'tw_account_name', hide: true },
  { title: 'TW-分行', dataIndex: 'tw_bank_branch', hide: true },
])

setTypeFieldVisibility('US')
</script>

<script>
export default { name: 'BankCard:index' }
</script>
