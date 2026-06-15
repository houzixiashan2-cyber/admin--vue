<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <div class="w-full mx-auto">
            <!-- <div class="block lg:grid lg:grid-cols-4 lg:gap-1">
              <a-card style="height: 150px;border-radius: 20px" class="rounded-sm "
                :body-style="{ padding: 0, height: '150px', borderRadius: '20px' }" :bordered="false" hoverable>
                <div class="flex justify-between h-full" style="border-radius: 20px">
                  <div style="width: 50%;text-align: center">
                    <div style="margin-top: 15px">
                      <span style="font-size: 16px;font-weight: 500">总用户数</span>
                    </div>
                    <a-space size="large">
                      <div class="text-right">
                        <div style="font-size: 20px;font-weight: 500">26,573</div>
                      </div>
                    </a-space>
                    <div style="margin-top: 15px">
                      <span style="font-size: 16px;font-weight: 500">今日活跃</span>
                    </div>
                    <a-space size="large">
                      <div class="text-right">
                        <div style="font-size: 20px;font-weight: 500">26,573</div>
                      </div>
                    </a-space>
                  </div>
                  <div style="width: 50%;text-align: center">
                    <div style="margin-top: 15px">
                      <span style="font-size: 16px;font-weight: 500">交易用户</span>
                    </div>
                    <a-space size="large" class="mr-3">
                      <div class="text-right">
                        <div style="font-size: 20px;font-weight: 500">26,573</div>
                      </div>
                    </a-space>
                    <div style="margin-top: 15px">
                      <span style="font-size: 16px;font-weight: 500">活跃环比</span>
                    </div>
                    <a-space size="large" class="mr-3">
                      <div class="text-right">
                        <div style="font-size: 20px;font-weight: 500">66%</div>
                      </div>
                    </a-space>
                  </div>
                </div>
              </a-card>
              <a-card style="height: 150px;border-radius: 20px;background-color: #f8f8f8" class="rounded-sm "
                :body-style="{ padding: 0, height: '150px', borderRadius: '20px' }" :bordered="false" hoverable>
                <div class="flex justify-between h-full" style="border-radius: 20px">
                  <div style="width: 50%;text-align: center">
                    <div style="margin-top: 15px">
                      <span style="font-size: 16px;font-weight: 500">今日新增用户</span>
                    </div>
                    <a-space size="large">
                      <div class="text-right">
                        <div style="font-size: 20px;font-weight: 500">2131</div>
                      </div>
                    </a-space>
                    <div style="margin-top: 15px">
                      <span style="font-size: 16px;font-weight: 500">本月新增用户</span>
                    </div>
                    <a-space size="large">
                      <div class="text-right">
                        <div style="font-size: 20px;font-weight: 500">26,573</div>
                      </div>
                    </a-space>
                  </div>
                  <div style="width: 50%;text-align: center">
                    <div style="margin-top: 15px">
                      <span style="font-size: 16px;font-weight: 500">昨日新增用户</span>
                    </div>
                    <a-space size="large" class="mr-3">
                      <div class="text-right">
                        <div style="font-size: 20px;font-weight: 500">26,573</div>
                      </div>
                    </a-space>
                    <div style="margin-top: 15px">
                      <span style="font-size: 16px;font-weight: 500">活跃环比</span>
                    </div>
                    <a-space size="large" class="mr-3">
                      <div class="text-right">
                        <div style="font-size: 20px;font-weight: 500">66%</div>
                      </div>
                    </a-space>
                  </div>
                </div>
              </a-card>
            </div> -->

            <div style="margin-top: 15px">
                <ma-crud :options="options" :columns="columns" ref="crudRef">

                    <template #operationBeforeExtend="{ record }">
                        <a-link @click="openDetail(record)">
                            <icon-list/>
                            {{ $t('setting.t174') }}
                        </a-link>
                    </template>
                </ma-crud>
                <detail ref="userDetail"></detail>
            </div>
        </div>
        <!-- CRUD 组件 -->

    </div>
</template>
<script setup>
import {ref, reactive} from 'vue'
import userAccount from '@/api/setting/userAccount'
import Detail from './detail.vue'
import {useI18n} from "vue-i18n";

const {t} = useI18n();
const crudRef = ref()
const userDetail = ref()


const openDetail = async (row) => {
    userDetail.value.open(row)
}


const options = reactive({
    id: 'user_account',
    rowSelection: {
        showCheckedAll: true
    },
    pk: 'id',
    operationColumn: true,
    operationWidth: 160,
    formOption: {
        viewType: 'drawer',
        width: 600,
        tagId: '103',
        tagName: t('setting.t175'),
        titleDataIndex: 'username'
    },
    api: userAccount.getList,
    edit: {
        show: true,
        api: userAccount.update
    },
    delete: {
        show: true,
        api: userAccount.deletes
    }
})

const columns = reactive([
    {
        title: t('setting.t176'),
        dataIndex: "id",
        formType: "input",
        search: true,
        addDisplay: false,
        editDisplay: false,
        hide: false,
        sortable: {
            sortDirections:['ascend','descend'],
            sorter:true
        },
        commonRules: {
            required: true,
            message: t('setting.t177')
        }
    },
    {
        title: t('setting.t178'),
        dataIndex: "user",
        formType: "input",
        search: true,
        addDisplay: false,
        editDisplay: false,
        hide: true,
        searchPlaceholder: t('setting.t179')
    },
    {
        title: t('setting.t180'),
        dataIndex: "username",
        formType: "input",
        addDisplay: false
    },
    {
        title: t('setting.t181'),
        dataIndex: "role_id",
        addDisplay: false,
        editDisplay: true,
        formType: "select",
        dict: {
            data: [
                {
                    label: t('setting.t182'),
                    value: "0"
                },
                {
                    label: t('setting.t183'),
                    value: "1"
                },
            ],
            translation: true
        }
    },
    {
        title: t('setting.t184'),
        dataIndex: "nickname",
        formType: "input",
        addDisplay: false
    },
    {
        title: t('setting.t185'),
        dataIndex: "code",
        formType: "input",
        addDisplay: false
    },
    {
        title: t('setting.t186'),
        dataIndex: "phone",
        formType: "input",
        addDisplay: false
    },
    {
        title: t('setting.t187'),
        dataIndex: "auth",
        formType: "input",
        search: false,
        addDisplay: false
    },
    {
        title: t('setting.t188'),
        dataIndex: "email",
        formType: "input",
        addDisplay: false
    },
    {
        title: t('setting.t189'),
        dataIndex: "status",
        formType: "select",
        addDisplay: false,
        multiple: false,
        dict: {
            data: [
                {
                    label: t('setting.t190'),
                    value: "1"
                },
                {
                    label: t('setting.t191'),
                    value: "2"
                }
            ],
            translation: true
        }
    },
    {
        title: t('setting.t192'),
        dataIndex: "login_ip",
        formType: "input",
        addDisplay: false
    },
    {
        title: t('setting.t193'),
        dataIndex: "login_time",
        formType: "date",
        addDisplay: false,
        showTime: true
    },
    {
        title: t('setting.t194'),
        dataIndex: "remark",
        formType: "input",
        addDisplay: false
    },
    {
        title: t('setting.t195'),
        dataIndex: "created_at",
        formType: "date",
        addDisplay: false,
        editDisplay: false,
        showTime: true
    }
])
</script>
<script>
export default {name: 'setting:userAccount'} </script>