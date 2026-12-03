<!-- 开通会员弹窗 -->
<template>
  <ele-modal
    form
    :width="380"
    title="开通会员"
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
      <el-form-item label="当前会员" prop="isAgent">
        <el-radio-group v-model="form.isAgent">
          <el-radio :value="0">关闭会员</el-radio>
          <el-radio :value="1">开启会员</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="会员套餐" prop="agentPackageId">
        <el-select
          clearable
          filterable
          class="ele-fluid"
          v-model="form.agentPackageId"
          placeholder="请选择会员套餐"
        >
          <el-option
            v-for="item in agentPackageList"
            :key="item.value"
            :value="item.value"
            :label="item.label"
          />
        </el-select>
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
  import { listAgentPackages } from '@/api/marketing/agent-package';

  /** 会员套餐选项 */
  interface AgentPackageOption {
    value?: number;
    label?: string;
  }

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: Member | null;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  const { modalProps, closeModal } = useModal();

  /** 会员套餐列表 */
  const agentPackageList = ref<AgentPackageOption[]>([]);

  /** 提交状态 */
  const loading = ref(false);

  /** 表单组件 */
  const formRef = ref<FormInstance | null>(null);

  /** 表单数据 */
  const [form, _resetFields, assignFields] = useFormData<Member>({
    id: void 0,
    isAgent: 0,
    agentPackageId: void 0,
    agentExpireDate: void 0
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    isAgent: [
      {
        required: true,
        message: '请选择是否开启会员',
        type: 'number',
        trigger: 'change'
      }
    ]
  });

  /** 查询会员套餐 */
  listAgentPackages()
    .then((list) => {
      agentPackageList.value = list.map((d) => {
        return {
          value: d.agentId,
          label: d.packageName
        };
      });
    })
    .catch((e) => {
      EleMessage.error({ message: e.message, plain: true });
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
  }
</script>
