<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form :model="form" :items="items" @updateValue="setFieldValue">
      <template #demoWrapper="{ item, proForm }">
        <div
          style="
            border: 6px dashed blue;
            border-radius: 12px;
            margin-bottom: 12px;
          "
          v-bind="item.props || {}"
        >
          <div style="border-bottom: 6px dashed blue; line-height: 36px">
            我是自定义容器: {{ item.label }}
          </div>
          <div style="padding: 22px">
            <!-- 需要的属性都已封装在插槽参数 proForm 中 -->
            <ChildrenRender v-bind="proForm || {}" />
            <!-- v1.3.0 之前的版本插槽参数 proForm 并未完全包含 ChildrenRender 需要的属性, 
                         需要手动补充一些属性, 示例: -->
            <!--
                    <ChildrenRender
                        :item="item"
                        :model="model"
                        v-bind="proForm || {}"
                        :parentItem="item"
                        :grid="item.grid"
                        :rowProps="item.rowProps"
                        @updateItemValue="proForm.updateItemValue"
                    />
                    -->
          </div>
        </div>
      </template>
    </pro-form>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';
  import { ChildrenRender } from '@/components/ProForm/util';

  /** 表单数据 */
  const [form, _resetFields, _assignFields, setFieldValue] = useFormData({
    account: '',
    name: '',
    birthday: ''
  });

  /** 表单项 */
  const items = ref([
    { label: '账号', prop: 'account', type: 'input', required: true },
    // type 指定为自定义的容器类型 'demoWrapper'
    {
      type: 'demoWrapper',
      prop: 'demoWrapper1',
      // 标识是容器或展示组件就不会包裹 ElFormItem
      itemType: 'container', // 还可为 view 标识为展示组件
      label: '容器一',
      children: [
        { label: '姓名', prop: 'name', type: 'input', required: true },
        { label: '出生日期', prop: 'birthday', type: 'date', required: true }
      ],
      props: { style: { background: 'red' } }
    },
    // 自定义的容器 type 也可以复用
    {
      type: 'demoWrapper',
      prop: 'demoWrapper2',
      itemType: 'container',
      label: '容器二',
      children: [
        { label: '职位', prop: 'job', type: 'input', required: true },
        { label: '角色', prop: 'rol', type: 'input', required: true }
      ],
      props: { style: { background: 'orange' } }
    }
  ]);
</script>
