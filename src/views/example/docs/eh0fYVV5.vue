<template>
  <div style="padding: 12px">
    <department-select
      popper-type="drawer"
      multiple
      clearable
      v-model="departmentIds"
      placeholder="请选择部门"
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
</script>
