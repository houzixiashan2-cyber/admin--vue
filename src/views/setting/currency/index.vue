<template>
    <div class="ma-content-block lg:flex justify-between p-4">
        <!-- CRUD 组件 -->
        <ma-crud :options="options" :columns="columns" ref="crudRef">
            <template #operationCell="{ record }">
                <div class="op-btn-wrap">
                    <a-button size="mini" class="op-btn op-btn-info" @click="editInfo(record)">
                        {{ $t('setting.t357') }}
                    </a-button>
                    <a-button size="mini" class="op-btn op-btn-edit" @click="openRowEdit(record)">
                        编辑
                    </a-button>
                    <a-button size="mini" class="op-btn op-btn-node" @click="openNetworkNode(record)">
                        网络节点
                    </a-button>
                    <a-popconfirm content="确定要删除该数据吗?" position="bottom" @ok="deleteRow(record)">
                        <a-button
                            size="mini"
                            class="op-btn op-btn-delete op-btn-full"
                            v-auth="options.delete.auth || []"
                            v-role="options.delete.role || []"
                        >
                            删除
                        </a-button>
                    </a-popconfirm>
                </div>
            </template>
            <template #is_trade="{ record }">
                <!-- 对标题加上 tag -->
                <a-tag color="blue">{{ parseInt(record.is_trade) == 1 ? $t('setting.t304') : $t('setting.t305') }}</a-tag>
            </template>
            <template #is_contract="{ record }">
                <!-- 对标题加上 tag -->
                <a-tag color="blue">{{ parseInt(record.is_contract) == 1 ? $t('setting.t304') : $t('setting.t305') }}</a-tag>
            </template>
            <template #is_futures="{ record }">
                <!-- 对标题加上 tag -->
                <a-tag color="blue">{{ parseInt(record.is_futures) == 1 ? $t('setting.t304') : $t('setting.t305') }}</a-tag>
            </template>
            <template #is_legal="{ record }">
                <!-- 对标题加上 tag -->
                <a-tag color="blue">{{ parseInt(record.is_legal) == 1 ? $t('setting.t201') : $t('setting.t202') }}</a-tag>
            </template>
            <template #is_show_platform_asset="{ record }">
                <a-switch
                    :checked-value="'1'"
                    :unchecked-value="'2'"
                    :default-checked="String(record.is_show_platform_asset ?? '1') === '1'"
                    @change="switchStatus($event, record.id, 'is_show_platform_asset')"
                />
            </template>
            <template #is_show_finance_asset="{ record }">
                <a-switch
                    :checked-value="'1'"
                    :unchecked-value="'2'"
                    :default-checked="String(record.is_show_finance_asset ?? '1') === '1'"
                    @change="switchStatus($event, record.id, 'is_show_finance_asset')"
                />
            </template>
            <template #is_show_option_asset="{ record }">
                <a-switch
                    :checked-value="'1'"
                    :unchecked-value="'2'"
                    :default-checked="String(record.is_show_option_asset ?? '1') === '1'"
                    @change="switchStatus($event, record.id, 'is_show_option_asset')"
                />
            </template>
            <template #is_show_perpetual_asset="{ record }">
                <a-switch
                    :checked-value="'1'"
                    :unchecked-value="'2'"
                    :default-checked="String(record.is_show_perpetual_asset ?? '1') === '1'"
                    @change="switchStatus($event, record.id, 'is_show_perpetual_asset')"
                />
            </template>

            <template #tableAfterButtons>
                <a-button @click="syncKline()">{{$t('setting.t358')}}</a-button>
            </template>
        </ma-crud>
        <ma-form-modal :title="$t('setting.t359')" :column="column" :submit="submit" ref="editInfoPanel" v-model="defaultForm">

        </ma-form-modal>

    </div>
</template>
<script setup>
import { ref, reactive } from 'vue'
import router from '@/router'
import currency from '@/api/setting/currency'
import { Message } from '@arco-design/web-vue'
import tool from '@/utils/tool'
import * as common from '@/utils/common'
import MaFormModal from "@/components/ma-form-modal/index.vue"
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()
const keepPageCacheKey = 'setting_currency_keep_page'

