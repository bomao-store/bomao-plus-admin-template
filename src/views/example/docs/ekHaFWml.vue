<template>
  <div style="padding: 12px">
    <el-button @click="showDepartmentSelect = true">打开选择器</el-button>
    <department-select
      multiple
      view-type="picker"
      v-model:visible="showDepartmentSelect"
      @select="handleSelect"
      :popper-props="{ destroyOnClose: true }"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import DepartmentSelect from '@/components/DepartmentSelect/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const showDepartmentSelect = ref(false);

  const handleSelect = (data) => {
    console.log('选中的数据:', data);
  };
</script>
