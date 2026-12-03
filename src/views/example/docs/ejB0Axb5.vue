<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form :model="form" :items="items" @updateValue="setFieldValue" />
  </div>
</template>

<script setup>
  import { ref, computed } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';
  import { listRoles } from '@/api/system/role';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  /** 表单数据 */
  const [form, _resetFields, _assignFields, setFieldValue] = useFormData({
    roles: []
  });

  /** 角色数据 */
  const roleData = ref([]);

  /** 表单项 */
  const items = computed(() => {
    return [
      {
        label: '角色',
        prop: 'roles',
        type: 'multipleSelect',
        // 选项数据
        options: roleData.value.map((d) => {
          return { label: d.roleName, value: d.roleId };
        })
      }
    ];
  });

  listRoles()
    .then((list) => {
      roleData.value = list;
    })
    .catch((e) => {
      console.error(e.message);
    });
</script>
