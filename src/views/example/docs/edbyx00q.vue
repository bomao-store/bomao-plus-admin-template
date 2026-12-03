<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form :model="form" :items="formItems" @updateValue="setFieldValue" />
  </div>
</template>

<script setup>
  import { ref, computed } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';
  //import { getFormItems } from '@/api/xxx';

  /** 表单数据 */
  const [form, _resetFields, _assignFields, setFieldValue] = useFormData({});

  /** 后端返回的表单项 */
  const apiItems = ref([]);

  /** 表单项 */
  const formItems = computed(() => {
    const items = [];
    apiItems.value.forEach((item) => {
      if (
        item.showCondition &&
        !new Function('form', `return (${item.showCondition})`)(form)
      ) {
        return;
      }
      items.push(item);
    });
    return items;
  });

  // 模拟请求后端接口获取表单项
  setTimeout(() => {
    apiItems.value = [
      { label: '用户名', prop: 'nickname', type: 'input', required: true },
      {
        label: '性别',
        prop: 'sex',
        type: 'dictSelect',
        props: { code: 'sex' },
        required: true
      },
      {
        label: '角色',
        prop: 'roles',
        type: 'multipleSelect',
        options: [
          { label: '管理员', value: 1 },
          { label: '普通用户', value: 2 },
          { label: '游客', value: 3 }
        ],
        required: true,
        // 例如后端增加字段 showCondition 存放判断的 js 代码
        showCondition: 'form.sex == "1"'
        // v1.2.0开始直接提供了 vIf 属性, 无需使用 computed
      },
      {
        label: '出生日期',
        prop: 'birthday',
        type: 'date',
        required: true,
        // 例如 roles 的选中值包含 1 或者 2 时才显示 birthday
        showCondition:
          'form.roles && (form.roles.includes(1) || form.roles.includes(2))'
      }
    ];
  }, 2000);
  // 实际项目一般是请求后端接口获取
  /*
    getFormItems().then((data) => {
        apiItems.value = data;
    }).catch((e) => {
        console.error(e.message);
    });
    */
</script>
