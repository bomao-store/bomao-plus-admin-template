<!-- 客户备注弹窗 -->
<template>
  <ele-modal
    form
    :width="380"
    :title="isUpdate ? '修改客户备注' : '添加客户备注'"
    :loading="loading"
    v-bind="modalProps"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-position="top"
      @submit.prevent=""
    >
      <el-form-item label="客户备注" prop="tags">
        <el-input
          :rows="6"
          type="textarea"
          v-model="form.tags"
          placeholder="请输入客户备注"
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
  import { updateMember } from '@/api/member/member';
  import type { Member } from '@/api/member/member/model';

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: Member | null;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  const { modalProps, closeModal } = useModal();

  /** 是否是修改 */
  const isUpdate = ref(false);

  /** 提交状态 */
  const loading = ref(false);

  /** 表单组件 */
  const formRef = ref<FormInstance | null>(null);

  /** 表单数据 */
  const [form, _resetFields, assignFields] = useFormData<Member>({
    id: void 0,
    tags: void 0
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    tags: [
      {
        required: true,
        message: '请输入客户备注信息',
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
      updateMember(form)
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
    isUpdate.value = true;
  }
</script>
