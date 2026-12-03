<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form :model="form" :items="items" @updateValue="setFieldValue">
      <template #nameLabel>
        <ele-tooltip content="姓名需要为2~8位的字符">
          <el-icon
            :size="15"
            style="align-self: center; margin-right: 4px; cursor: help"
          >
            <Warning />
          </el-icon>
        </ele-tooltip>
        <span>姓名</span>
      </template>
    </pro-form>
  </div>
</template>

<script setup>
  import { ref } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';
  import { Warning } from '@element-plus/icons-vue';

  /** 表单数据 */
  const [form, _resetFields, _assignFields, setFieldValue] = useFormData({
    account: '',
    name: ''
  });

  /** 表单项 */
  const items = ref([
    { label: '账号', prop: 'account', type: 'input', required: true },
    {
      prop: 'name',
      type: 'input',
      itemSlots: {
        label: 'nameLabel'
      },
      itemProps: {
        // 还可以设置 ElFormItem 的更多属性
        labelWidth: '100px',
        for: ' ',
        // 例如设置样式
        style: {
          marginBottom: '0px'
        },
        // 例如增加 class 设置验证错误提示为气泡类型
        class: 'pro-form-error-popper',
        required: true
      }
    }
  ]);
</script>
