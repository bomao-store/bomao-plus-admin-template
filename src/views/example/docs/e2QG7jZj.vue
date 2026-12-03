<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form
      :model="form"
      :items="items"
      :grid="{ span: 12 }"
      @updateValue="setFieldValue"
    >
      <template #userBirthday="{ item, modelValue, updateValue }">
        <el-select
          :placeholder="'请选择' + item.label"
          v-bind="item.props || {}"
          :modelValue="modelValue"
          @update:modelValue="updateValue"
          class="ele-fluid"
        >
          <el-option value="2021-01-01" label="2021-01-01" />
          <el-option value="2022-02-02" label="2022-02-02" />
          <el-option value="2023-03-03" label="2023-03-03" />
        </el-select>
        <!-- 如果不考虑 type 为 userBirthday 会给多个表单项使用可以简写为 -->
        <!-- <el-select v-model="form.birthday" placeholder="请选择出生日期" ...... -->

        <!-- 插槽参数 item 为表单项配置数据, model 为表单数据(传给 ProForm 的 model), 
                 modelValue 为表单项的 prop 对应的表单数据, updateValue 用于更新表单数据, 
                 参数 modelValue 为 v1.3.0 新增, 之前版本可使用 model 参数获取对应表单数据: -->
        <!-- <el-select :modelValue="model[item.prop]" ...... -->
      </template>
    </pro-form>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';

  /** 表单数据 */
  const [form, _resetFields, _assignFields, setFieldValue] = useFormData({
    account: '',
    name: '',
    birthday: ''
  });

  /** 表单项 */
  const items = ref([
    { label: '账号', prop: 'account', type: 'input', required: true },
    { label: '姓名', prop: 'name', type: 'input', required: true },
    // type 指定为自定义的表单项类型 'userBirthday'
    {
      label: '出生日期',
      prop: 'birthday',
      type: 'userBirthday',
      required: true,
      // 还可以通过 props 自定义组件的属性
      props: {
        clearable: false,
        filterable: true
      }
    },
    // 自定义的 type 还可以复用
    {
      label: '入职日期',
      prop: 'entryDate',
      type: 'userBirthday',
      required: true,
      // 还可以为组件设置不同的属性
      props: {
        multiple: true
      }
    }
  ]);
</script>
