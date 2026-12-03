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
        item.showConditionName &&
        form[item.showConditionName] != item.showConditionValue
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
        // 例如后端增加两个字段 showConditionName 和 showConditionValue
        showConditionName: 'sex',
        showConditionValue: '1'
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
