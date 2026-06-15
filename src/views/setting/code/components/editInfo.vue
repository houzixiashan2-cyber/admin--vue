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
  <a-modal v-model:visible="visible" :on-before-ok="save" fullscreen unmount-on-close>
    <template #title>{{$t('setting.t14')}} - {{ record?.table_comment }}</template>

    <a-spin :loading="loading" :tip="$t('setting.t15')" class="w-full">
      <a-form :model="form" ref="formRef">
        <a-tabs v-model:active-key="activeTab">
          <a-tab-pane :title="$t('setting.t17')" key="base_config">

              <a-divider orientation="left">{{$t('setting.t16')}}</a-divider>
              
              <a-row :gutter="24">
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item :label="$t('setting.t18')" field="table_name" label-col-flex="auto" :label-col-style="{ width: '100px' }">
                    <a-input v-model="form.table_name" disabled />
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    label="表描述"
                    field="table_comment"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :rules="[{ required: true, message: $t('setting.t19')}]"
                  >
                    <a-input v-model="form.table_comment" />
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="24" :xl="24">
                  <a-form-item :label="$t('setting.t20')" field="remark" label-col-flex="auto" :label-col-style="{ width: '94px' }">
                    <a-textarea v-model="form.remark" />
                  </a-form-item>
                </a-col>
              </a-row>

              <a-divider orientation="left">{{$t('setting.t21')}}</a-divider>

              <a-row :gutter="24">
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    :label="$t('setting.t22')"
                    field="module_name"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :rules="[{ required: true, message: $t('setting.t23') }]"
                    :extra="$t('setting.t24')"
                  >
                    <a-select
                      style="width: 100%"
                      v-model="form.module_name"
                      allow-clear
                      allow-search
                      :placeholder="$t('setting.t25')"
                    >
                      <a-option
                        class="w-full"
                        v-for="(item, index) in modules"
                        :label="item.name"
                        :value="item.name"
                        :key="index"
                      >
                        <div class="flex justify-between w-full">
                          <span>{{ item.name }}</span>
                          <span>{{ item.label }}</span>
                        </div>
                      </a-option>
                    </a-select>
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    :label="$t('setting.t26')"
                    field="belong_menu_id"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    extra="$t('setting.t27')"
                  >
                    <a-cascader
                      v-model="form.belong_menu_id"
                      :options="menus"
                      expand-trigger="hover"
                      :style="{width:'100%'}"
                      :placeholder="$t('setting.t28')"
                      allow-search
                      allow-clear
                      check-strictly
                    />
                  </a-form-item>
                </a-col>
              </a-row>
              <a-row :gutter="24">
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    :label="$t('setting.t29')"
                    field="type"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :extra="$t('setting.t30')"
                  >
                    <a-select
                      style="width: 100%"
                      v-model="form.type"
                      :options="[{ label: $t('setting.t31'), value: 'single' }, { label:$t('setting.t32'), value:'tree' }]"
                      allow-clear
                      allow-search
                      :placeholder="$t('setting.t33')"
                    />
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    label="$t('setting.t34')"
                    field="menu_name"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :rules="[{ required: true, message: $t('setting.t35') }]"
                    :extra="$t('setting.t36')"
                  >
                    <a-input allow-clear v-model="form.menu_name" :placeholder="$t('setting.t37')" />
                  </a-form-item>
                </a-col>
              </a-row>
              <a-row :gutter="24">
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    :label="$t('setting.t38')"
                    field="package_name"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :extra="$t('setting.t39')"
                  >
                    <a-input allow-clear v-model="form.package_name" :placeholder="$t('setting.t40')" />
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    :label="$t('setting.t41')"
                    field="generate_type"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :rules="[{ required: true, message: $t('setting.t42') }]"
                    :extra="$t('setting.t43')"
                  >
                    <a-radio-group v-model:model-value="form.generate_type" type="button">
                      <a-radio :value="1">{{$t('setting.t44')}}</a-radio>
                      <a-radio :value="2">{{$t('setting.t45')}}</a-radio>
                    </a-radio-group>
                  </a-form-item>
                </a-col>
              </a-row>
              <a-row :gutter="24">
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    :label="$t('setting.t46')"
                    field="component_type"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :extra="$t('setting.t47')"
                  >
                    <a-radio-group v-model:model-value="form.component_type" type="button">
                      <a-radio :value="1">{{$t('setting.t48')}}</a-radio>
                      <a-radio :value="2">{{$t('setting.t49')}}</a-radio>
                      <a-radio :value="3">{{$t('setting.t50')}}</a-radio>
                    </a-radio-group>
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    :label="$t('setting.t51')"
                    field="build_menu"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :rules="[{ required: true, message: $t('setting.t52') }]"
                    :extra="$t('setting.t53')"
                  >
                    <a-radio-group v-model:model-value="form.build_menu" type="button">
                      <a-radio :value="1">{{$t('setting.t54')}}</a-radio>
                      <a-radio :value="2">{{$t('setting.t55')}}</a-radio>
                    </a-radio-group>
                  </a-form-item>
                </a-col>
              </a-row>
              <div v-if="form.type === 'tree'">
                <a-divider orientation="left">{{$t('setting.t56')}}</a-divider>
                <a-row :gutter="24">
                  <a-col :xs="24" :md="8" :xl="8">
                    <a-form-item
                      :label="$t('setting.t57')"
                      field="tree_id"
                      label-col-flex="auto"
                      :label-col-style="{ width: '100px' }"
                      :extra="$t('setting.t58')"
                    >
                      <a-select
                        style="width: 100%"
                        v-model="formOptions.tree_id"
                        allow-clear
                        allow-search
                        :placeholder="$t('setting.t59')"
                      >
                        <a-option
                          class="w-full"
                          v-for="(item, index) in form.columns"
                          :label="item.column_name + ' - ' + item.column_comment"
                          :value="item.column_name"
                          :key="index"
                        >
                          <div class="flex justify-between w-full">
                            <span>{{ item.column_name }}</span>
                            <span>{{ item.column_comment }}</span>
                          </div>
                        </a-option>
                      </a-select>
                    </a-form-item>
                  </a-col>
                  <a-col :xs="24" :md="8" :xl="8">
                    <a-form-item
                      label="树父ID"
                      field="tree_parent_id"
                      label-col-flex="auto"
                      :label-col-style="{ width: '100px' }"
                      :extra="$t('setting.t60')"
                    >
                      <a-select
                        style="width: 100%"
                        v-model="formOptions.tree_parent_id"
                        allow-clear
                        allow-search
                        :placeholder="$t('setting.t61')"
                      >
                        <a-option
                          class="w-full"
                          v-for="(item, index) in form.columns"
                          :label="item.column_name + ' - ' + item.column_comment"
                          :value="item.column_name"
                          :key="index"
                        >
                          <div class="flex justify-between w-full">
                            <span>{{ item.column_name }}</span>
                            <span>{{ item.column_comment }}</span>
                          </div>
                        </a-option>
                      </a-select>
                    </a-form-item>
                  </a-col>
                  <a-col :xs="24" :md="8" :xl="8">
                    <a-form-item
                      :label="$t('setting.t62')"
                      field="tree_name"
                      label-col-flex="auto"
                      :label-col-style="{ width: '100px' }"
                      :extra="$t('setting.t63')"
                    >
                      <a-select
                        style="width: 100%"
                        v-model="formOptions.tree_name"
                        allow-clear
                        allow-search
                        :placeholder="$t('setting.t64')"
                      >
                        <a-option
                          class="w-full"
                          v-for="(item, index) in form.columns"
                          :label="item.column_name + ' - ' + item.column_comment"
                          :value="item.column_name"
                          :key="index"
                        >
                          <div class="flex justify-between w-full">
                            <span>{{ item.column_name }}</span>
                            <span>{{ item.column_comment }}</span>
                          </div>
                        </a-option>
                      </a-select>
                    </a-form-item>
                  </a-col>
                </a-row>
              </div>
              <div v-if="form.component_type === 3">
                <a-divider orientation="left">{{$t('setting.t65')}}</a-divider>
                <a-row :gutter="24">
                  <a-col :xs="24" :md="8" :xl="8">
                    <a-form-item
                        label="标签页ID"
                        field="tag_id"
                        label-col-flex="auto"
                        :label-col-style="{ width: '100px' }"
                        :extra="$t('setting.t66')"
                    >
                      <a-input v-model="formOptions.tag_id" :placeholder="$t('setting.t67')" ></a-input>
                    </a-form-item>
                  </a-col>
                  <a-col :xs="24" :md="8" :xl="8">
                    <a-form-item
                        :label="$t('setting.t69')"
                        field="tag_name"
                        label-col-flex="auto"
                        :label-col-style="{ width: '100px' }"
                        :extra="$t('setting.t68')"
                    >
                      <a-input v-model="formOptions.tag_name" :placeholder="$t('setting.t70')"></a-input>
                    </a-form-item>
                  </a-col>
                  <a-col :xs="24" :md="8" :xl="8">
                    <a-form-item
                        :label="$t('setting.t71')"
                        field="tag_view_name"
                        label-col-flex="auto"
                        :label-col-style="{ width: '120px' }"
                        :extra="$t('setting.t72')"
                    >
                      <a-select
                          style="width: 100%"
                          v-model="formOptions.tag_view_name"
                          allow-clear
                          allow-search
                          :placeholder="$t('setting.t73')"
                      >
                        <a-option
                            class="w-full"
                            v-for="(item, index) in form.columns"
                            :label="item.column_name + ' - ' + item.column_comment"
                            :value="item.column_name"
                            :key="index"
                        >
                          <div class="flex justify-between w-full">
                            <span>{{ item.column_name }}</span>
                            <span>{{ item.column_comment }}</span>
                          </div>
                        </a-option>
                      </a-select>
                    </a-form-item>
                  </a-col>
                </a-row>
              </div>

          </a-tab-pane>
          <a-tab-pane title="字段配置" key="field_config">
            <a-alert title="提示">
              {{$t('setting.t74')}}
              <a-tag color="#168cff">casts</a-tag>
              {{$t('setting.t75')}} <a-tag color="#168cff">array</a-tag> {{$t('setting.t76')}}
              <p>{{$t('setting.t77')}}</p>
            </a-alert>
            <a-table
              :data="form.columns"
              :columns="vars.columns"
              :pagination="false"
              class="mt-3"
            >
              <template #sort="{ rowIndex }"><a-input-number v-model="form.columns[rowIndex].sort" /></template>
              <template #columnComment="{ rowIndex }"><a-input v-model="form.columns[rowIndex].column_comment" allow-clear /></template>
              <!-- 复选框 -->
              <template #isRequired="{ rowIndex }"><a-checkbox v-model="form.columns[rowIndex].is_required" /></template>
              <template #isInsert="{ rowIndex }"><a-checkbox v-model="form.columns[rowIndex].is_insert" /></template>
              <template #isEdit="{ rowIndex }"><a-checkbox v-model="form.columns[rowIndex].is_edit" /></template>
              <template #isList="{ rowIndex }"><a-checkbox v-model="form.columns[rowIndex].is_list" /></template>
              <template #isQuery="{ rowIndex }"><a-checkbox v-model="form.columns[rowIndex].is_query" /></template>
              <template #isSort="{ rowIndex }"><a-checkbox v-model="form.columns[rowIndex].is_sort" /></template>
              <!-- end -->
              <!-- 查询方式 -->
              <template #queryType="{ rowIndex }">
                <a-select v-model="form.columns[rowIndex].query_type" :options="vars.queryType" allow-clear></a-select>
              </template>
              <!-- 组件 -->
              <template #viewType="{ record, rowIndex }">
                <a-space>
                  <a-select v-model="form.columns[rowIndex].view_type" :style="{ width: '160px' }" :options="vars.viewComponent" allow-clear></a-select>
                  <a-link
                    v-if="! notNeedSettingComponents.includes(record.view_type)"
                    @click="settingComponentRef.open(record)"
                  >设置</a-link>
                </a-space>
              </template>
              <!-- 字典 -->
              <template #dictType="{ record, rowIndex }">
                <a-select
                  v-model="form.columns[rowIndex].dict_type"
                  :options="dicts"
                  allow-clear
                  :field-names="{ label: 'name', value: 'code' }"
                  :placeholder="$t('setting.t78')"
                  :disabled="! ['select', 'radio', 'checkbox', 'transfer'].includes(record.view_type)"
                ></a-select>
              </template>
              <!-- 允许角色 -->
              <template #allowRoles="{ rowIndex }">
                <a-select
                  v-model="form.columns[rowIndex].allow_roles"
                  multiple
                  :options="roles"
                  :max-tag-count="1"
                  allow-clear
                  :field-names="{ label: 'name', value: 'code' }"
                  :placeholder="$t('setting.t79')"
                ></a-select>
              </template>
            </a-table>
          </a-tab-pane>
          <a-tab-pane :title="$t('setting.t80')" key="menu_config">
            <a-alert :title="$t('setting.t81')">{{$t('setting.t82')}}</a-alert>
            <a-checkbox-group direction="vertical" v-model="form.generate_menus" class="mt-3" :default-value="form.generate_menus">
              <a-checkbox :value="menu.value" v-for="(menu, index) in vars.menuList" :key="index" >
                {{ menu.name + '　-　' + menu.comment}}
              </a-checkbox>
            </a-checkbox-group>
          </a-tab-pane>
          <a-tab-pane :title="$t('setting.t83')" key="relation_config">
            <a-alert :title="$t('setting.t81')">{{$t('setting.t84')}}</a-alert>
            <a-button @click="addRelation" type="primary" class="mt-3"><icon-plus /> {{$t('setting.t85')}}</a-button>
            <div v-for="(item, index) in formOptions.relations" :key="index">
              <a-divider orientation="left">
                {{ item.name ? item.name : $t('setting.t86') }}
                <a-link @click="delRelation(index)" class="ml-5"><icon-delete /> {{$t('setting.t87')}}</a-link>
              </a-divider>
              <a-row :gutter="24">
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    :label="$t('setting.t88')"
                    field="type"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :extra="$t('setting.t89')"
                  >
                    <a-select v-model="item.type" allow-clear allow-search :placeholder="$t('setting.t90')">
                      <a-option v-for="types in vars.realtionsType" :key="types.value" :value="types.value" :label="types.name" />
                    </a-select>
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    :label="$t('setting.t91')"
                    field="name"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :extra="$t('setting.t92')"
                  >
                    <a-input v-model="item.name" allow-clear :placeholder="$t('setting.t93')" />
                  </a-form-item>
                </a-col>
              </a-row>
              <a-row :gutter="24">
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    :label="$t('setting.t94')"
                    field="model"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :extra="$t('setting.t95')"
                  >
                    <a-select v-model="item.model" allow-clear allow-search :placeholder="$t('setting.t96')">
                      <a-option v-for="model in models" :key="model" :value="model" :label="model" />
                    </a-select>
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    :label="$t('setting.t97')"
                    field="localKey"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :extra="$t('setting.t98')"
                  >
                    <a-select
                      style="width: 100%"
                      v-model="item.localKey"
                      allow-clear
                      allow-search
                      :placeholder="$t('setting.t99')"
                    >
                      <a-option
                        class="w-full"
                        v-for="(item, index) in form.columns"
                        :label="item.column_name + ' - ' + item.column_comment"
                        :value="item.column_name"
                        :key="index"
                      >
                        <div class="flex justify-between w-full">
                          <span>{{ item.column_name }}</span>
                          <span>{{ item.column_comment }}</span>
                        </div>
                      </a-option>
                    </a-select>
                  </a-form-item>
                </a-col>
              </a-row>
              <a-row :gutter="24">
                <a-col :xs="24" :md="12" :xl="12" v-show="item.type === 'belongsToMany'">
                  <a-form-item
                    :label="$t('setting.t100')"
                    field="model"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :extra="$t('setting.t101')"
                  >
                    <a-select
                      style="width: 100%"
                      v-model="item.table"
                      allow-clear
                      allow-search
                      :placeholder="$t('setting.t102')"
                    >
                      <a-option
                        class="w-full"
                        v-for="table in tables"
                        :key="table.name"
                        :label="table.name + ' - ' + table.comment"
                        :value="table.name"
                      >
                        <div class="flex justify-between w-full">
                          <span>{{ table.name }}</span>
                          <span>{{ table.comment }}</span>
                        </div>
                      </a-option>
                    </a-select>
                  </a-form-item>
                </a-col>
                <a-col :xs="24" :md="12" :xl="12">
                  <a-form-item
                    :label="item.type === 'belongsToMany' ? $t('setting.t103') : $t('setting.t104')"
                    field="foreignKey"
                    label-col-flex="auto"
                    :label-col-style="{ width: '100px' }"
                    :extra="$t('setting.t105')"
                  >
                    <a-input
                      style="width: 100%"
                      v-model="item.foreignKey"
                      allow-clear
                      :placeholder="item.type === 'belongsToMany' ? $t('setting.t106') : $t('setting.t107')"
                    />
                  </a-form-item>
                </a-col>
              </a-row>
            </div>
          </a-tab-pane>
        </a-tabs>
      </a-form>
    </a-spin>
    <setting-component ref="settingComponentRef" @confrim="confrimSetting" />
  </a-modal>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { Message } from '@arco-design/web-vue'