const editId = ref(0);

const editInfoPanel = ref(null);

const syncKline = ()=>{
    currency.syncKline().then(res=>{
        Message.info(t('setting.t60'));
    });
}

const defaultForm = ref({});
const editInfo = (info) => {
    editId.value = info.id;
    defaultForm.value = {};
    let data = false;
    if(info.currency_info !== null){
        data = JSON.parse(info.currency_info);
    }
    editInfoPanel.value.open(data);
}

const column = reactive([
    {
        dataIndex: "marketSort",
        title: t('setting.t361'),
        rules: [{
            required: true,
            message: t('setting.t62')
        }]
    },
    {
        dataIndex: "marketValue",
        title: t('setting.t363'),
    },
    {
        dataIndex: "marketShare",
        title: t('setting.t364'),
    },
    {
        dataIndex: "Circulation",
        title: t('setting.t365'),
    },
    {
        dataIndex: "totalCurrency",
        title: t('setting.t366'),
    },
    {
        dataIndex: "CirculationRate",
        title: t('setting.t367'),
    },
    {
        dataIndex: "issueDate",
        title: t('setting.t368'),
    },
    {
        dataIndex: "IssuePrice",
        title: t('setting.t369'),
    },
    {
        dataIndex: "hightPrice",
        title: t('setting.t370'),
    },
    {
        dataIndex: "about",
        title: t('setting.t371'),
        formType: "textarea",
        placeholder: t('setting.t372')
    },
    {
        dataIndex: "websiteLink",
        title: t('setting.t373'),
    },
    {
        dataIndex: "browserLink",
        title: t('setting.t374'),
    },
    {
        dataIndex: "contact",
        title: t('setting.t375'),
        formType: "checkbox",
        dict: {
            data: [{ label: 'Twitter', value: 0 }, { label: 'Facebook', value: 1 }, { label: 'Telegram', value: 2 }]
        },
        control: (val) => {
            console.log(val);
        }
    },
    {
        dataIndex: "twitter",
        title: "Twitter",
    },
    {
        dataIndex: "facebook",
        title: "Facebook",
    },
    {
        dataIndex: "Telegram",
        title: "Telegram",
    },
]);

const submit = async (formData) => {
    formData['id'] = editId.value;
    currency.saveCurrencyInfo(formData).then(res => {
        res.success && Message.success(t('setting.t376'));
    }).catch(e => {
        Message.error(t('setting.t377'));
    });
}

const cacheCurrentPage = () => {
    const currentPage = Number(crudRef.value?.getCurrentPage?.() || 1)
    if (currentPage > 0) {
        sessionStorage.setItem(keepPageCacheKey, String(currentPage))
    }
}

const openRowEdit = (record) => {
    cacheCurrentPage()
    crudRef.value?.editAction(record)
}

const openNetworkNode = (record) => {
    router.push({
        path: '/setting/currency/net',
        query: {
            currency_id: record.id,
            symbol: record.symbol || '',
            name: record.name || ''
        }
    })
}

const deleteRow = async (record) => {
    const api = options.delete.api
    const response = await api({ ids: [record.id] })
    response.success && Message.success(response.message || '删除成功！')
    await crudRef.value?.refresh()
}

const numberOperation = (newValue, id, numberName) => {
    currency.numberOperation({ id, numberName, numberValue: newValue }).then(res => {
        res.success && Message.success(res.message)
    }).catch(e => {
        console.log(e)
    })
}

const switchStatus = (statusValue, id, statusName) => {
    currency.changeStatus({ id, statusName, statusValue }).then(res => {
        res.success && Message.success(res.message)
    }).catch(e => {
        console.log(e)
    })
}


