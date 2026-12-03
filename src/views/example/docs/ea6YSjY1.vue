<!-- 显示 4 列的搜索表单, 操作按钮所在的 el-col 自动计算 offset 保证一直靠右 -->
<template>
  <div style="padding: 16px 16px 0 16px">
    <pro-form
      ref="proFormRef"
      :model="form"
      :items="formItems"
      @updateValue="setFieldValue"
      :grid="{ span: gridSpan }"
      :footer="true"
      :footer-props="{ labelWidth: '0px' }"
      :footer-col-props="{
        span: gridSpan,
        offset: (gridNumber - (formItems.length % gridNumber) - 1) * gridSpan
      }"
    >
      <template #footer>
        <div
          style="
            flex: 1;
            display: flex;
            align-items: center;
            justify-content: flex-end;
          "
        >
          <el-button @click="resetFields">重置</el-button>
          <el-button type="primary" @click="submitForm">查询</el-button>
          <el-link
            type="primary"
            underline="never"
            @click="isExpand = !isExpand"
            style="margin-left: 12px"
          >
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
      </template>
    </pro-form>
  </div>
</template>

<script setup>
  import { ref, computed } from 'vue';
  import { useFormData } from '@/utils/use-form-data';
  import ProForm from '@/components/ProForm/index.vue';
  import { ArrowDown, ArrowUp } from '@/components/icons';
  /** 列数 */
  const gridNumber = 4;
  /** 列数转为 el-col 的 span 值 */
  const gridSpan = 24 / gridNumber;

  /** 表单实例 */
  const proFormRef = ref(null);

  /** 是否展开 */
  const isExpand = ref(false);

  /** 表单数据 */
  const [form, resetFields, _assignFields, setFieldValue] = useFormData({
    username: '',
    nickname: '',
    sex: void 0,
    phone: '',
    roles: []
  });

  /** 表单项 */
  const items = ref([
    { label: '用户账号', prop: 'username', type: 'input' },
    { label: '用户名', prop: 'nickname', type: 'input' },
    {
      label: '性别',
      prop: 'sex',
      type: 'dictSelect',
      props: { code: 'sex' },
      // 增加字段 showOnExpand 表示在展开后才显示
      showOnExpand: true
    },
    { label: '手机号', prop: 'phone', type: 'input', showOnExpand: true },
    {
      label: '角色',
      prop: 'roles',
      type: 'multipleSelect',
      options: [
        { label: '管理员', value: 1 },
        { label: '普通用户', value: 2 },
        { label: '游客', value: 3 }
      ],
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

  /** 提交表单 */
  const submitForm = () => {
    proFormRef.value?.validate?.((valid) => {
      if (valid) {
        console.log('表单验证通过:', JSON.stringify(form));
      }
    });
  };
</script>
