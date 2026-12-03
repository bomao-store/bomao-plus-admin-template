<!-- 兑换码编辑弹窗 -->
<template>
  <ele-modal
    form
    :width="380"
    :title="isUpdate ? '修改兑换码' : '生成兑换码'"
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
      <el-form-item label="兑换类型" prop="voucherType">
        <el-radio-group v-model="form.voucherType">
          <el-radio :value="1">兑换余额</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="兑换金额" prop="money">
        <el-input-number
          :min="0"
          :max="99999"
          class="ele-fluid"
          v-model="form.money"
          placeholder="请输入兑换金额"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item v-if="isUpdate" label="兑换码" prop="content">
        <el-input
          :rows="4"
          type="textarea"
          :maxlength="160"
          v-model="form.content"
          placeholder="请输入兑换码"
        />
      </el-form-item>
      <el-form-item label="卡券状态" prop="status">
        <el-select clearable placeholder="选择卡券状态" v-model="form.status">
          <el-option :value="0" label="关闭卡券" />
          <el-option :value="1" label="等待出售" />
          <el-option :value="2" label="已被出售" />
        </el-select>
      </el-form-item>
      <el-form-item v-if="!isUpdate" label="生成数量" prop="amount">
        <el-input-number
          :min="0"
          :max="99999"
          class="ele-fluid"
          v-model="form.amount"
          placeholder="请输入生成数量"
          controls-position="right"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <btn-items :items="footerItems" />
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { computed, reactive, ref } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import type { ButtonItem } from 'ele-admin-plus/es/ele-buttons/types';
  import { useFormData } from '@/utils/use-form-data';
  import { addVoucher, updateVoucher } from '@/api/marketing/voucher';
  import type { Voucher } from '@/api/marketing/voucher/model';

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: Voucher | null;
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

  /** 是否已生成卡密 */
  const isCardData = ref(false);

  /** 生成的卡密列表 */
  const voucherList = ref<Voucher[]>([]);

  /** 表单数据 */
  const [form, _resetFields, assignFields] = useFormData<Voucher>({
    id: void 0,
    voucherType: 1,
    money: void 0,
    status: 1,
    content: '',
    amount: void 0
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    voucherType: [
      {
        required: true,
        message: '请选择兑换类型',
        type: 'number',
        trigger: 'change'
      }
    ],
    money: [
      {
        required: true,
        message: '请选择兑换的金额',
        type: 'number',
        trigger: 'change'
      }
    ],
    content: [
      {
        required: true,
        message: '请输入卡密内容',
        type: 'string',
        trigger: 'blur'
      }
    ],
    status: [
      {
        required: true,
        message: '请选择状态',
        type: 'number',
        trigger: 'change'
      }
    ],
    amount: [
      {
        required: true,
        message: '请输入生成数量',
        type: 'number',
        trigger: 'change'
      }
    ]
  });

  /** 弹窗底部按钮 */
  const footerItems = computed<ButtonItem[]>(() => {
    const items: ButtonItem[] = [
      { preset: 'cancel', onClick: () => closeModal() }
    ];
    if (isCardData.value) {
      items.push({ title: '复制卡密', onClick: () => onCopyCard() });
    }
    items.push({
      preset: 'save',
      title: isUpdate.value ? '保存' : '生成卡密',
      props: { loading: loading.value },
      onClick: () => save()
    });
    return items;
  });

  /** 复制文本 */
  const copy = async (text: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      EleMessage.success({ message: '已成功复制', plain: true });
    } catch {
      EleMessage.error({ message: '复制失败', plain: true });
    }
  };

  /** 复制卡密并关闭 */
  const onCopyCard = async () => {
    if (voucherList.value.length >= 1) {
      const cardContents = voucherList.value
        .map((voucher) => voucher.content)
        .join('\n');
      await copy(cardContents);
      closeModal();
      emit('done');
    }
  };

  /** 保存编辑 */
  const save = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      loading.value = true;
      if (isUpdate.value) {
        updateVoucher(form)
          .then((msg) => {
            loading.value = false;
            EleMessage.success({ message: msg, plain: true });
            emit('done');
            closeModal();
          })
          .catch((e) => {
            loading.value = false;
            EleMessage.error({ message: e.message, plain: true });
          });
        return;
      }
      addVoucher(form)
        .then((data) => {
          loading.value = false;
          EleMessage.success({
            message: '卡密生成成功、点击下方按钮进行复制。',
            plain: true
          });
          isCardData.value = true;
          voucherList.value = Array.isArray(data) ? (data as Voucher[]) : [];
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
