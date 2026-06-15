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
    <div class="w-full mx-auto">
        <div class="block lg:grid lg:grid-cols-4 lg:gap-1">
            <a-card style="height: 65px;" class="rounded-sm mt-3" :body-style="{ padding: 0, height: '65px' }"
                    :bordered="false"
                    hoverable>
                <div class="flex justify-between h-full">
                    <div class="en-title bg-blue-600">NU</div>
                    <div class="w-full ml-3.5 flex justify-between items-center">
                        {{$t('dashbord.views')}}
                        <a-space size="large" class="mr-3">
                            <div class="text-right">
                                <div>{{$t('dashbord.yesterday')}}</div>
                                <div>{{ yesterday.views }}</div>
                            </div>
                            <div class="text-right">
                                <div>{{$t('dashbord.today')}}</div>
                                <div>
                                    <icon-caret-up class="text-green-600" v-if="(today.views - yesterday.views) > 0"/>
                                    <icon-caret-down v-else-if="(today.views - yesterday.views) < 0"
                                                     class="text-red-600"/>
                                    {{
                                        Math.abs(today.views - yesterday.views)
                                    }}
                                </div>
                            </div>
                        </a-space>
                    </div>
                </div>
            </a-card>
            <a-card style="height: 65px;" class="rounded-sm mt-3 lg:ml-2" :body-style="{ padding: 0, height: '65px' }"
                    :bordered="false" hoverable>
                <div class="flex justify-between h-full">
                    <div class="en-title bg-red-600">NA</div>
                    <div class="w-full ml-3.5 flex justify-between items-center">
                        {{$t('dashbord.new_users')}}
                        <a-space size="large" class="mr-3">
                            <div class="text-right">
                                <div>{{$t('dashbord.yesterday')}}</div>
                                <div>{{ yesterday.new_user }}</div>
                            </div>
                            <div class="text-right">
                                <div>{{$t('dashbord.today')}}</div>
                                <icon-caret-up class="text-green-600" v-if="(today.new_user - yesterday.new_user) > 0"/>
                                <icon-caret-down v-else-if="(today.new_user - yesterday.new_user) < 0"
                                                 class="text-red-600"/>
                                {{
                                    Math.abs(today.new_user - yesterday.new_user)
                                }}
                            </div>
                        </a-space>
                    </div>
                </div>
            </a-card>
            <a-card style="height: 65px;" class="rounded-sm mt-3 lg:ml-2" :body-style="{ padding: 0, height: '65px' }"
                    :bordered="false" hoverable>
                <div class="flex justify-between h-full">
                    <div class="en-title bg-pink-600">LC</div>
                    <div class="w-full ml-3.5 flex justify-between items-center">
                        {{$t('dashbord.t24')}}
                        <a-space size="large" class="mr-3">
                            <div class="text-right">
                                <div>{{$t('dashbord.yesterday')}}</div>
                                <div>{{ yesterday.login_user }}</div>
                            </div>
                            <div class="text-right">
                                <div>{{$t('dashbord.today')}}</div>
                                <icon-caret-up class="text-green-600"
                                               v-if="(today.login_user - yesterday.login_user) > 0"/>
                                <icon-caret-down v-else-if="(today.login_user - yesterday.login_user) < 0"
                                                 v-if="(today.login_user - yesterday.login_user) < 0"
                                                 class="text-red-600"/>
                                {{
                                    Math.abs(today.login_user
                                            - yesterday.login_user)
                                }}
                            </div>
                        </a-space>
                    </div>
                </div>
            </a-card>
            <a-card style="height: 65px;" class="rounded-sm mt-3 lg:ml-2" :body-style="{ padding: 0, height: '65px' }"
                    :bordered="false" hoverable>
                <div class="flex justify-between h-full">
                    <div class="en-title bg-green-600">OC</div>
                    <div class="w-full ml-3.5 flex justify-between items-center">
                        {{$t('dashbord.trading_user')}}
                        <a-space size="large" class="mr-3">
                            <div class="text-right">
                                <div>{{$t('dashbord.yesterday')}}</div>
                                <div>{{ yesterday.trade_user }}</div>
                            </div>
                            <div class="text-right">
                                <div>{{$t('dashbord.today')}}</div>
                                <icon-caret-up class="text-green-600"
                                               v-if="(today.trade_user - yesterday.trade_user) > 0"/>
                                <icon-caret-down v-else-if="(today.trade_user - yesterday.trade_user) < 0"
                                                 class="text-red-600"/>
                                {{
                                    Math.abs(today.trade_user
                                            - yesterday.trade_user)
                                }}
                            </div>
                        </a-space>
                    </div>
                </div>
            </a-card>
        </div>
    </div>
    <div class="w-full mx-auto" style="margin-bottom: 30px">
        <div class="block lg:grid lg:grid-cols-4 lg:gap-1">
            <a-card style="height: 150px;border-radius: 5px;padding: 15px" class="rounded-sm mt-3 lg:ml-2"
                    :body-style="{ padding: 0, height: '150px' }" :bordered="false" hoverable>
                <div class="h-full">
                    <div>
                        <span style="font-size: 14px;font-weight: 500">{{$t('dashbord.today_trading_volume')}}</span>
                    </div>
                    <div class="flex align-center">
                        <div>
                            <a-statistic :value="today.volume" show-group-separator></a-statistic>
                        </div>
                    </div>
                    <div style="height: 50px">
                        <a-statistic :value="today.volume_ratio" :precision="2" :value-style="{ color: '#0fbf60' }">
                            <template #prefix>
                                <icon-arrow-rise/>
                            </template>
                            <template #suffix>%</template>
                        </a-statistic>
                    </div>
                    <div>
                        <span style="color: #999999">{{$t('dashbord.yesterday_trading_volume')}}:{{ yesterday.volume }}</span>
                    </div>
                </div>
            </a-card>
            <a-card style="height: 150px;border-radius: 5px;padding: 15px" class="rounded-sm mt-3 lg:ml-2"
                    :body-style="{ padding: 0, height: '150px' }" :bordered="false" hoverable>
                <div class="h-full">
                    <div>
                        <span style="font-size: 14px;font-weight: 500">{{$t('dashbord.today_transaction_fee')}}</span>
                    </div>
                    <div class="flex align-center">
                        <div>
                            <a-statistic :value="today.handling_fee" :precision="2" show-group-separator></a-statistic>
                        </div>
                    </div>
                    <div style="height: 50px">
                        <a-statistic :value="today.handling_fee_ratio" :precision="2"
                                     :value-style="{ color: '#0fbf60' }">
                            <template #prefix>
                                <icon-arrow-rise/>
                            </template>
                            <template #suffix>%</template>
                        </a-statistic>
                    </div>
                    <div>
                        <span style="color: #999999">{{$t('dashbord.t10')}}:{{ yesterday.handling_fee }}</span>
                    </div>
                </div>
            </a-card>
            <a-card style="height: 150px;border-radius: 5px;padding: 15px" class="rounded-sm mt-3 lg:ml-2"
                    :body-style="{ padding: 0, height: '150px' }" :bordered="false" hoverable>
                <div class="h-full">
                    <div>
                        <span style="font-size: 14px;font-weight: 500">{{$t('dashbord.t25')}}</span>
                    </div>
                    <div class="flex align-center">
                        <div>
                            <a-statistic :value="today.recharge_amount" :precision="2"
                                         show-group-separator></a-statistic>
                        </div>
                    </div>
                    <div style="height: 50px">
                        <a-statistic :value="today.recharge_amount_ratio" :precision="2"
                                     :value-style="{ color: '#0fbf60' }">
                            <template #prefix>
                                <icon-arrow-rise/>
                            </template>
                            <template #suffix>%</template>
                        </a-statistic>
                    </div>
                    <div>
                        <span style="color: #999999">{{$t('dashbord.t12')}}:{{ yesterday.recharge_amount }}</span>
                    </div>
                </div>
            </a-card>
            <a-card style="height: 150px;border-radius: 5px;padding: 15px" class="rounded-sm mt-3 lg:ml-2"
                    :body-style="{ padding: 0, height: '150px' }" :bordered="false" hoverable>
                <div class="h-full">
                    <div>
                        <span style="font-size: 14px;font-weight: 500">{{$t('dashbord.t26')}}</span>
                    </div>
                    <div class="flex align-center">
                        <div>
                            <a-statistic :value="today.withdraw_amount" :precision="2"
                                         show-group-separator></a-statistic>
                        </div>
                    </div>
                    <div style="height: 50px">
                        <a-statistic :value="today.withdraw_amount_ratio" :precision="2"
                                     :value-style="{ color: '#0fbf60' }">
                            <template #prefix>
                                <icon-arrow-rise/>
                            </template>
                            <template #suffix>%</template>
                        </a-statistic>
                    </div>
                    <div>
                        <span style="color: #999999">{{$t('dashbord.t14')}}:{{ yesterday.withdraw_amount }}</span>
                    </div>
                </div>
            </a-card>
            <a-card style="border-radius: 5px;" class="rounded-sm mt-3 lg:ml-2"
                    :body-style="{ padding: 0, height: '150px' }" :bordered="false" hoverable>
                <a-spin :loading="false" style="width: 100%">
                    <a-card :bordered="false" :style="cardStyle">
                        <div class="content-wrap">
                            <div class="content">
                                <a-statistic :title="$t('dashbord.t27')" :value="23213123" :precision="2" animation
                                             show-group-separator />
                                <div class="desc">
                                    <a-typography-text type="secondary" class="label">
                                        {{$t('dashbord.t28')}}
                                    </a-typography-text>
                                    <a-typography-text type="danger">
                                        10000
                                        <icon-arrow-rise />
                                    </a-typography-text>
                                </div>
                            </div>
                            <div class="chart">
                                <Chart :option="chartOption" />
                            </div>
                        </div>
                    </a-card>
                </a-spin>
            </a-card>
            <a-card style="border-radius: 5px;" class="rounded-sm mt-3 lg:ml-2"
                    :body-style="{ padding: 0, height: '200px' }" :bordered="false" hoverable>
                <a-spin :loading="false" style="width: 100%">
                    <a-card :bordered="false" :style="cardStyle">
                        <div class="content-wrap">
                            <div class="content">
                                <a-statistic title="总用户数量" :value="1231231" :precision="2" animation
                                             show-group-separator />
                                <div class="desc">
                                    <a-typography-text type="secondary" class="label">
                                        {{$t('dashbord.t28')}}
                                    </a-typography-text>
                                    <a-typography-text type="danger">
                                        10000
                                        <icon-arrow-rise />
                                    </a-typography-text>
                                </div>
                            </div>
                            <div class="chart">
                                <Chart :option="chartOption" />
                            </div>
                        </div>
                    </a-card>
                </a-spin>
            </a-card>
            <a-card style="border-radius: 5px;" class="rounded-sm mt-3 lg:ml-2"
                    :body-style="{ padding: 0, height: '200px' }" :bordered="false" hoverable>
                <a-spin :loading="false" style="width: 100%">
                    <a-card :bordered="false" :style="cardStyle">
                        <div class="content-wrap">
                            <div class="content">
                                <a-statistic :title="$t('dashbord.t29')" :value="2131231" :precision="2" animation
                                             show-group-separator />
                                <div class="desc">
                                    <a-typography-text type="secondary" class="label">
                                        {{$t('dashbord.t28')}}
                                    </a-typography-text>
                                    <a-typography-text type="danger">
                                        10000
                                        <icon-arrow-rise />
                                    </a-typography-text>
                                </div>
                            </div>
                            <div class="chart">
                                <Chart :option="chartOption" />
                            </div>
                        </div>
                    </a-card>
                </a-spin>
            </a-card>
            <a-card style="border-radius: 5px;" class="rounded-sm mt-3 lg:ml-2"
                    :body-style="{ padding: 0, height: '200px' }" :bordered="false" hoverable>
                <a-spin :loading="false" style="width: 100%">
                    <a-card :bordered="false" :style="cardStyle">
                        <div class="content-wrap">
                            <div class="content">
                                <a-statistic :title="$t('dashbord.t30')" :value="100000" :precision="2" animation
                                             show-group-separator />
                                <div class="desc">
                                    <a-typography-text type="secondary" class="label">
                                        {{$t('dashbord.t28')}}
                                    </a-typography-text>
                                    <a-typography-text type="danger">
                                        10000
                                        <icon-arrow-rise />
                                    </a-typography-text>
                                </div>
                            </div>
                            <div class="chart">
                                <Chart :option="chartOption" />
                            </div>
                        </div>
                    </a-card>
                </a-spin>
            </a-card>
        </div>
    </div>
