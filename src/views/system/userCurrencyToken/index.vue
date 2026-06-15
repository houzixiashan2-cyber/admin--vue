<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="options" :columns="columns" ref="crudRef">
            <template #private="{ record }">
                <a-link @click="openPrivate(record)">
                    <icon-storage />
                    查看
                </a-link>
            </template>
        </ma-crud>

        <ma-form-modal title="查看私钥" :column="Pcolumn" :submit="submit" ref="editInfoPanel" v-model="defaultForm">
        </ma-form-modal>

        <a-modal v-model:visible="visible" :footer="false">
            <template #title>解密后的私钥</template>
            <text>{{showPrivite}}</text>
        </a-modal>
    </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import userCurrencyToken from '@/api/system/userCurrencyToken'
import { Message } from '@arco-design/web-vue'
import tool from '@/utils/tool'
import * as common from '@/utils/common'
import MaFormModal from "@cps/ma-form-modal/index.vue";
import currency from "@/api/setting/currency";

const crudRef = ref()

const defaultForm = ref({});

const visible = ref();

const showPrivite = ref();
// showPrivite.value = '12312321';
// visible.value = true;

const editId = ref({});

const editInfoPanel = ref(null);

const openPrivate = async (row) => {
    editId.value = row.id;
    defaultForm.value = {};
    editInfoPanel.value.open();
}

const submit = async (formData) => {
    formData['id'] = editId.value;
    userCurrencyToken.getPrivite(formData).then(res => {
        showPrivite.value = res.data.data;
        visible.value = true;
    }).catch(e => {
        Message.error("私钥错误");
    });
}


const Pcolumn = reactive([
    {
        dataIndex: "private_key",
        title: "私钥密码",
        formType:"textarea",
        rules: [{
            required: true,
            message: "不可为空"
        }]
    },
    {
        dataIndex: "private",
        title: "地址私钥",
        formType:"textarea",
        display:false,
        rules: [{
            required: true,
            message: "不可为空"
        }]
    },
]);



const options = reactive({
    id: 'user_currency_token',
    rowSelection: {
        showCheckedAll: true
    },
    pk: 'id',
    operationColumn: false,
    operationWidth: 160,
    formOption: {
        viewType: 'tag',
        width: 600,
        tagId: '10001',
        tagName: '用户钱包',
        titleDataIndex: 'user_id'
    },
    api: userCurrencyToken.getList
})

const columns = reactive([
    {
        title: "ID",
        dataIndex: "id",
        formType: "input",
        search: false,
        addDisplay: false,
        editDisplay: false,
        sortable: {
            sortDirections: [
                "ascend",
                "descend"
            ],
            sorter: true
        },
        width:50
    },
    {
        title: "用户UID",
        dataIndex: "user_id",
        formType: "input",
        search: true,
        addDisplay: false,
        editDisplay: false,
        width:60
    },
    {
        title: "主网",
        dataIndex: "setting_chain_network.title",
        formType: "input",
        search: true,
        addDisplay: false,
        editDisplay: false
    },
    {
        title: "充值地址",
        dataIndex: "address",
        formType: "input",
        search: true,
        addDisplay: false,
        editDisplay: false,
        width:200
    },
    {
        title: "私钥",
        dataIndex: "private",
        formType: "editor",
        addDisplay: false,
        editDisplay: false
    },
    {
        title: "生成时间",
        dataIndex: "created_at",
        formType: "date",
        addDisplay: false,
        editDisplay: false,
        showTime: true
    }
])
</script>
<script> export default { name: 'system:userCurrencyToken' } </script>