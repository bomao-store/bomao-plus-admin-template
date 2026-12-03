<!-- 卡密编辑弹窗 -->
<template>
  <ele-modal
    :width="380"
    title="修改卡密"
    :body-style="{ paddingBottom: '8px' }"
    :loading="loading"
    v-model="visible"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="90px"
      @submit.prevent=""
    >
      <el-form-item
        label="卡密总数"
        prop="totalCount"
        :rules="[
          {
            required: true,
            message: '请输入重复性卡密的总数',
            trigger: 'blur'
          }
        ]"
      >
        <el-input-number
          class="ele-fluid"
          :min="0"
          :max="99999"
          placeholder="请输入重复性卡密的总数"
          v-model="form.totalCount"
        />
        <div
          :style="{
            marginTop: '12px',
            color: 'var(--el-text-color-secondary)'
          }"
        >
          重复售出卡密、请设置卡密总数
        </div>
      </el-form-item>
      <el-form-item
        label="售出数量"
        prop="soldCount"
        :rules="[
          { required: true, message: '请输入已售出数量', trigger: 'blur' }
        ]"
      >
        <el-input-number
          class="ele-fluid"
          :min="0"
          :max="99999"
          placeholder="请输入已售出数量"
          v-model="form.soldCount"
        />
        <div
          :style="{
            marginTop: '12px',
            color: 'var(--el-text-color-secondary)'
          }"
        >
          重复售出卡密、请设置卡密总数
        </div>
      </el-form-item>
      <el-form-item label="排序号" prop="sortOrder">
        <el-input-number
          class="ele-fluid"
          :min="0"
          :max="99999"
          placeholder="请输入排序号"
          v-model="form.sortOrder"
        />
      </el-form-item>
      <el-form-item label="卡密状态" prop="status">
        <el-radio-group v-model="form.status">
          <el-radio :value="0">未使用</el-radio>
          <el-radio :value="1">已使用</el-radio>
        </el-radio-group>
      </el-form-item>
      <div style="margin-bottom: 22px">
        <el-divider />
      </div>
      <el-form-item label="卡密内容" prop="cardSecret">
        <el-input
          clearable
          type="textarea"
          :maxlength="9999999"
          :rows="6"
          v-model="form.cardSecret"
          placeholder="请输入卡密内容"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button type="primary" :loading="loading" @click="save">
        确定
      </el-button>
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { reactive, ref, watch } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage } from 'ele-admin-plus';
  import { useFormData } from '@/utils/use-form-data';
  import { updateCardSecret } from '@/api/product/card-secret';
  import type { CardSecret } from '@/api/product/card-secret/model';

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: CardSecret | null;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  /** 弹窗是否打开 */
  const visible = defineModel<boolean>('visible', { default: false });

  /** 表单组件 */
  const formRef = ref<FormInstance | null>(null);

  /** 提交状态 */
  const loading = ref(false);

  /** 表单数据 */
  const [form, resetFields, assignFields] = useFormData<CardSecret>({
    cardSecretId: void 0,
    cardSecret: '',
    totalCount: 1,
    soldCount: 0,
    status: 0,
    sortOrder: 1000
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    cardSecret: [
      {
        required: true,
        message: '请输入卡密内容',
        type: 'string',
        trigger: 'blur'
      }
    ],
    sortOrder: [
      {
        required: true,
        message: '请输入排序',
        type: 'number',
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
    ]
  });

  /** 保存编辑 */
  const save = () => {
    if (!formRef.value) {
      return;
    }
    formRef.value
      .validate()
      .then(() => {
        loading.value = true;
        updateCardSecret(form)
          .then((msg) => {
            loading.value = false;
            EleMessage.success({ message: msg, plain: true });
            updateVisible(false);
            emit('done');
          })
          .catch((e) => {
            loading.value = false;
            EleMessage.error({ message: e.message, plain: true });
          });
      })
      .catch(() => {});
  };

  /** 更新visible */
  const updateVisible = (value: boolean) => {
    visible.value = value;
  };

  /** 弹窗打开关闭监听 */
  watch(visible, (value) => {
    if (value) {
      if (props.data) {
        assignFields(props.data);
      }
    } else {
      resetFields();
      formRef.value?.clearValidate();
    }
  });
</script>
