<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form
      :model="form"
      :items="items"
      :footer="true"
      @updateValue="setFieldValue"
      @submit="onSubmit"
      @reset="resetFields"
    />
    <el-button @click="setData">赋值表单</el-button>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';
  //import { getFormItems } from '@/api/xxx';

  /** 表单数据 */
  const [form, resetFields, _assignFields, setFieldValue] = useFormData({});
  // 后端返回 items 时不方便设置 useFormData 的每个字段初始值可以不设置

  /** 表单项 */
  const items = ref([]);

  // 模拟请求后端接口获取表单项
  setTimeout(() => {
    items.value = [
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
        required: true
      }
    ];
  }, 2000);
  // 实际项目一般是请求后端接口获取
  /*
    getFormItems().then((data) => {
        items.value = data;
        // 如果后端接口返回的字段与 ProForm 的字段不一致, 可以 map 转换下
        items.value = data.map((item) => {
            return {
                ...item,
                label: item.title,  // 例如 label 属性名后端是 title
                prop: item.field  // 例如 prop 属性名后端是 field
            };
        });
    }).catch((e) => {
        console.error(e.message);
    });
    */

  /** 提交 */
  const onSubmit = () => {
    console.log('form:', JSON.stringify(form));
  };

  /** 赋值表单 */
  const setData = () => {
    // useFormData 没有设置每个字段初始值时就无法使用 _assignFields 方法赋值
    // 要使用原生的 Object.assign
    Object.assign(form, {
      nickname: '管理员',
      sex: '1',
      roles: [1, 2]
    });
    // 因为 _assignFields 是赋值不改变初始值 initValue 的字段数量
  };
</script>
