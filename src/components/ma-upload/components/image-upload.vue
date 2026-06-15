<template>
  <div class="upload-image flex">
    <!-- 单图 -->
    <div
      :class="'image-list ' + (config.rounded ? 'rounded-full' : '')"
      v-if="! config.multiple && currentItem?.url && config.showList"
    >
      <a-button
        class="delete"
        @click="removeSignImage()"
      >
        <template #icon><icon-delete /></template>
      </a-button>
      <a-image
        width="130"
        height="130"
        :class="config.rounded ? 'rounded-full' : ''"
        :src="currentItem.url"
      />
    </div>
    <!-- 多图显示 -->
    <a-space
      v-else-if="config.multiple && config.showList"
      :class="showImgList.length > 0 ? 'mr-2' : ''"
      wrap
    >
      <div
        :class="'image-list ' + (config.rounded ? 'rounded-full' : '')"
        v-for="(image, idx) in showImgList" :key="idx"
      >
        <a-button
          class="delete"
          @click="removeImage(idx)"
        >
          <template #icon><icon-delete /></template>
        </a-button>
        <a-image
          width="130"
          height="130"
          :class="config.rounded ? 'rounded-full' : ''"
          :src="image.url"
        />
      </div>
    </a-space>

    <a-upload
      :custom-request="uploadImageHandler"
      :show-file-list="false"
      :multiple="config.multiple"
      :accept="config.accept ?? '.jpg,jpeg,.gif,.png,.svg,.bpm'"
      :disabled="config.disabled"
      :tip="config.tip"
      :limit="config.limit"
    >
      <template #upload-button>
        <slot name="customer">
          <div
            :class="'upload-skin ' + (config.rounded ? 'rounded-full' : 'rounded-sm')"
            v-if="!props.modelValue || config.multiple"
          >
            <div class="icon text-3xl"><component :is="config.icon" /></div>
            <div class="title">
              {{ config.title === 'buttonText' ? $t('upload.buttonText') : config.title }}
            </div>
          </div>
        </slot>
      </template>
    </a-upload>
  </div>
</template>
<script setup>
import { ref, inject, watch } from 'vue'
import tool from '@/utils/tool'
import { isArray } from 'lodash'
import { getFileUrl, uploadRequest } from '../js/utils'
import { Message } from '@arco-design/web-vue'

import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const props = defineProps({
  modelValue: { type: [ String, Number, Array ], default: () => {} }
})
const emit = defineEmits(['update:modelValue'])
const config = inject('config')
const storageMode = inject('storageMode')
const showImgList = ref([])
const signImage = ref()
const currentItem = ref({})

// 工具函数：获取完整的显示URL（用于预览）
const getDisplayUrl = (url) => {
  if (!url) return ''
  // 如果已经是完整URL，直接返回
  if (/^(http|https)/g.test(url)) {
    return url
  }
  // 否则拼接baseUrl
  return tool.attachUrl(url, 'LOCAL')
}

// 工具函数：获取存储的URL（相对路径）
const getStorageUrl = (url) => {
  if (!url) return ''
  // 如果已经是完整URL，提取相对路径部分
  if (/^(http|https)/g.test(url)) {
    try {
      const urlObj = new URL(url)
      return urlObj.pathname // 返回路径部分，如 /uploadfile/2026/02/xxx.png
    } catch (e) {
      return url
    }
  }
  return url
}

const uploadImageHandler = async (options) => {
  if (! options.fileItem) return
  if (! config.multiple) {
    currentItem.value = options.fileItem
  }
  const file = options.fileItem.file
  if (file.size > config.size) {
    Message.warning(file.name + ' ' + t('upload.sizeLimit'))
    currentItem.value = {}
    return
  }

  const result = await uploadRequest(file, 'image', 'uploadImage', config.requestData)

  if (result) {
    // 保存原始的相对路径用于存储到数据库
    const originalUrl = result.url
    
    // 为预览显示拼接完整URL
    if (!/^(http|https)/g.test(result.url)) {
      result.url = tool.attachUrl(result.url, storageMode[result.storage_mode])
    }
    
    if (! config.multiple) {
      // 存储相对路径到数据库（如果returnType是url）
      if (config.returnType === 'url') {
        signImage.value = getStorageUrl(originalUrl)
      } else {
        signImage.value = result[config.returnType]
      }
      emit('update:modelValue', signImage.value)
      // 更新显示用的URL
      currentItem.value.url = result.url
    } else {
      // 存储原始路径，但保留完整URL用于显示
      result.originalUrl = getStorageUrl(originalUrl)
      showImgList.value.push(result)
      let files = []
      files = showImgList.value.map(item => {
        if (config.returnType === 'url') {
          return item.originalUrl || getStorageUrl(item.url)
        }
        return item[config.returnType]
      })
      emit('update:modelValue', files)
    }
  }
}

const removeSignImage = () => {
  currentItem.value = {}
  signImage.value = undefined
  emit('update:modelValue', null)
}

const removeImage = (idx) => {
  showImgList.value.splice(idx, 1)
  let files = []
  files = showImgList.value.map(item => {
    return item[config.returnType]
  })
  emit('update:modelValue', files)
}

const init = async () => {
  if (config.multiple) {
    if (isArray(props.modelValue) && props.modelValue.length > 0) {
      const result = await props.modelValue.map(async (item) => {
        return await getFileUrl(config.returnType, item, storageMode)
      });
      const data = await Promise.all(result)
      if (config.returnType === 'url') {
        // 兼容处理：同时支持完整URL和相对路径
        showImgList.value = data.map(url => { 
          return { 
            url: getDisplayUrl(url),  // 显示用完整URL
            originalUrl: url  // 保留原始值
          } 
        })
      } else {
        showImgList.value = data.map(item => { return  { url: item.url } })
      }
    } else {
      showImgList.value = []
    }
  } else if (props.modelValue) {
    if (config.returnType === 'url') {
      signImage.value = props.modelValue
      // 兼容处理：显示时拼接完整URL
      currentItem.value.url = getDisplayUrl(props.modelValue)
    } else {
      const result = await getFileUrl(config.returnType, props.modelValue, storageMode)
      signImage.value = result.url
      currentItem.value.url = result.url
    }
    currentItem.value.percent = 100
    currentItem.value.status  = 'complete'
  } else {
    removeSignImage()
  }
}

watch(() => props.modelValue, (val) => {
  init()
}, {
  deep: true, immediate: true
})
</script>

<style lang="less" scoped>
.upload-skin {
  background-color: var(--color-fill-2);
  border: 1px dashed var(--color-fill-4);
  width: 130px; height: 130px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  .icon, .title
  {
    color: var(--color-text-3);
  }
}

.image-list {
  cursor: pointer; position: relative;
  background-color: var(--color-fill-2);
  width: 130px; height: 130px;
  .delete {
    position: absolute; z-index: 99; right: 3px; top: 3px; display: none;
  }

  .progress {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translateX(-50%) translateY(-50%);
  }
}

.image-list:hover {
  .delete {
    display: block;
  }
}
.upload-skin:hover {
  border: 1px dashed rgb(var(--primary-6));
}
</style>
