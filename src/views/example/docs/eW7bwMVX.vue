<template>
  <div style="padding: 12px">
    <el-button @click="showRoleSelect = true">打开选择器</el-button>
    <role-select
      multiple
      view-type="picker"
      v-model:visible="showRoleSelect"
      @select="handleSelect"
      :popper-props="{ destroyOnClose: true }"
    />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import RoleSelect from '@/components/RoleSelect/index.vue';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const showRoleSelect = ref(false);

  const handleSelect = (data) => {
    console.log('选中的数据:', data);
  };
</script>
