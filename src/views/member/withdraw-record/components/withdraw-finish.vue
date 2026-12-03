<!-- 完成提现弹窗 -->
<template>
  <ele-modal
    form
    :width="380"
    title="完成提现"
    :loading="loading"
    v-bind="modalProps"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="90px"
      @submit.prevent=""
    >
      <el-form-item label="提现状态" prop="status">
        <el-select
          clearable
          class="ele-fluid"
          v-model="form.status"
          placeholder="请选择处理结果"
        >
          <el-option :value="0" label="等待提现" />
          <el-option :value="1" label="提现完成" />
          <el-option :value="2" label="提现错误" />
        </el-select>
      </el-form-item>
      <el-form-item label="提现说明" prop="summary">
        <el-input
          :rows="4"
          type="textarea"
          :maxlength="200"
          v-model="form.summary"
          placeholder="请输入提现说明"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <btn-items
        :items="[
          { preset: 'cancel', onClick: () => handleCancel() },
          { preset: 'save', onClick: () => handleSave() }
        ]"
      />
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { ref, reactive } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import { useFormData } from '@/utils/use-form-data';
  import { updateFinishWithdraw } from '@/api/member/withdraw-record';
  import type { WithdrawRecord } from '@/api/member/withdraw-record/model';

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: WithdrawRecord | null;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  const { modalProps, closeModal } = useModal();

  /** 提交状态 */
  const loading = ref(false);

  /** 表单组件 */
  const formRef = ref<FormInstance | null>(null);

  /** 表单数据 */
  const [form, _resetFields, assignFields] = useFormData<WithdrawRecord>({
    id: void 0,
    money: void 0,
    memberId: void 0,
    status: 0,
    summary: ''
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    status: [
      {
        required: true,
        message: '请选择提现状态',
        type: 'number',
        trigger: 'change'
      }
    ],
    summary: [
      {
        required: true,
        message: '请输入提现说明',
        type: 'string',
        trigger: 'blur'
      }
    ]
  });

  /** 关闭弹窗 */
  const handleCancel = () => {
    closeModal();
  };

  /** 保存编辑 */
  const handleSave = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      loading.value = true;
      updateFinishWithdraw(form)
        .then((msg) => {
          loading.value = false;
          EleMessage.success({ message: msg, plain: true });
          emit('done');
          handleCancel();
        })
        .catch((e) => {
          loading.value = false;
          EleMessage.error({ message: e.message, plain: true });
        });
    });
  };

  /** 回显数据 */
  if (props.data) {
    assignFields(props.data);
  }
</script>
