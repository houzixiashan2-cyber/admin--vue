<template>
    <a-modal v-model:visible="visible" fullscreen :footer="false">
        <template #title>{{ $t('setting.t346') }}-{{ titleText }}</template>
        <div class="preview-header">
            <span>ticker最高：{{ data.high_price }}</span>
            <span>ticker最低：{{ data.low_price }}</span>
            <span>生成最高：{{ data.gen_max_price }}</span>
            <span>生成最低：{{ data.gen_min_price }}</span>
            <span v-if="data.new_price">当前价：{{ data.new_price }}</span>
            <span v-if="data.dip_price">最低点：{{ data.dip_price }}</span>
            <span v-if="data.stop_price">爆仓价：{{ data.stop_price }}</span>
            <span v-if="data.point_count" class="preview-meta">（{{ data.point_count }} 点，步长 {{ data.sample_step || 1 }}s）</span>
        </div>
        <div class="preview-toolbar">
            <a-button type="outline" @click="getData(1)">重新生成</a-button>
            <a-button type="primary" @click="getData(2)">随机生成</a-button>
            <span class="preview-draw-tip">随机生成：实时价 → 预设最高 → 缓慢滑向爆仓价 → 拉回实时价（可拖动微调）</span>
        </div>
        <div class="ma-content-block p-3 mt-3">
            <a-spin :loading="loading" style="width: 100%;">
                <div
                    ref="chartContainerRef"
                    class="chart-draw-wrap"
                    @mousedown="handleMouseDown"
                    @mousemove="handleMouseMove"
                    @mouseup="handleMouseUp"
                    @mouseleave="handleMouseLeave"
                >
                    <v-chart
                        v-if="chartOption"
                        ref="echartRef"
                        :option="chartOption"
                        autoresize
                        style="width: 100%; height: 360px;"
                    />
                    <div v-else-if="!loading" class="preview-empty">暂无预览数据</div>
                </div>
            </a-spin>
        </div>
        <div class="preview-actions">
            <span>{{ $t('setting.t351') }}</span>
            <a-button type="primary" size="large" @click="save()">{{ $t('setting.t350') }}</a-button>
        </div>
        <div v-if="data.y.length > maxEditRows" class="preview-tip">
            数据点较多，仅展示前 {{ maxEditRows }} 条可编辑，图表已包含全部采样点。
        </div>
        <div class="preview-input-list">
            <div class="input-item" v-for="k in editableRows" :key="`${data.x[k]}-${k}`">
                <span>{{ data.x[k] }}</span>
                <a-input-number
                    v-model="data.y[k]"
                    :style="{ width: '160px' }"
                    :min="priceMin"
                    :max="priceMax"
                    :precision="pricePrecision"
                    @change="() => syncChartFromData()"
                />
                <a-popconfirm :content="$t('setting.t354')" @ok="del(k)">
                    <span class="input-delete"><icon-delete /></span>
                </a-popconfirm>
            </div>
        </div>
    </a-modal>
</template>

<script setup>
import { ref, computed } from 'vue'
import kline from '@/api/setting/orders/kline'
import { graphic } from 'echarts'
import { Message } from '@arco-design/web-vue'
import { useI18n } from 'vue-i18n'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart } from 'echarts/charts'
import { GridComponent, TooltipComponent } from 'echarts/components'

use([CanvasRenderer, LineChart, GridComponent, TooltipComponent])

const { t } = useI18n()

const visible = ref(false)
const loading = ref(false)
const maxEditRows = 300
const echartRef = ref(null)
const chartContainerRef = ref(null)
const isDragging = ref(false)
const dragIndex = ref(-1)

const emptyData = () => ({
    x: [],
    y: [],
    high_price: '',
    low_price: '',
    gen_min_price: 0,
    gen_max_price: 0,
    new_price: '',
    stop_price: '',
    dip_price: '',
    decimals: 2,
    point_count: 0,
    sample_step: 1,
})

const data = ref(emptyData())
const currentRow = ref({ title: '' })
const sourceOrderId = ref(0)
const chartOption = ref(null)

const editableRows = computed(() => {
    const limit = Math.min(data.value.y.length, maxEditRows)
    return Array.from({ length: limit }, (_, index) => index)
})

