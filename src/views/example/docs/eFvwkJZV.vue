<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form :model="form" :items="formItems" @updateValue="setFieldValue" />
    <div>
      <el-link type="primary" underline="never" @click="isExpand = !isExpand">
        <template v-if="isExpand">
          <span>收起</span>
          <el-icon style="vertical-align: -1px">
            <ArrowUp />
          </el-icon>
        </template>
        <template v-else>
          <span>展开</span>
          <el-icon style="vertical-align: -2px">
            <ArrowDown />
          </el-icon>
        </template>
      </el-link>
    </div>
  </div>
</template>

<script setup>
  import { ref, computed } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';
  import { ArrowDown, ArrowUp } from '@/components/icons';

  /** 是否展开 */
  const isExpand = ref(false);

  /** 表单数据 */
  const [form, _resetFields, _assignFields, setFieldValue] = useFormData({
    nickname: '',
    sex: void 0,
    roles: []
  });

  /** 表单项 */
  const items = ref([
    { label: '用户名', prop: 'nickname', type: 'input', required: true },
    {
      label: '性别',
      prop: 'sex',
      type: 'dictSelect',
      props: { code: 'sex' },
      required: true,
      // 例如增加字段 showOnExpand 表示在展开后才显示
      showOnExpand: true
      // v1.2.0之后可以不使用 computed 直接使用 vIf
      //vIf: () => isExpand.value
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
      // 例如增加字段 showOnExpand 表示在展开后才显示
      showOnExpand: true
    }
  ]);

  /** 当前展示的表单项 */
  const formItems = computed(() => {
    if (isExpand.value) {
      return items.value;
    }
    return items.value.filter((item) => !item.showOnExpand);
  });
</script>
