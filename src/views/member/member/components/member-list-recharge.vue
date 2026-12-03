<!-- 余额充值弹窗 -->
<template>
  <ele-modal
    form
    :width="380"
    title="余额充值"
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
      <el-form-item label="会员余额">
        <el-input
          disabled
          :model-value="form.balance"
          placeholder="请输入会员余额"
        />
      </el-form-item>
      <el-form-item label="操作类型" prop="rechargeType">
        <el-radio-group v-model="form.rechargeType">
          <el-radio :value="0">充值余额</el-radio>
          <el-radio :value="1">扣除余额</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item
        :label="form.rechargeType === 0 ? '充值金额' : '扣除金额'"
        prop="money"
      >
        <el-input-number
          class="ele-fluid"
          :placeholder="
            form.rechargeType === 0
              ? '请输入要充值的金额'
              : '请输入要扣除的金额'
          "
          v-model="form.money"
          :min="0"
          :max="100000000"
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
  import { updateRechargeBalance } from '@/api/member/member';
  import type { Member, RechargeField } from '@/api/member/member/model';

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: Member | null;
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
  const [form, _resetFields, assignFields] = useFormData<RechargeField>({
    id: void 0,
    rechargeType: 0,
    balance: void 0,
    money: void 0
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    rechargeType: [
      {
        required: true,
        message: '请选择操作类型',
        type: 'number',
        trigger: 'change'
      }
    ],
    money: [
      {
        required: true,
        message: '请输入操作金额',
        type: 'number',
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
      updateRechargeBalance(form)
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
    form.rechargeType = 0;
  }
</script>
