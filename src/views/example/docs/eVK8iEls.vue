<template>
  <div style="padding: 12px">
    <department-select
      clearable
      v-model="departmentId"
      placeholder="请选择部门"
    />
    <div style="margin-top: 20px">选中的数据:</div>
    <div>{{ departmentId }}</div>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import DepartmentSelect from '@/components/DepartmentSelect/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const departmentId = ref();
</script>