</template>

<style scoped>
.en-title {
    width: 75px;
    color: #fff;
    text-align: center;
    line-height: 65px;
    font-weight: bold;
    font-size: 1.3em;

    border-radius: 2px 0 0 2px;
}
</style>
<script setup>
import {ref, reactive, onMounted } from "vue";
import {graphic} from "echarts";
import statistics from '@/api/setting/statistics'
import Chart from "@/components/chart/index.vue";
import {useI18n} from "vue-i18n";
const{t}=useI18n();

const today = ref({})
const yesterday = ref({})

const cardStyle = ref({
    background: ''
});

const chartOption = ref({
    grid: {
        left: 0,
        right: 0,
        top: 10,
        bottom: 0,
    },
    xAxis: {
        type: 'category',
        show: true,
        data: [
            "2023-12-17",
            "2023-12-18",
            "2023-12-19",
            "2023-12-20",
            "2023-12-21",
            "2023-12-22"
        ],
    },
    yAxis: {
        show: false,
    },
    tooltip: {
        show: true,
        trigger: 'axis',
    },
    series: [
        {
            name:t('dashbord.t31'),
            data:[10,32,12,33,22,45,67,20],
            type:"line",
            smooth:true,
            lineStyle:{
                color:"#165DFF",
                width:3
            }
        }
    ],
});

