<template>
  <div style="padding: 12px">
    <role-select
      popper-type="popper"
      :popper-width="880"
      :popper-height="460"
      multiple
      clearable
      v-model="roleIds"
      placeholder="请选择角色"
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
</script>
