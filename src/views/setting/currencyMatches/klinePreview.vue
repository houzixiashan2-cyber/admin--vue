<template>
    <a-modal v-model:visible="visible" fullscreen :footer="false">
        <template #title>{{t('setting.t346')}}-{{ currentRow.title }}</template>
        <div>
            {{t('setting.t349')}}：{{ data.new_price }} &nbsp;&nbsp;&nbsp;&nbsp;{{t('setting.t347')}}：{{ data.high_price }} &nbsp;&nbsp;&nbsp;&nbsp;  {{t('setting.t348')}}：{{ data.low_price }}
        </div>
        <div class="ma-content-block" style="width: 100%" ref="chartContainerRef" @mousedown="handleMouseDown"
             @mousemove="handleMouseMove"
             @mouseup="handleMouseUp"
             @mouseleave="handleMouseLeave">

<!--            <ma-chart height="300px" :option="chartOption" />-->
<!--            <v-chart ref="echartRef" style="width: 100%; height: 400px;" :option="chartOption" @mousedown="handleMouseDown" @mousemove="handleMouseMove" @mouseup="handleMouseUp" />-->
            <v-chart ref="echartRef" :option="chartOption" @mousedown.native="handleMouseDown" @mousemove.native="handleMouseMove" @mouseup.native="handleMouseUp" @mouseleave.native="handleMouseLeave" :style="{ width: chartWidth - 100 + 'px', height: '400px' }"></v-chart>
        </div>
        <div style="font-size: 18px;font-weight: 500;margin-bottom: 10px;display:flex;align-items: center;">
            <span style="margin-right:20px">{{t('setting.t351')}}</span>
            <a-button type="primary" size="large" @click="save()">{{t('setting.t350')}}</a-button>
            <a-button type="primary" style="margin-left: 15px" size="large" @click="getData(1)">{{t('setting.t352')}}</a-button>
        </div>
        <div>
            <div class="input-item" v-for="(v, k) in data.y">
                <span style="margin-right:5px">{{ data.x[k] }}</span>
                <a-input v-model="data.y[k]" :style="{ width: '160px', marginRight: '5px' }" :min="0" />
                <a-popconfirm :content="t('setting.t354')" @ok="del(k)">
                    <span style=" cursor:pointer;"><icon-delete /></span>
                </a-popconfirm>
            </div>
        </div>
    </a-modal>
</template>
  
<script setup>
import { nextTick, onMounted, ref,reactive } from "vue"
import currencyKline from '@/api/setting/currencyKline'
import { graphic } from "echarts"
import { Message } from '@arco-design/web-vue'

import {useI18n} from "vue-i18n";
const {t} = useI18n();

import VChart from 'vue-echarts';
import { use } from 'echarts/core';

const visible = ref(false)
const data = ref({
    x: [],
    y: [],
    high_price: '',
    low_price: '',
})
const currentRow = ref({ title: '' })

const open = (row) => {
    currentRow.value = row
    visible.value = true
    getData()
}

// ECharts 所需的组件注册
import {
    CanvasRenderer
} from 'echarts/renderers';
import {
    LineChart
} from 'echarts/charts';
import {
    GridComponent,
    TooltipComponent,
    TitleComponent
} from 'echarts/components';

use([
    CanvasRenderer,
    LineChart,
    GridComponent,
    TooltipComponent,
    TitleComponent
]);

const echartRef = ref(null);
const chartOption = ref()
const chartWidth = ref(window.innerWidth); // 初始宽度
const chartContainerRef = ref(null);

