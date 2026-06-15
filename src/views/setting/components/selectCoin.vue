<template>
  <div>
      <a-space>
        <a-select :placeholder="$t('setting.205')">
          <a-option>Beijing</a-option>
          <a-option>Shanghai</a-option>
          <a-option>Guangzhou</a-option>
          <a-option disabled>Disabled</a-option>
        </a-select>
      </a-space>
  </div>
</template>

<script>
import { ref, defineProps } from 'vue';
import currency from '@/api/setting/currency'
  export default  {
    setup(){
      const data = ref();
      const value = ref();
      currency.allCurrency().then(res=>{
        console.log(res);
        data.value = res;
      });

      return {
        value,
        data
      }
    }
  }
</script>