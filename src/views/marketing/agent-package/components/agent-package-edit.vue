<!-- 会员套餐编辑弹窗 -->
<template>
  <ele-modal
    form
    :width="380"
    :title="isUpdate ? '修改会员套餐' : '添加会员套餐'"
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
      <el-form-item label="套餐名称" prop="packageName">
        <el-input
          clearable
          :maxlength="50"
          v-model="form.packageName"
          placeholder="请输入会员套餐名称"
        />
      </el-form-item>
      <el-form-item label="套餐介绍" prop="description">
        <el-input
          type="textarea"
          :maxlength="255"
          :autosize="{ minRows: 3, maxRows: 5 }"
          v-model="form.description"
          placeholder="请输入套餐介绍"
        />
      </el-form-item>
      <el-form-item label="套餐价格" prop="price">
        <div style="display: flex; align-items: center; gap: 8px; width: 100%">
          <el-input-number
            :min="0"
            :max="999999"
            class="ele-fluid"
            v-model="form.price"
            placeholder="请输入套餐价格"
            controls-position="right"
          />
          <span>元</span>
        </div>
      </el-form-item>
      <el-form-item label="套餐原价" prop="costPrice">
        <div style="display: flex; align-items: center; gap: 8px; width: 100%">
          <el-input-number
            :min="0"
            :max="999999"
            class="ele-fluid"
            v-model="form.costPrice"
            placeholder="请输入套餐原价"
            controls-position="right"
          />
          <span>元</span>
        </div>
      </el-form-item>
      <el-form-item label="套餐时长" prop="billingCycleDays">
        <div style="display: flex; align-items: center; gap: 8px; width: 100%">
          <el-input-number
            :min="0"
            :max="999999"
            class="ele-fluid"
            v-model="form.billingCycleDays"
            placeholder="请输入套餐时长"
            controls-position="right"
          />
          <span>天</span>
        </div>
      </el-form-item>
      <el-form-item label="套餐状态" prop="status">
        <el-radio-group v-model="form.status">
          <el-radio :value="0">下架套餐</el-radio>
          <el-radio :value="1">上架套餐</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <btn-items
        :items="[
          { preset: 'cancel', onClick: () => handleCancel() },
          { preset: 'save', onClick: () => save() }
        ]"
      />
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import { useFormData } from '@/utils/use-form-data';
  import {
    addAgentPackage,
    updateAgentPackage
  } from '@/api/marketing/agent-package';
  import type { AgentPackage } from '@/api/marketing/agent-package/model';

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: AgentPackage | null;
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
  const [form, _resetFields, assignFields] = useFormData<AgentPackage>({
    agentId: void 0,
    packageName: '',
    description: '',
    price: void 0,
    costPrice: void 0,
    commissionRate: void 0,
    privileges: '',
    billingCycleDays: void 0,
    status: 0
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    packageName: [
      {
        required: true,
        message: '请输入会员套餐名称',
        type: 'string',
        trigger: 'blur'
      }
    ],
    description: [
      {
        required: true,
        message: '请输入会员套餐说明',
        type: 'string',
        trigger: 'blur'
      }
    ],
    price: [
      {
        required: true,
        message: '请输入会员价格',
        type: 'number',
        trigger: 'change'
      }
    ],
    costPrice: [
      {
        required: true,
        message: '请输入套餐原价',
        type: 'number',
        trigger: 'change'
      }
    ],
    billingCycleDays: [
      {
        required: true,
        message: '请输入开通时长',
        type: 'number',
        trigger: 'change'
      }
    ],
    status: [
      {
        required: true,
        message: '请选择状态',
        type: 'number',
        trigger: 'change'
      }
    ]
  });

  /** 关闭弹窗 */
  const handleCancel = () => {
    closeModal();
  };

  /** 保存编辑 */
  const save = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      loading.value = true;
      const saveOrUpdate = isUpdate.value
        ? updateAgentPackage
        : addAgentPackage;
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