onMounted(async () => {
    let res = await statistics.day()

    today.value = res.data.today
    today.value.volume = parseFloat(res.data.today.volume)
    today.value.handling_fee = parseFloat(res.data.today.handling_fee)
    today.value.recharge_amount = parseFloat(res.data.today.recharge_amount)
    today.value.withdraw_amount = parseFloat(res.data.today.withdraw_amount)
    today.value.withdraw_amount_ratio = parseFloat(res.data.today.withdraw_amount_ratio)
    today.value.recharge_amount_ratio = parseFloat(res.data.today.recharge_amount_ratio)
    today.value.handling_fee_ratio = parseFloat(res.data.today.handling_fee_ratio)
    today.value.volume_ratio = parseFloat(res.data.today.volume_ratio)
    yesterday.value = res.data.yesterday
})

const options = reactive({
    xAxis: {
        show: false,
        type: 'category',
        data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        boundaryGap: false
    },
    yAxis: {
        show: false,
        type: 'value'
    },
    series: [
        {
            data: [150, 230, 224, 218, 135, 147, 260],
            type: 'line',
            areaStyle: {
                opacity: 0.8,
                color: new graphic.LinearGradient(0, 0, 0, 1, [
                    {
                        offset: 0,
                        color: "rgba(17, 126, 255, 0.16)",
                    },
                    {
                        offset: 1,
                        color: "rgba(17, 128, 255, 0)",
                    },
                ]),
            },
        }
    ]
});
</script>