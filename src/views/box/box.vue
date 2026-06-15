<template>
    <div class="block">
        <div class="ma-content-block w-full p-4">
            <a-space direction="vertical">
                <a-descriptions :data="detail" title="开盒信息" :column="{ xs: 1, md: 3, lg: 4 }">
                    <a-descriptions-item v-for="item of detail" :label="item.label">
                        <a-switch v-if="item.field == 'status'" :default-checked="ustatus" @change="statusChange" />
                        <a-tag v-else>{{ item.value }}</a-tag>
                    </a-descriptions-item>
                </a-descriptions>
            </a-space>
        </div>

        <a-layout-content class="block lg:flex lg:justify-between">
            <div class="ma-content-block w-full lg:w-5/12 mt-3 p-4">
                <div>{{$t('dashbord.t48')}}</div>
                <boxLog />
            </div>
            <div class="ma-content-block w-full lg:w-7/12 mt-3 p-4 ml-0 lg:ml-3">
                <div>{{$t('dashbord.t49')}}</div>
                <boxSetting />
            </div>
        </a-layout-content>
    </div>
</template>
  
<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import box from '@/api/setting/box'
import BoxLog from './commponents/boxLog.vue'
import BoxSetting from './commponents/boxSetting.vue'
import {useI18n} from "vue-i18n";
const{t}=useI18n();
const crudRef = ref()
const currentParentId = ref()

const detail = ref()

const tm = ref()
onMounted(() => {
    tm.value = setInterval(() => {
        box.getTotal().then((res) => {
            detail.value = res.data
        })
    }, 3000);

})
onUnmounted(() => {
    clearTimeout(tm.value)
})
</script>
  
<script>
export default { name: 'financing:box' }
</script>