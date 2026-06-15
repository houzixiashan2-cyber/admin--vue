<template>
  <div class="ma-content-block lg:flex justify-between p-4">
    <!-- CRUD 组件 -->
    <ma-crud :options="options" :columns="columns" ref="crudRef">
    </ma-crud>
  </div>
</template>
<script setup>
import {ref, reactive} from 'vue'
import strategyGird from '@/api/strategy/strategyGird'
import {Message} from '@arco-design/web-vue'
import tool from '@/utils/tool'
import * as common from '@/utils/common'

const crudRef = ref()


const numberOperation = (newValue, id, numberName) => {
  strategyGird.numberOperation({id, numberName, numberValue: newValue}).then(res => {
    res.success && Message.success(res.message)
  }).catch(e => {
    console.log(e)
  })
}

const switchStatus = (statusValue, id, statusName) => {
  strategyGird.changeStatus({id, statusName, statusValue}).then(res => {
    res.success && Message.success(res.message)
  }).catch(e => {
    console.log(e)
  })
}


const options = reactive({
  id: 'strategy_gird',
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
  api: strategyGird.getList,
  add: {
    show: true,
    api: strategyGird.save,
    auth: ['strategy:gird:save']
  },
  edit: {
    show: true,
    api: strategyGird.update,
    auth: ['strategy:gird:update']
  },
  delete: {
    show: true,
    api: strategyGird.deletes,
    auth: ['strategy:gird:delete']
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
    title: "类型",
    dataIndex: "type_id",
    formType: "select",
    search: true,
    commonRules: [{required: true, message: '请选择类型'}],
    addDefaultValue: 1,
    dict: {
      remote: "strategy/type/remote",
      openPage: false,
      props: {label: 'name', value: 'id'},
      remoteOption: {
        sort: {id: 'desc'},
        select: ['id', 'name'],
      },
      translation: true
    },
    control: (val) => {
      if (parseInt(val) === 1) {
        return {
          amount: {display: true, title: '投入金额'},
          lever: {display: false},
          stoping_selling: {display: true},
          store_up: {display: true},
        }
      }
      if (parseInt(val) === 2) {
        return {
          amount: {display: true, title: '保证金'},
          lever: {display: true},
          stoping_selling: {display: false},
          store_up: {display: false},
        }
      }
    }
  },
  {
    title: "偏好类型",
    dataIndex: "mold",
    formType: "select",
    dict: {
      data: [
        {
          label: "进取型",
          value: "1"
        },
        {
          label: "稳健型",
          value: "2"
        },
        {
          label: "保守型",
          value: "3"
        }
      ],
      translation: true
    }
  },
  {
    title: "交易对",
    dataIndex: "cm_id",
    formType: "select",
    search: true,
    commonRules: [{required: true, message: '请选择交易对'}],
    dict: {
      remote: "setting/currencyMatches/remote",
      openPage: false,
      props: {label: 'title', value: 'id'},
      remoteOption: {
        sort: {id: 'desc'},
        select: ['id', 'title'],
      },
      translation: true
    }
  },
  {
    title: "币种",
    dataIndex: "currency_id",
    formType: "select",
    search: true,
    commonRules: [{required: true, message: '请选择币种'}],
    dict: {
      remote: "setting/currency/remote",
      openPage: false,
      props: {label: 'symbol', value: 'id'},
      remoteOption: {
        sort: {id: 'desc'},
        select: ['id', 'symbol'],
      },
      translation: true
    }
  },
  {
    title: "方向",
    dataIndex: "direction",
    formType: "select",
    search: true,
    dict: {
      data: [
        {
          label: "多",
          value: "1"
        },
        {
          label: "空",
          value: "2"
        },
        {
          label: "中性",
          value: "3"
        }
      ],
      translation: true
    }
  },
  {
    title: "最低价",
    dataIndex: "min",
    formType: "input"
  },
  {
    title: "最高价",
    dataIndex: "max",
    formType: "input"
  },
  {
    title: "网格数",
    dataIndex: "grid_num",
    formType: "input-number"
  },
  {
    title: "投入金额",
    dataIndex: "amount",
    formType: "input"
  },
  {
    title: "杠杆",
    dataIndex: "lever",
    formType: "input-number"
  },
  {
    title: "终止时卖出",
    dataIndex: "stoping_selling",
    formType: "switch",
    checkedValue: "1",
    uncheckedValue: "0"
  },
  {
    title: "囤币",
    dataIndex: "store_up",
    formType: "switch",
    checkedValue: "1",
    uncheckedValue: "0"
  },
  {
    title: "移动网格",
    dataIndex: "move_grid",
    formType: "switch",
    checkedValue: "1",
    uncheckedValue: "0",
    addDefaultValue: "0",
    control: (val) => {
      if (parseInt(val) === 1) {
        return {
          move_grid_rise: {display: true},
          move_grid_stop_price: {display: true},
        }
      }
      if (parseInt(val) === 0) {
        return {
          move_grid_rise: {display: false},
          move_grid_stop_price: {display: false},
        }
      }
    }
  },
  {
    title: "均线涨幅",
    dataIndex: "move_grid_rise",
    formType: "input-number"
  },
  {
    title: "停止上移价",
    dataIndex: "move_grid_stop_price",
    formType: "switch",
    checkedValue: "1",
    uncheckedValue: "0"
  },
  {
    title: "触发价",
    dataIndex: "trigger_price",
    formType: "input-number"
  },
  {
    title: "止赢价格",
    dataIndex: "stop_win_price",
    formType: "input-number"
  },
  {
    title: "止损价格",
    dataIndex: "stop_loss_price",
    formType: "input-number"
  },
  {
    title: "挂单模式",
    dataIndex: "mode",
    formType: "select",
    dict: {
      data: [
        {
          label: "等比",
          value: "1"
        },
        {
          label: "等差",
          value: "2"
        }
      ],
      translation: true
    }
  },
  {
    title: "开单限价",
    dataIndex: "open_limit",
    formType: "input-number"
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
  // {
  //   title: "状态",
  //   dataIndex: "status",
  //   formType: "select",
  //   dict: {
  //     data: [
  //       {
  //         label: "1",
  //         value: "进行中"
  //       },
  //       {
  //         label: "2",
  //         value: "结束"
  //       }
  //     ],
  //     translation: true
  //   }
  // },
  {
    title: "使用人数",
    dataIndex: "use_num",
    formType: "input-number"
  },
  {
    title: "收益率",
    dataIndex: "rate",
    formType: "input-number"
  }
])
</script>
<script> export default {name: 'strategy:gird'} </script>