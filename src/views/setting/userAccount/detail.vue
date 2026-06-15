<template>
    <a-modal v-model:visible="visible" fullscreen :footer="false">
        <template #title>{{$t('setting.t163')}}|{{ currentRow.phone || currentRow.email }}</template>

        <div class="ma-content-block lg:flex justify-between p-4">
            <a-space direction="vertical">
                <a-descriptions :data="detail" :title="$t('setting.t164')" :column="{ xs: 1, md: 3, lg: 4 }">
                    <a-descriptions-item v-for="item of detail" :label="item.label">
                        <a-switch v-if="item.field == 'status'" :default-checked="ustatus" @change="statusChange" />
                        <a-tag v-else>{{ item.value }}</a-tag>
                    </a-descriptions-item>
                </a-descriptions>
            </a-space>
        </div>
        <div class="ma-content-block lg:flex  p-4">
            <div>
                <div class="btn">
                    <span>{{$t('setting.t165')}}：</span>
                    <a-switch :default-checked="status" @change="credentialStatusChange($event, 1)" v-if="images.img1"/>
                </div>
                <div>

                    <div class="item">
                        <span>{{$t('setting.t166')}}</span>
                        <a-image width="200" :src="images.img1" />
                    </div>
                    <div class="item">
                        <span>{{$t('setting.t167')}}</span>
                        <a-image width="200" :src="images.img2" />
                    </div>
                </div>
            </div>
            <div class="item">
                <div class="btn">
                    <span>{{$t('setting.t168')}}：</span>
                    <a-switch :default-checked="hstatus" @change="credentialStatusChange($event, 2)" v-if="images.img3"/>
                </div>
                <span>{{$t('setting.t169')}}</span>
                <videoPlay v-bind="options" poster="/logo.png" />
            </div>
        </div>
        <div class="ma-content-block lg:flex justify-between p-4">
            <a-tabs default-active-key="1">
                <a-tab-pane key="1" :title="$t('setting.t170')">
                    <balance ref="balanceRef" />
                </a-tab-pane>
                <a-tab-pane key="2" :title="$t('setting.t171')">
                    <recharge ref="rechargeRef" />
                    <withdraw />
                </a-tab-pane>
                <a-tab-pane key="3" :title="$t('setting.t172')">
                    <withdraw ref="withdrawRef" />
                </a-tab-pane>
                <a-tab-pane key="4" :title="$t('setting.t173')">
                    <trade ref="tradeRef" />
                </a-tab-pane>
            </a-tabs>
        </div>
    </a-modal>
</template>

<script setup>
import { ref, reactive } from 'vue'
import userDetail from '@/api/setting/userDetail'
import Balance from './commponents/balance.vue'
import Recharge from './commponents/recharge.vue'
import Withdraw from './commponents/withdraw.vue'
import Trade from './commponents/trade.vue'
import { Message } from '@arco-design/web-vue'
import videoPlay from "vue3-video-play/dist/index.mjs"; // 引入组件
import "vue3-video-play/dist/style.css"; // 引入css
const options = reactive({
    width: "200px", //播放器宽度
    height: "350px", //播放器高度
    title: "", //视频名称
    src: "", //视频源
    muted: false, //静音
    webFullScreen: false,
    autoPlay: false, //自动播放
    loop: false, //循环播放
    volume: 1, //默认音量大小
    control: false, //是否显示控制
});
const detail = ref([])
const images = ref([])
const ustatus = ref(true)
const status = ref(true)
const hstatus = ref(true)

const statusChange = async (v) => {
    userDetail.setStatus({
        id: currentRow.value.id,
        status: ustatus.value == true ? 2 : 1
    }).then(res => {
        ustatus.value = v
        if (res.success) Message.success(res.message)
    })
}
const credentialStatusChange = async (v, f) => {
    if (f == 1) {
        var p = {
            user_id: currentRow.value.id,
            status: status.value ? 0 : 1,
        }
    } else {
        var p = {
            user_id: currentRow.value.id,
            hstatus: hstatus.value ? 0 : 1
        }
    }
    userDetail.setCredentialStatus(p).then(res => {
        if (f == 1) {
            status.value = v
        } else {
            hstatus.value = v
        }
        if (res.success) Message.success(res.message)
    })
}

const visible = ref(false)
const currentRow = ref({ id: undefined, name: undefined })
const balanceRef = ref();
const rechargeRef = ref();
const withdrawRef = ref();
const tradeRef = ref();

const open = (row) => {
    currentRow.value = row
    visible.value = true
    getData()

}
const getData = async () => {
    let res = await userDetail.info({ id: currentRow.value.id })
    detail.value = res.data.detail
    images.value = res.data.images
    status.value = res.data.images.status ? true : false
    hstatus.value = res.data.images.hstatus ? true : false
    ustatus.value = res.data.images.ustatus == 1 ? true : false
    options.src = res.data.images.img3
    balanceRef.value.refresh(currentRow.value.id)
    rechargeRef.value.refresh(currentRow.value.id)
    withdrawRef.value.refresh(currentRow.value.id)
    tradeRef.value.refresh(currentRow.value.id)
}
defineExpose({ open })
</script>

<script>
export default { name: 'userAccount:detail' }
</script>

<style >
.item {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-right: 10px;
}

.btn {
    display: flex;
    align-items: center;
    padding: 10px;
}
</style>