const options = reactive({
    id: 'currency',
    rowSelection: {
        showCheckedAll: true
    },
    pk: 'id',
    operationColumn: true,
    operationWidth: 320,
    formOption: {
        viewType: 'drawer',
        width: 600,
        titleDataIndex: 'name'
    },
    api: currency.getList,
    beforeRequest: (params) => {
        const cachedPage = Number(sessionStorage.getItem(keepPageCacheKey) || 0)
        if (cachedPage > 0) {
            params.page = cachedPage
            sessionStorage.removeItem(keepPageCacheKey)
        }
    },
    add: {
        show: true,
        api: currency.save,
        auth: ['setting:currency:save']
    },
    edit: {
        show: true,
        api: currency.update,
        auth: ['setting:currency:update']
    },
    delete: {
        show: true,
        api: currency.deletes,
        auth: ['setting:currency:delete']
    }
})

const columns = reactive([
    {
        title: t('setting.t379'),
        dataIndex: "id",
        formType: "input",
        search: true,
        addDisplay: false,
        editDisplay: false,
        sortable: {
            sortDirections: [
                "ascend",
                "descend"
            ],
            sorter: true
        }
    },
    {
        title: t('setting.t380'),
        dataIndex: "name",
        formType: "input",
        search: true,
        commonRules: {
            required: true,
            message: t('setting.t381')
        }
    },
    {
        title: t('setting.t382'),
        dataIndex: "symbol",
        formType: "input",
        search: true,
        commonRules: {
            required: true,
            message: t('setting.t383')
        }
    },
    {
        title: '查询编码',
        dataIndex: 'query_code',
        formType: 'input',
        search: true
    },
    {
        title: t('setting.t384'),
        dataIndex: "chain",
        formType: "select",
        commonRules: {
            required: true,
            message: t('setting.t385')
        },
        multiple: false,
        dict: {
            data: [
                {
                    label: t('setting.t386'),
                    value: "1"
                },
                {
                    label: t('setting.t387'),
                    value: "0"
                }
            ],
            translation: true
        }
    },
    {
        title: t('setting.t388'),
        dataIndex: "is_recharge",
        formType: "select",
        multiple: false,
        dict: {
            data: [
                {
                    label: t('setting.t201'),
                    value: "1"
                },
                {
                    label: t('setting.t202'),
                    value: "0"
                }
            ],
            translation: true
        }
    },
    {
        title: '允许提现',
        dataIndex: "is_withdraw",
        formType: "select",
        multiple: false,
        dict: {
            data: [
                {
                    label: t('setting.t201'),
                    value: "1"
                },
                {
                    label: t('setting.t202'),
                    value: "0"
                }
            ],
            translation: true
        }
    },
    {
        title: 'chain_text',
        dataIndex: 'chain_text',
        formType: 'input'
    },
    {
        title: t('setting.t390'),
        dataIndex: "chain_ids",
        formType: "select",
        multiple: true,
        commonRules: {
            required: true,
            message: '请选择' + t('setting.t390')
        },
        dict: {
            remote: "setting/chainNetwork/remote",
            openPage: false,
            props: { label: 'title', value: 'id' },
            remoteOption: {
                sort: { id: 'desc' },
                select: ['id', 'title']
            },
            translation: true
        }
    },
    
    {
        title: t('setting.t391'),
        dataIndex: "icon",
        formType: "upload",
        commonRules: {
            required: true,
            message: t('setting.t414')
        }
    },
    {
        title: t('setting.t392'),
        dataIndex: "sort",
        formType: "input-number",
        min: 0,
        addDefaultValue: 100
    },
    {
        title: t('setting.t393'),
        dataIndex: "display",
        formType: "select",
        search: true,
        multiple: false,
        dict: {
            data: [
                {
                    label: t('setting.t394'),
                    value: "1"
                },
                {
                    label: t('setting.t395'),
                    value: "0"
                }
            ],
            translation: true
        }
    },
    {
        title: '平台资产显示',
        dataIndex: 'is_show_platform_asset',
        formType: 'switch',
        checkedValue: '1',
        uncheckedValue: '2',
        addDefaultValue: '1'
    },
    {
        title: '理财资产显示',
        dataIndex: 'is_show_finance_asset',
        formType: 'switch',
        checkedValue: '1',
        uncheckedValue: '2',
        addDefaultValue: '1'
    },
    {
        title: '期权资产显示',
        dataIndex: 'is_show_option_asset',
        formType: 'switch',
        checkedValue: '1',
        uncheckedValue: '2',
        addDefaultValue: '1'
    },
    {
        title: '永续资产显示',
        dataIndex: 'is_show_perpetual_asset',
        formType: 'switch',
        checkedValue: '1',
        uncheckedValue: '2',
        addDefaultValue: '1'
    },
    {
        title: t('setting.t396'),
        dataIndex: "with_min",
        formType: "input-number",
        min: 0,
        precision: 8
    },
    {
        title: t('setting.t397'),
        dataIndex: "with_max",
        formType: "input-number",
        min: 0,
        precision: 8
    },
    {
        title: t('setting.t398'),
        dataIndex: "with_charge",
        formType: "input-number",
        min: 0,
        precision: 8
    },
    {
        title: t('setting.t399'),
        dataIndex: "recharge_min",
        formType: "input-number",
        min: 0,
        precision: 8
    },
    {
        title: t('setting.t400'),
        dataIndex: "is_trade",
        formType: "switch",
        checkedValue: "1",
        uncheckedValue: "0"
    },
    {
        title: t('setting.t401'),
        dataIndex: "is_contract",
        formType: "switch",
        checkedValue: "1",
        uncheckedValue: "0"
    },
    {
        title: t('setting.t402'),
        dataIndex: "is_futures",
        formType: "switch",
        checkedValue: "1",
        uncheckedValue: "0"
    },
    {
        title: t('setting.t403'),
        dataIndex: "is_legal",
        formType: "switch",
        checkedValue: "1",
        uncheckedValue: "0"
    },
    {
        title: t('setting.t404'),
        dataIndex: "decimals",
        formType: "input-number",
        min: 0,
        max: 18,
        commonRules: {
            required: true,
            message: t('setting.t405')
        }
    },
    {
        title: t('setting.t406'),
        dataIndex: "trade_decimals",
        formType: "input-number",
        min: 0,
        max: 18,
        commonRules: {
            required: true,
            message: t('setting.t407')
        }
    },
    {
        title: t('setting.t357'),
        dataIndex: "currency_info",
        formType: "input",
        addDisplay: false,
        editDisplay: false,
        hide: true
    },
    {
        title: t('setting.t408'),
        dataIndex: "status",
        formType: "switch",
        checkedValue: "1",
        uncheckedValue: "0"
    },
    {
        title: "",
        dataIndex: "created_at",
        formType: "date",
        addDisplay: false,
        editDisplay: false,
        hide: true,
        showTime: true
    },
    {
        title: "",
        dataIndex: "updated_at",
        formType: "date",
        addDisplay: false,
        editDisplay: false,
        hide: true,
        showTime: true
    },
    
])
</script>

<style scoped>
.op-btn-wrap {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px;
    width: 100%;
    max-width: 100%;
    box-sizing: border-box;
}

.op-btn {
    border-radius: 6px;
    font-size: 11px;
    padding: 0 8px;
    height: 28px;
    width: 100%;
}

.op-btn-full {
    grid-column: 1 / -1;
}

.op-btn-info {
    color: #1677ff;
    border: 1px solid #9dc7ff;
    background: #eaf3ff;
}

.op-btn-edit {
    color: #16a34a;
    border: 1px solid #8fe0ad;
    background: #eafbf0;
}

.op-btn-delete {
    color: #ef4444;
    border: 1px solid #f4b2b2;
    background: #fff0f0;
}

.op-btn-node {
    color: #d97706;
    border: 1px solid #f5c98a;
    background: #fff7e8;
}

</style>

<script>
export default { name: 'setting:currency' } </script>