// 接口导入
import generate from '@/api/setting/generate'
import dataMaintain from '@/api/system/dataMaintain'
import commonApi from '@/api/common'
import menuApi from '@/api/system/menu'
import roleApi from '@/api/system/role'
import { dictType } from '@/api/system/dict'

import SettingComponent from './settingComponent.vue'

// 导入变量
import * as vars from '../js/vars.js'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const record = ref({})
const loading = ref(true)
const visible = ref(false)
const activeTab = ref('base_config')
const settingComponentRef = ref()

const notNeedSettingComponents = ref([
  'text', 'password', 'textarea', 'formGroup', 'inputTag', 'mention', 'rate',
  'userInfo',
])

const form = ref({
  generate_menus: ['save', 'update' , 'read', 'delete' , 'recycle', 'changeStatus', 'numberOperation', 'import', 'export'],
  columns: [],
})

const formRef = ref()

const emit = defineEmits(['success'])

// form扩展组
const formOptions = ref({
  relations: []
})
// 菜单列表
const menus = ref([])
// 角色列表
const roles = ref([])
// 字典列表
const dicts = ref([])
// 模型列表
const models = ref([])
// 表列表
const tables = ref([])
// 模块信息
const modules = ref([])

const open = async (id) => {
  visible.value = true
  const response = await generate.readTable({ id })
  record.value = response.data
  init()
  loading.value = false
}

