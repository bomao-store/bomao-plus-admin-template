<!-- 审核通过分销商 -->
<template>
  <ele-modal
    form
    :width="460"
    title="审核通过分销商"
    :loading="loading"
    v-bind="modalProps"
  >
    <el-alert
      v-if="data?.memberEmail"
      :title="`${data.memberNickName || ''} ${data.memberEmail}`"
      type="info"
      :closable="false"
      style="margin-bottom: 16px"
    />
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="110px"
      @submit.prevent=""
    >
      <el-form-item label="默认加价比例" prop="defaultMarkupPercent">
        <el-input-number
          v-model="form.defaultMarkupPercent"
          :min="0"
          :max="1000"
          :precision="2"
          :step="1"
          controls-position="right"
          class="ele-fluid"
        />
        <div class="form-tip">分销商未单独配置商品时的默认加价百分比</div>
      </el-form-item>
      <el-form-item label="最大加价比例" prop="maxMarkupPercent">
        <el-input-number
          v-model="form.maxMarkupPercent"
          :min="0"
          :max="1000"
          :precision="2"
          :step="1"
          controls-position="right"
          class="ele-fluid"
        />
        <div class="form-tip">0 表示不限制；不能低于默认加价比例</div>
      </el-form-item>
      <el-form-item label="系统子域名" prop="subdomain">
        <el-input
          v-model.trim="form.subdomain"
          placeholder="例如 shop（留空则不分配）"
          clearable
        />
        <div class="form-tip">
          仅填写前缀时会自动拼接平台子域基址，也可以填写完整子域名
        </div>
      </el-form-item>
    </el-form>
    <template #footer>
      <btn-items
        :items="[
          { preset: 'cancel', onClick: () => closeModal() },
          {
            preset: 'save',
            title: '通过审核',
            onClick: () => handleSave()
          }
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
  import { approveResellerProfile } from '@/api/reseller';
  import type { ResellerProfile } from '@/api/reseller/model';

  const props = defineProps<{
    data?: ResellerProfile | null;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  const { modalProps, closeModal } = useModal();
  const formRef = ref<FormInstance | null>(null);
  const loading = ref(false);

  const [form] = useFormData<{
    defaultMarkupPercent: number;
    maxMarkupPercent: number;
    subdomain: string;
  }>({
    defaultMarkupPercent: Number(props.data?.defaultMarkupPercent ?? 0),
    maxMarkupPercent: Number(props.data?.maxMarkupPercent ?? 0),
    subdomain: ''
  });

  const rules = reactive<FormRules>({
    defaultMarkupPercent: [
      { required: true, message: '请输入默认加价比例', trigger: 'blur' }
    ],
    maxMarkupPercent: [
      { required: true, message: '请输入最大加价比例', trigger: 'blur' }
    ]
  });

  const handleSave = () => {
    formRef.value?.validate?.((valid) => {
      if (!valid) {
        return;
      }
      if (
        form.maxMarkupPercent > 0 &&
        form.defaultMarkupPercent > form.maxMarkupPercent
      ) {
        EleMessage.error({
          message: '默认加价不能超过最大加价',
          plain: true
        });
        return;
      }
      loading.value = true;
      approveResellerProfile(props.data?.id as number, {
        defaultMarkupPercent: form.defaultMarkupPercent,
        maxMarkupPercent: form.maxMarkupPercent,
        subdomain: form.subdomain || void 0
      })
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
    });
  };
</script>

<style scoped>
  .form-tip {
    color: #999;
    font-size: 12px;
    line-height: 1.5;
    margin-top: 4px;
  }
</style>