const priceMin = computed(() => Number(data.value.gen_min_price) || 0)
const priceMax = computed(() => Number(data.value.gen_max_price) || 0)
const pricePrecision = computed(() => Number(data.value.decimals ?? 2))

const titleText = computed(() => {
    const row = currentRow.value || {}
    if (typeof row.title === 'string' && row.title) return row.title
    if (row.name) return row.name
    return ''
})

const getChart = () => echartRef.value?.chart ?? echartRef.value

const clampPrice = (value) => {
    const num = Number(value)
    if (!Number.isFinite(num)) return priceMin.value
    const min = priceMin.value
    const max = priceMax.value > min ? priceMax.value : min
    const clamped = Math.max(min, Math.min(max, num))
    return Number(clamped.toFixed(pricePrecision.value))
}

const buildChartOption = () => {
    const yData = [...data.value.y]
    const boundMin = priceMin.value
    const boundMax = priceMax.value > boundMin ? priceMax.value : boundMin + 1
    const yNums = yData.map((item) => Number(item)).filter((item) => Number.isFinite(item) && item > 0)
    let minY = boundMin
    let maxY = boundMax
    if (yNums.length) {
        minY = Math.min(boundMin, ...yNums)
        maxY = Math.max(boundMax, ...yNums)
        const pad = Math.max((maxY - minY) * 0.03, 10 ** (-Math.max(pricePrecision.value, 2)))
        minY -= pad
        maxY += pad
    }

    chartOption.value = {
        grid: {
            left: '2.6%',
            right: '0',
            top: '10',
            bottom: '30',
        },
        xAxis: {
            type: 'category',
            offset: 2,
            data: data.value.x,
            boundaryGap: false,
            axisLabel: {
                color: '#4E5969',
                formatter(value, idx) {
                    if (idx === 0 || idx === data.value.x.length - 1) return ''
                    return `${value}`
                },
            },
            axisLine: { show: false },
            axisTick: { show: false },
            splitLine: {
                show: true,
                interval: (idx) => idx !== 0 && idx !== data.value.x.length - 1,
                lineStyle: { color: '#E5E8EF' },
            },
        },
        yAxis: {
            type: 'value',
            min: minY,
            max: maxY,
            scale: false,
            axisLine: { show: false },
            splitLine: {
                show: true,
                lineStyle: { type: 'dashed', color: '#E5E8EF' },
            },
        },
        tooltip: {
            trigger: 'axis',
            formatter(params) {
                return `<div class="login-chart">
                    <p class="tooltip-title">${t('setting.t355')} ${params[0].axisValueLabel}</p>
                    <div class="content-panel"><span>${t('setting.t356')} </span><span class="tooltip-value">${Number(params[0].value).toLocaleString()}</span></div>
                </div>`
            },
        },
        series: [
            {
                data: yData,
                type: 'line',
                smooth: true,
                symbolSize: 8,
                showSymbol: true,
                lineStyle: {
                    width: 2,
                    color: new graphic.LinearGradient(0, 0, 1, 0, [
                        { offset: 0, color: 'rgba(30, 231, 255, 1)' },
                        { offset: 0.5, color: 'rgba(36, 154, 255, 1)' },
                        { offset: 1, color: 'rgba(111, 66, 251, 1)' },
                    ]),
                },
                areaStyle: {
                    opacity: 0.8,
                    color: new graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(17, 126, 255, 0.16)' },
                        { offset: 1, color: 'rgba(17, 128, 255, 0)' },
                    ]),
                },
            },
        ],
    }
}

const syncChartFromData = () => {
    data.value.y = data.value.y.map((item) => clampPrice(item))
    buildChartOption()
    getChart()?.setOption(chartOption.value)
}

const open = (row, orderId = 0) => {
    currentRow.value = row
    sourceOrderId.value = Number(orderId) || 0
    visible.value = true
    getData(0)
}

const save = async () => {
    const response = await kline.savePreviewPrice({
        x: data.value.x,
        y: data.value.y.map((item) => clampPrice(item)),
        id: currentRow.value.id,
    })
    if (response.success) {
        Message.success(response.message)
    }
}