const confrimSetting = (name, value) => {
  form.value.columns.find((item, idx) => {
    if (item.column_name == name) {
      form.value.columns[idx].options = value
    }
  })
  Message.success(t('setting.t108'))
}

const save = async (done) => {
  const validResult = await formRef.value.validate()
  if (validResult) {
    for (let i in validResult) {
      Message.error(validResult[i].message)
    }
    return false
  }
  form.value.options = formOptions.value
  const response = await generate.update(form.value)
  response.success && Message.success(response.message)
  emit('success', true)
  done(true)
}

// 新增关联定义
const addRelation = () => {
  formOptions.value.relations.push({
    name: '', type: 'hasOne', model: '', foreignKey: '', localKey: '', table: ''
  })
}

// 删除关联定义
const delRelation = (idx) => formOptions.value.relations.splice(idx, 1)

const init = () => {
  // 设置form数据
  for (let name in record.value) {
    if (name === 'generate_menus') {
      form.value[name] = record.value[name] ? record.value[name].split(',') : []
    } else {
      form.value[name] = record.value[name]
    }
  }

  if (record.value.options && record.value.options.relations) {
    formOptions.value.relations = record.value.options.relations
  } else {
    formOptions.value.relations = []
  }

  if (record.value.component_type === 3) {
    formOptions.value.tag_id = record.value?.options?.tag_id ?? undefined
    formOptions.value.tag_name = record.value?.options?.tag_name ?? undefined
    formOptions.value.tag_view_name = record.value?.options?.tag_view_name ?? undefined
  }

  // 请求表字段
  generate.getTableColumns({ table_id: record.value.id }).then( res => {
    form.value.columns = []
    res.data.map(item => {
      item.is_required = item.is_required === 2
      item.is_insert = item.is_insert === 2
      item.is_edit = item.is_edit === 2
      item.is_list = item.is_list === 2
      item.is_query = item.is_query === 2
      item.is_sort = item.is_sort === 2
      form.value.columns.push(item)
    })
  })
  // 模块列表
  commonApi.getModuleList().then( res => modules.value = res.data )
  // 请求菜单列表
  menuApi.tree({ onlyMenu: true }).then( res => { 
    menus.value = res.data
    menus.value.unshift({ id: 0, value: 0, label: t('setting.t109') })
  })
  // 请求角色列表
  roleApi.getList().then( res => roles.value = res.data )
  // 请求所有模型
  generate.getModels().then( res => models.value = res.data )
  // 请求所有数据表
  dataMaintain.getPageList({ pageSize: 999 }).then( res => tables.value = res.data.items )
  // 请求所有字典类型
  dictType.getTypeList({ pageSize: 999 }).then( res => dicts.value = res.data.items )
}

defineExpose({ open })
</script>

<script>
export default { name: 'setting:code:update' }
</script>
<style scoped>
:deep(.arco-select-option-content) {
  width: 100%;
}
</style>