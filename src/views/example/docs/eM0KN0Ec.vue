<template>
  <div style="padding: 12px">
    <department-select
      multiple
      clearable
      placeholder="请选择部门"
      v-model="departmentIds"
      :cache-data="cacheData"
      @select="handleSelect"
      :popper-props="{ destroyOnClose: true }"
    />
    <div style="margin-top: 20px">选中的数据:</div>
    <div>{{ departmentIds }}</div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import DepartmentSelect from '@/components/DepartmentSelect/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const departmentIds = ref();

  const cacheData = ref([]);

  const handleSelect = (data) => {
    cacheData.value = data;
  };
</script>
