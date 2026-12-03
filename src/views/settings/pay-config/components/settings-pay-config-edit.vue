<!-- 支付配置编辑弹窗 -->
<template>
  <ele-modal
    form
    :width="760"
    :title="isUpdate ? '修改驱动' : '新建驱动'"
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
      <el-row :gutter="16">
        <el-col :md="12" :sm="24" :xs="24">
          <el-form-item label="支付名称" prop="name">
            <el-input
              clearable
              :maxlength="20"
              placeholder="请输入支付名称"
              v-model="form.name"
            />
          </el-form-item>
          <el-form-item label="驱动" prop="driver">
            <el-input
              clearable
              placeholder="请输入驱动标识，如 alipay"
              v-model.trim="form.driver"
            />
          </el-form-item>
          <el-form-item label="支付说明" prop="comment">
            <el-input
              type="textarea"
              :rows="4"
              :maxlength="200"
              placeholder="请输入支付说明"
              v-model="form.comment"
            />
          </el-form-item>
          <el-form-item label="电脑端">
            <el-radio-group v-model="form.isDesktop">
              <el-radio :value="0">关闭</el-radio>
              <el-radio :value="1">开启</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="移动端">
            <el-radio-group v-model="form.isMobile">
              <el-radio :value="0">关闭</el-radio>
              <el-radio :value="1">开启</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="商品支付">
            <el-radio-group v-model="form.isProduct">
              <el-radio :value="0">关闭</el-radio>
              <el-radio :value="1">开启</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="余额支付">
            <el-radio-group v-model="form.isBalance">
              <el-radio :value="0">关闭</el-radio>
              <el-radio :value="1">开启</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="会员支付">
            <el-radio-group v-model="form.isMember">
              <el-radio :value="0">关闭</el-radio>
              <el-radio :value="1">开启</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="排序号" prop="sortNumber">
            <el-input-number
              :min="0"
              :max="9999"
              class="ele-fluid"
              placeholder="请输入排序号"
              v-model="form.sortNumber"
            />
          </el-form-item>
        </el-col>
        <el-col :md="12" :sm="24" :xs="24">
          <el-form-item label="最高限额">
            <el-input-number
              :min="0"
              :max="99999"
              class="ele-fluid"
              placeholder="请输入最高限额"
              v-model="form.maxLimit"
            />
          </el-form-item>
          <el-form-item label="最低限额">
            <el-input-number
              :min="0"
              :max="99999"
              class="ele-fluid"
              placeholder="请输入最低限额"
              v-model="form.minLimit"
            />
          </el-form-item>
          <el-form-item
            v-for="(item, index) in templateFormState"
            :key="index"
            :label="item.title || `配置项${index + 1}`"
          >
            <div class="pay-config-item">
              <div class="pay-config-item__head">
                <el-input v-model="item.title" placeholder="配置名称" />
                <el-input v-model="item.driverType" placeholder="配置标识" />
                <el-button type="danger" link @click="removeConfigItem(index)">
                  删除
                </el-button>
              </div>
              <el-input
                type="textarea"
                :rows="2"
                clearable
                :placeholder="`请输入${item.title || '配置值'}`"
                v-model="item.value"
              />
            </div>
          </el-form-item>
          <el-form-item v-if="isRawConfig" label="配置JSON">
            <el-input
              type="textarea"
              :rows="6"
              placeholder="请输入配置JSON"
              v-model="rawConfig"
            />
          </el-form-item>
          <el-form-item v-else label-width="0px">
            <el-button type="primary" link @click="addConfigItem()">
              添加配置项
            </el-button>
          </el-form-item>
        </el-col>
      </el-row>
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
  import { ref, reactive } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import { useFormData } from '@/utils/use-form-data';
  import { addPayConfig, updatePayConfig } from '@/api/settings/pay-config';
  import type { PayConfig } from '@/api/settings/pay-config/model';

  defineOptions({ name: 'SettingsPayConfigEdit' });

  /** 支付配置项 */
  interface PaymentConfig {
    title?: string;
    driverType?: string;
    value?: string | number;
    summary?: string;
    [key: string]: any;
  }

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: PayConfig | null;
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
  const [form, _resetFields, assignFields] = useFormData<PayConfig>({
    id: void 0,
    name: '',
    driver: '',
    config: '',
    comment: '',
    isDesktop: 1,
    isMobile: 1,
    isProduct: 1,
    isBalance: 1,
    isMember: 1,
    minLimit: void 0,
    maxLimit: void 0,
    status: 1,
    sortNumber: void 0
  });

  /** 配置项表单 */
  const templateFormState = ref<PaymentConfig[]>([]);

  /** 原始配置JSON（配置不是数组时使用） */
  const rawConfig = ref('');

  /** 是否使用原始JSON编辑 */
  const isRawConfig = ref(false);

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    name: [
      {
        required: true,
        message: '请输入名称',
        type: 'string',
        trigger: 'blur'
      }
    ],
    driver: [
      {
        required: true,
        message: '请输入驱动',
        type: 'string',
        trigger: 'blur'
      }
    ],
    comment: [
      {
        required: true,
        message: '请输入说明',
        type: 'string',
        trigger: 'blur'
      }
    ],
    sortNumber: [
      {
        required: true,
        message: '请输入排序号',
        type: 'number',
        trigger: 'blur'
      }
    ]
  });

  /** 解析配置JSON */
  const parseConfig = (config?: string) => {
    if (!config) {
      return;
    }
    try {
      const data = JSON.parse(config);
      if (Array.isArray(data)) {
        templateFormState.value = data.map((item) => ({
          ...item,
          title: item?.title ?? '',
          driverType: item?.driverType ?? '',
          value: item?.value ?? '',
          summary: item?.summary ?? ''
        }));
        return;
      }
    } catch {
      // 非数组配置使用JSON文本编辑
    }
    rawConfig.value = config;
    isRawConfig.value = true;
  };

  /** 添加配置项 */
  const addConfigItem = () => {
    templateFormState.value.push({
      title: '',
      driverType: '',
      value: '',
      summary: ''
    });
  };

  /** 删除配置项 */
  const removeConfigItem = (index: number) => {
    templateFormState.value.splice(index, 1);
  };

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
      form.config = isRawConfig.value
        ? rawConfig.value
        : JSON.stringify(templateFormState.value);
      const saveOrUpdate = isUpdate.value ? updatePayConfig : addPayConfig;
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
    parseConfig(props.data.config);
    isUpdate.value = true;
  }
</script>

<style lang="scss" scoped>
  .pay-config-item {
    width: 100%;

    &__head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }
  }
</style>
