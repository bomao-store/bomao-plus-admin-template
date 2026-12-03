<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form :model="form" :items="items" @updateValue="setFieldValue" />
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';
  //import { listRoles } from '@/api/system/role';

  /** 表单数据 */
  const [form, _resetFields, _assignFields, setFieldValue] = useFormData({
    roles: []
  });

  /** 表单项 */
  const items = ref([
    {
      label: '角色',
      prop: 'roles',
      type: 'multipleSelect',
      options: [] // 选项数据先赋值空数组
    }
  ]);

  // 模拟异步获取选项数据
  setTimeout(() => {
    const rolesItem = items.value.find((item) => item.prop === 'roles');
    rolesItem.options = [
      { label: '管理员', value: 1 },
      { label: '普通用户', value: 2 },
      { label: '游客', value: 3 }
    ];
  }, 2000);
  // 实际项目一般是请求接口获取
  /*
    listRoles().then((list) => {
        const rolesItem = items.value.find((item) => item.prop === 'roles');
        rolesItem.options = list.map((d) => {
            return { label: d.roleName, value: d.roleId };
        });
    }).catch((e) => {
        console.error(e.message);
    });
    */
</script>
