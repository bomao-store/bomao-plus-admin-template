<template>
  <div style="padding: 12px">
    <user-select
      multiple
      clearable
      placeholder="请选择用户"
      v-model="userIds"
      :cache-data="cacheData"
      @select="handleSelect"
      :popper-props="{ destroyOnClose: true }"
    />
    <div style="margin-top: 20px">选中的数据:</div>
    <div>{{ userIds }}</div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import UserSelect from '@/components/UserSelect/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const userIds = ref();

  const cacheData = ref([]);

  const handleSelect = (data) => {
    cacheData.value = data;
  };
</script>
