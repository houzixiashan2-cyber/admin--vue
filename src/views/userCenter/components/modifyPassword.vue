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
  <a-form class="w-full md:w-full mt-3" :model="password" @submit="modifyPassword">
    <a-form-item
      :label="$t('user.t10')"
      field="oldPassword"
      label-col-flex="80px"
      :rules="[{ required: true, message:$t('user.t11')}]"
    >
      <a-input-password
        v-model="password.oldPassword"
        allow-clear
        autocomplete="off"
      />
    </a-form-item>
    <a-form-item
      :label="$t('user.t12')"
      field="newPassword"
      label-col-flex="80px"
      :rules="[{ required: true, message: $t('user.t13')}]"
    >
      <a-input-password
        v-model="password.newPassword"
        @input="checkSafe"
        @clear="() => passwordSafePercent = 0"
        autocomplete="off"
        allow-clear
      />
    </a-form-item>
    <a-form-item :label="$t('user.t14')" label-col-flex="80px">
      <a-progress
        :steps="3"
        status="success"
        :percent="passwordSafePercent"
        animation
        :show-text="false"
      />
    </a-form-item>
    <a-form-item
      :label="$t('user.t15')"
      field="newPassword_confirmation"
      label-col-flex="80px"
      :rules="[{ required: true, message:$t('user.t16') }]"
    >
      <a-input-password
        allow-clear
        v-model="password.newPassword_confirmation"
        autocomplete="off"
      />
    </a-form-item>
    <a-form-item label-col-flex="80px">
      <a-button html-type="submit" type="primary">{{$t('user.t17')}}</a-button>
    </a-form-item>
  </a-form>

  <a-modal v-model:visible="visible" @ok="resetLogin">
    <template #title>{{$t('user.t18')}}</template>
    {{ $t('user.t19') }}.
  </a-modal>
</template>

<script setup>
  import { ref, reactive } from 'vue'
  import {useI18n} from 'vue-i18n'
  import { Message } from '@arco-design/web-vue'
  import user from '@/api/system/user'
  import tool from '@/utils/tool'
  const{t}=useI18n();
  const password = reactive({
    oldPassword: '',
    newPassword: '',
    newPassword_confirmation: ''
  })

  const visible = ref(false)
  const passwordSafePercent = ref(0)

  const resetLogin = () => {
    window.location.href = '/'
  }

  const modifyPassword = async (data) => {
    if (! data.errors) {
      if (data.values.newPassword !== data.values.newPassword_confirmation) {
        Message.error(t("user.t20"))
        return
      }
      const response = await user.modifyPassword(data.values)
      if (response.success) {
        tool.local.clear()
        visible.value = true
      } else {
        Message.error(response.message)
      }
    }
  }

  const checkSafe = (password) => {
    if (password.length < 1) {
      passwordSafePercent.value = 0
      return
    }

    if (! (password.length >= 6) ) {
      passwordSafePercent.value = 0
      return 
    }

    passwordSafePercent.value = 0.1

    if (/\d/.test(password)) {
      passwordSafePercent.value += 0.1
    }

    if (/[a-z]/.test(password)) {
      passwordSafePercent.value += 0.1
    }

    if (/[A-Z]/.test(password)) {
      passwordSafePercent.value += 0.3
    }

    if (/[`~!@#$%^&*()_+<>?:"{},./;'[\]]/.test(password)) {
      passwordSafePercent.value += 0.4
    }
  }
</script>