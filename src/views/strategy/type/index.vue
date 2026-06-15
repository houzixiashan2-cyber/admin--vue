<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <!-- CRUD 组件 -->
    <ma-crud :options="options" :columns="columns" ref="crudRef">
      <template #name="{ record }">
       {{record.name[0]['text']}}
      </template>
      <!-- 排序列 -->
      <template #sort="{ record }">
        <a-input-number :default-value="record.sort" mode="button" @change="numberOperation($event, record.id,'sort')"
                        :min="0"
                        :max="1000"/>
      </template>
      <!-- 图标列 -->
      <template #icon="{ record }">
        <a-image width="100" :src="record.icon"/>
      </template>
      <!-- 状态列 -->
      <template #show="{ record }">
        <a-switch :checked-value="1" unchecked-value="0" @change="switchStatus($event, record.id,'show')"
                  :default-checked="record.show == 1"/>
      </template>
    </ma-crud>
  </div>
</template>
<script setup>
import {ref, reactive} from 'vue'
import strategyType from '@/api/strategy/strategyType'
import {Message} from '@arco-design/web-vue'
import tool from '@/utils/tool'
import * as common from '@/utils/common'
import fixedParams from '@/utils/fixedParams'

const crudRef = ref()


const numberOperation = (newValue, id, numberName) => {
  strategyType.numberOperation({id, numberName, numberValue: newValue}).then(res => {
    res.success && Message.success(res.message)
  }).catch(e => {
    console.log(e)
  })
}

const switchStatus = (statusValue, id, statusName) => {
  strategyType.changeStatus({id, statusName, statusValue}).then(res => {
    res.success && Message.success(res.message)
  }).catch(e => {
    console.log(e)
  })
}


const options = reactive({
  id: 'strategy_type',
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
  api: strategyType.getList,
  add: {
    show: true,
    api: strategyType.save,
    auth: ['strategy:type:save']
  },
  edit: {
    show: true,
    api: strategyType.update,
    auth: ['strategy:type:update']
  },
  delete: {
    show: true,
    api: strategyType.deletes,
    auth: ['strategy:type:delete']
  }
})

const columns = reactive([
  {
    title: "ID",
    dataIndex: "id",
    formType: "input",
    addDisplay: false,
    editDisplay: false
  },
  {
    title: "等级",
    dataIndex: "level",
    formType: "select",
    dict: {
      data: [
        {
          label: "新手",
          value: "1"
        },
        {
          label: "进阶",
          value: "2"
        }
      ],
      translation: true
    }
  },
  {
    title: "页面路径",
    dataIndex: "path",
    formType: "input"
  },
  {
    title: "排序",
    dataIndex: "sort",
    formType: "input-number"
  },
  {
    title: "显示",
    dataIndex: "show",
    formType: "switch",
    checkedValue: "1",
    uncheckedValue: "0"
  },
  {
    title: "图标",
    dataIndex: "icon",
    formType: "upload"
  },
  {
    title: '名称', dataIndex: 'name', formType: 'children-form', type: 'group', emptyRow: 1, formList: [
      {
        title: '语言', dataIndex: 'lang', search: true, formType: 'select', width: 120,
        dict: {
          data: fixedParams.lang,
          translation: true
        },
        addDefaultValue: 'zh_CN',
      },
      {
        title: '内容',
        dataIndex: 'text',
        formType: 'textarea',
        autoSize: true,
        commonRules: [{required: true, message: '内容必填'}]
      },
    ]
  },
  {
    title: "简介", dataIndex: 'brief', formType: 'children-form', type: 'group', emptyRow: 1, hide: true, formList: [
      {
        title: '语言', dataIndex: 'lang', search: true, formType: 'select', width: 120,
        dict: {
          data: fixedParams.lang,
          translation: true
        },
        addDefaultValue: 'zh_CN',
      },
      {
        title: '内容',
        dataIndex: 'text',
        formType: 'textarea',
        autoSize: true,
        commonRules: [{required: true, message: '内容必填'}]
      },
    ]
  },
])
</script>
<script> export default {name: 'strategy:type'} </script>