const getData = async (gen = 0) => {
    let res = await currencyKline.getPreviewPrice({ id: currentRow.value.id,gen:gen })
    data.value = res.data
    chartOption.value = {
        grid: {
            left: "2.6%",
            right: "0",
            top: "10",
            bottom: "30",
        },
        xAxis: {
            type: "category",
            offset: 2,
            data: res.data.x,
            boundaryGap: false,
            axisLabel: {
                color: "#4E5969",
                formatter(value, idx) {
                    if (idx === 0) return "";
                    if (idx === res.data.x.length - 1) return "";
                    return `${value}`;
                },
            },
            axisLine: {
                show: false,
            },
            axisTick: {
                show: false,
            },
            splitLine: {
                show: true,
                interval: (idx) => {
                    if (idx === 0) return false;
                    if (idx === res.data.x.length - 1) return false;
                    return true;
                },
                lineStyle: {
                    color: "#E5E8EF",
                },
            },
            axisPointer: {
                show: true,
                lineStyle: {
                    color: "#23ADFF",
                    width: 2,
                },
            },
        },
        yAxis: {
            type: "value",
            axisLine: {
                show: false,
            },
            axisLabel: {
                formatter(value, idx) {
                    if (idx === 0) return value;
                    return `${value}`;
                },
            },
            splitLine: {
                show: true,
                lineStyle: {
                    type: "dashed",
                    color: "#E5E8EF",
                },
            },
            min:data.value['l'],
            max:data.value['h']
        },
        tooltip: {
            trigger: "axis",
            formatter(params) {
                return `<div class="login-chart">
          <p class="tooltip-title">${t('setting.t355')} ${params[0].axisValueLabel}</p>
          <div class="content-panel"><span>${t('setting.t356')} </span><span class="tooltip-value">${Number(
                    params[0].value
                ).toLocaleString()}</span></div>
        </div>`;
            },
        },
        graphic: {
            elements: graphicElements.value,
        },
        series: [
            {
                data: res.data.y,
                type: "line",
                smooth: true,
                symbolSize: 12,
                emphasis: {
                    focus: "series",
                    itemStyle: {
                        borderWidth: 2,
                    },
                },
                lineStyle: {
                    width: 2,
                    color: new graphic.LinearGradient(0, 0, 1, 0, [
                        {
                            offset: 0,
                            color: "rgba(30, 231, 255, 1)",
                        },
                        {
                            offset: 0.5,
                            color: "rgba(36, 154, 255, 1)",
                        },
                        {
                            offset: 1,
                            color: "rgba(111, 66, 251, 1)",
                        },
                    ]),
                },
                showSymbol: false,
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
            },

        ],
    };

}

var isDragging = false;
var dataIndex = -1;

onMounted(() => {
    const chart = echartRef.value;
    // 可以在这里进行额外的配置
});

var currentIndex = -1;

const handleMouseDown = (event) => {
    const rect = chartContainerRef.value.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const chart = echartRef.value;
    const pointInPixel = [x, y];

    if (chart.containPixel('grid', pointInPixel)) {
        const pointInGrid = chart.convertFromPixel({ seriesIndex: 0 }, pointInPixel);
        currentIndex = pointInGrid[0]; // 记录当前索引
        isDragging = true;

        chartOption.value.series[0].data[currentIndex] = parseFloat(pointInGrid[1]).toFixed(8); // 更新之前记录的索引处的 Y 值
        chart.setOption(chartOption); // 刷新图表
    }
};

const handleMouseMove = (event) => {
    if (!isDragging || currentIndex === -1) return;
    const rect = chartContainerRef.value.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const chart = echartRef.value;
    const pointInGrid = chart.convertFromPixel({ seriesIndex: 0 }, [x, y]);

    const newIndex = pointInGrid[0];

    if (newIndex !== currentIndex) {
        // 只在新的索引与当前记录的索引不同时更新数据
        chartOption.value.series[0].data[currentIndex] = parseFloat(pointInGrid[1]).toFixed(8).toString(); // 更新之前记录的索引处的 Y 值
        chart.setOption(chartOption); // 刷新图表
        currentIndex = newIndex; // 更新当前记录的索引
    }
};

const handleMouseUp = () => {
    isDragging = false;
    dataIndex = -1;
};
const handleMouseLeave = () => {
    isDragging = false;
    dataIndex = -1;
};

const save = async () => {
    let response = await currencyKline.savePreviewPrice({ x: data.value.x, y: data.value.y, id: currentRow.value.id })
    if (response.success) {
        Message.success(response.message)
    }
}

const graphicElements = ref([
    graphicFactory({ left: "2.6%" }),
    graphicFactory({ right: 0 }),
]);



function graphicFactory(side) {
    return {
        type: "text",
        bottom: "8",
        ...side,
        style: {
            text: "",
            textAlign: "center",
            fill: "#4E5969",
            fontSize: 12,
        },
    }
}
const del = (idx) => {
    data.value.x.splice(idx, 1)
    data.value.y.splice(idx, 1)
}
defineExpose({ open })
</script>

<style>
.input-item {
    float: left;
    margin-right: 15px;
    display: flex;
    align-items: center;
    margin-bottom: 5px;
}
</style>