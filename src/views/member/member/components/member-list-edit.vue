<!-- 会员编辑弹窗 -->
<template>
  <ele-modal
    form
    :width="380"
    :title="isUpdate ? '修改会员' : '新建会员'"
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
      <el-form-item label="用户昵称" prop="nickName">
        <el-input
          clearable
          :maxlength="20"
          v-model="form.nickName"
          placeholder="请输入用户昵称"
        />
      </el-form-item>
      <el-form-item label="邮箱地址" prop="email">
        <el-input
          clearable
          :maxlength="100"
          v-model="form.email"
          placeholder="请输入邮箱地址"
        />
      </el-form-item>
      <el-form-item label="个人简介">
        <el-input
          :rows="4"
          type="textarea"
          :maxlength="200"
          v-model="form.introduction"
          placeholder="请输入个人简介"
        />
      </el-form-item>
      <el-form-item label="个人头像">
        <el-input
          :rows="4"
          type="textarea"
          :maxlength="255"
          v-model="form.avatar"
          placeholder="请输入个人头像"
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
  import { addMember, updateMember } from '@/api/member/member';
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
    nickName: '',
    email: '',
    introduction: '',
    avatar: ''
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    nickName: [
      {
        required: true,
        message: '请输入用户名',
        type: 'string',
        trigger: 'blur'
      }
    ],
    email: [
      {
        required: true,
        message: '请输入邮箱地址',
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
      const saveOrUpdate = isUpdate.value ? updateMember : addMember;
      saveOrUpdate(form)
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

  /** 修改赋值 */
  if (props.data) {
    assignFields(props.data);
    isUpdate.value = true;
  }
</script>