const getData = async (gen = 0) => {
    loading.value = true
    chartOption.value = null
    try {
        if (!currentRow.value?.id) {
            Message.error('No item selected')
            return
        }
        const res = await kline.getPreviewPrice({
            id: currentRow.value.id,
            gen,
            order_id: sourceOrderId.value,
        })
        if (!res?.success || Number(res.code) !== 200 || !res.data) {
            const msg = res?.message || '预览数据获取失败'
            Message.error(msg)
            data.value = emptyData()
            chartOption.value = null
            return
        }

        const resp = res.data
        resp.x = Array.isArray(resp.x) ? resp.x : []
        resp.y = Array.isArray(resp.y) ? resp.y.map((item) => Number(item)) : []
        resp.high_price = resp.high_price ?? ''
        resp.low_price = resp.low_price ?? ''
        resp.gen_min_price = resp.gen_min_price ?? resp.l ?? priceMin.value
        resp.gen_max_price = resp.gen_max_price ?? resp.h ?? priceMax.value
        resp.decimals = resp.decimals ?? 2
        resp.point_count = resp.point_count ?? resp.x.length
        resp.sample_step = resp.sample_step ?? 1

        data.value = resp
        buildChartOption()
    } catch (e) {
        console.error('[klinePreview] getData error', e)
        const msg = e?.message || (typeof e === 'string' ? e : '') || '请求超时或服务器无响应，请重启 Hyperf 后点「重新生成」'
        Message.error(msg)
        data.value = emptyData()
        chartOption.value = null
    } finally {
        loading.value = false
    }
}

const updatePointByPixel = (clientX, clientY) => {
    const chart = getChart()
    const container = chartContainerRef.value
    if (!chart || !container || dragIndex.value < 0) return

    const rect = container.getBoundingClientRect()
    const pointInPixel = [clientX - rect.left, clientY - rect.top]
    if (!chart.containPixel('grid', pointInPixel)) return

    const pointInGrid = chart.convertFromPixel({ seriesIndex: 0 }, pointInPixel)
    const index = Math.round(pointInGrid[0])
    if (index < 0 || index >= data.value.y.length) return

    const nextPrice = clampPrice(pointInGrid[1])
    data.value.y[index] = nextPrice
    dragIndex.value = index
    chartOption.value.series[0].data[index] = nextPrice
    chart.setOption(chartOption.value)
}

const handleMouseDown = (event) => {
    const chart = getChart()
    const container = chartContainerRef.value
    if (!chart || !container) return

    const rect = container.getBoundingClientRect()
    const pointInPixel = [event.clientX - rect.left, event.clientY - rect.top]
    if (!chart.containPixel('grid', pointInPixel)) return

    const pointInGrid = chart.convertFromPixel({ seriesIndex: 0 }, pointInPixel)
    dragIndex.value = Math.max(0, Math.min(data.value.y.length - 1, Math.round(pointInGrid[0])))
    isDragging.value = true
    updatePointByPixel(event.clientX, event.clientY)
}

const handleMouseMove = (event) => {
    if (!isDragging.value) return
    updatePointByPixel(event.clientX, event.clientY)
}

const handleMouseUp = () => {
    isDragging.value = false
    dragIndex.value = -1
}

const handleMouseLeave = () => {
    isDragging.value = false
    dragIndex.value = -1
}

const del = (idx) => {
    data.value.x.splice(idx, 1)
    data.value.y.splice(idx, 1)
    buildChartOption()
}

defineExpose({ open })
</script>

<style scoped>
.preview-header {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-bottom: 8px;
}
.preview-toolbar {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;
}
.preview-draw-tip {
    color: #86909c;
    font-size: 13px;
}
.preview-actions {
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: 18px;
    font-weight: 500;
    margin: 12px 0;
}
.preview-input-list {
    overflow: hidden;
}
.input-item {
    float: left;
    margin-right: 15px;
    display: flex;
    align-items: center;
    gap: 5px;
    margin-bottom: 5px;
}
.input-delete {
    cursor: pointer;
}
.chart-draw-wrap {
    width: 100%;
    cursor: crosshair;
}
.preview-empty {
    padding: 40px 0;
    text-align: center;
    color: #86909c;
}
.preview-meta {
    color: #86909c;
    font-size: 12px;
}
.preview-tip {
    margin-bottom: 8px;
    color: #ff7d00;
    font-size: 13px;
}
</style>
