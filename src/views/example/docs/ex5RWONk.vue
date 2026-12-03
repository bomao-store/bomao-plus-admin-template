<template>
  <div style="padding: 12px">
    <role-select
      multiple
      clearable
      placeholder="请选择角色"
      v-model="roleIds"
      :cache-data="cacheData"
      @select="handleSelect"
      :popper-props="{ destroyOnClose: true }"
    />
    <div style="margin-top: 20px">选中的数据:</div>
    <div>{{ roleIds }}</div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import RoleSelect from '@/components/RoleSelect/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const roleIds = ref();

  const cacheData = ref([]);

  const handleSelect = (data) => {
    cacheData.value = data;
  };
</script>
