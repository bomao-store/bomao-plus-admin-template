<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form
      :model="form"
      :items="items"
      :item-type-data="itemTypeData"
      @updateValue="setFieldValue"
    />
  </div>
</template>

<script setup>
  import { ref, markRaw } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';
  // 引入需要添加的组件
  import { ElInputTag } from 'element-plus';
  import 'element-plus/es/components/input-tag/style/index'; // 以及组件的样式

  /** 表单数据 */
  const [form, _resetFields, _assignFields, setFieldValue] = useFormData({
    account: '',
    name: '',
    tags: [],
    interest: []
  });

  /** 表单项 */
  const items = ref([
    { label: '账号', prop: 'account', type: 'input', required: true },
    { label: '姓名', prop: 'name', type: 'input', required: true },
    // type 指定为自定义的表单项类型 'userTags'
    {
      label: '个性标签',
      prop: 'tags',
      type: 'userTags',
      required: true,
      // 还可以通过 props 自定义组件的属性
      props: {
        clearable: false,
        max: 3
      }
    },
    // 自定义的 type 还可以复用
    {
      label: '兴趣爱好',
      prop: 'interest',
      type: 'userTags',
      required: true,
      // 还可以为组件设置不同的属性
      props: {
        clearable: true
      }
    }
  ]);

  /** 增加自定义组件 */
  const itemTypeData = ref([
    {
      type: 'userTags',
      component: markRaw(ElInputTag),
      //component: 'ElInputTag',  // 如果组件已全局安装可以写名称
      // 组件的默认属性
      defaultProps: ({ item }) => ({
        clearable: true,
        placeholder: `请输入${item.label ?? ''}, 按 Enter 添加多个`
      }),
      // 组件的强制保留属性
      reservedProps: ({ modelValue, updateModelValue }) => ({
        modelValue: modelValue,
        'onUpdate:modelValue': updateModelValue
      }),
      // 表单必填校验触发方式, 默认 'change'
      requiredTrigger: 'blur',
      // 是否渲染 label 属性在默认插槽中(展示型组件可能需要开启)
      renderLabelText: false,
      // 是否是容器组件
      isContainer: false,
      // 容器组件在表单构建中是否可选中(父子型的容器组件子级可能需要开启)
      containerSelectable: false
    }
  ]);
</script>
