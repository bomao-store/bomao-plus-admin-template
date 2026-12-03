<!-- 支付配置编辑弹窗 -->
<template>
  <ele-modal
    form
    :width="820"
    :title="isUpdate ? '修改支付渠道' : '新增支付渠道'"
    :loading="loading"
    v-bind="modalProps"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="110px"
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
          <el-form-item label="渠道驱动" prop="driver">
            <el-select
              class="ele-fluid"
              filterable
              allow-create
              default-first-option
              placeholder="请选择或输入渠道驱动"
              v-model="form.driver"
              @change="handleDriverChange"
            >
              <el-option-group
                v-for="group in driverGroups"
                :key="group.label"
                :label="group.label"
              >
                <el-option
                  v-for="item in group.options"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                >
                  <span>{{ item.label }}</span>
                  <span class="driver-option__code">{{ item.value }}</span>
                </el-option>
              </el-option-group>
            </el-select>
            <div class="pay-config-hint">
              选择常用渠道会自动显示需要填写的参数。同类型渠道可添加多个，但驱动标识必须唯一，例如
              alipay、alipay_2 或 epay、epay_2
            </div>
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

          <!-- 渠道参数：选择常用驱动后按驱动显示 -->
          <template v-if="isRawConfig">
            <el-form-item label="配置JSON">
              <el-input
                type="textarea"
                :rows="10"
                placeholder="请输入配置JSON"
                v-model="rawConfig"
              />
            </el-form-item>
          </template>
          <template v-else-if="currentDriver && currentDriver.fields.length">
            <el-form-item
              v-for="field in currentDriver.fields"
              :key="field.key"
              :label="field.label"
              :required="field.required"
            >
              <el-input
                v-if="field.type !== 'textarea'"
                v-model="configValues[field.key]"
                :type="field.type === 'password' ? 'password' : 'text'"
                :show-password="field.type === 'password'"
                :placeholder="field.placeholder"
                clearable
              />
              <el-input
                v-else
                v-model="configValues[field.key]"
                type="textarea"
                :rows="field.rows ?? 3"
                :placeholder="field.placeholder"
              />
              <div v-if="field.summary" class="pay-config-hint">
                {{ field.summary }}
              </div>
            </el-form-item>

            <el-form-item
              v-for="(item, index) in extraConfigItems"
              :key="`extra-${index}`"
              :label="item.title || `其他配置${index + 1}`"
            >
              <div class="pay-config-item">
                <div class="pay-config-item__head">
                  <el-input v-model="item.title" placeholder="配置名称" />
                  <el-input v-model="item.driverType" placeholder="配置标识" />
                  <el-button
                    type="danger"
                    link
                    @click="removeExtraConfigItem(index)"
                  >
                    删除
                  </el-button>
                </div>
                <el-input
                  type="textarea"
                  :rows="2"
                  clearable
                  placeholder="请输入配置值"
                  v-model="item.value"
                />
              </div>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-button type="primary" link @click="addExtraConfigItem()">
                添加其他配置项
              </el-button>
            </el-form-item>
          </template>
          <template v-else-if="form.driver === 'balance'">
            <el-form-item label="渠道参数">
              <el-alert
                type="info"
                :closable="false"
                title="余额支付无需额外配置"
                description="用户直接使用钱包余额完成支付。"
              />
            </el-form-item>
          </template>
          <template v-else>
            <el-form-item
              v-if="form.driver"
              label="渠道参数"
              label-width="0px"
            >
              <el-alert
                type="info"
                :closable="false"
                title="未识别的渠道驱动"
                description="可手动添加配置项，或按后端约定填写配置 JSON。"
              />
            </el-form-item>
            <el-form-item
              v-for="(item, index) in genericConfigItems"
              :key="`generic-${index}`"
              :label="item.title || `配置项${index + 1}`"
            >
              <div class="pay-config-item">
                <div class="pay-config-item__head">
                  <el-input v-model="item.title" placeholder="配置名称" />
                  <el-input v-model="item.driverType" placeholder="配置标识" />
                  <el-button
                    type="danger"
                    link
                    @click="removeGenericConfigItem(index)"
                  >
                    删除
                  </el-button>
                </div>
                <el-input
                  type="textarea"
                  :rows="2"
                  clearable
                  placeholder="请输入配置值"
                  v-model="item.value"
                />
              </div>
            </el-form-item>
            <el-form-item label-width="0px">
              <el-button type="primary" link @click="addGenericConfigItem()">
                添加配置项
              </el-button>
            </el-form-item>
          </template>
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
  import { computed, reactive, ref } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import { useFormData } from '@/utils/use-form-data';
  import { addPayConfig, updatePayConfig } from '@/api/settings/pay-config';
  import type { PayConfig } from '@/api/settings/pay-config/model';
  import {
    PAY_DRIVER_OPTIONS,
    findPayDriver,
    findExactPayDriver,
    type PayDriverOption
  } from '../payment-drivers';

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

  /** 渠道分组选项 */
  const driverGroups = computed(() => {
    const groups: { label: string; options: PayDriverOption[] }[] = [];
    for (const option of PAY_DRIVER_OPTIONS) {
      let group = groups.find((item) => item.label === option.group);
      if (!group) {
        group = { label: option.group, options: [] };
        groups.push(group);
      }
      group.options.push(option);
    }
    return groups;
  });

  /** 当前选择/输入的渠道定义 */
  const currentDriver = computed(() => findPayDriver(form.driver));

  /** 已知驱动的配置值 */
  const configValues = reactive<Record<string, string>>({});

  /** 已知驱动下保留的额外配置项 */
  const extraConfigItems = ref<PaymentConfig[]>([]);

  /** 未识别驱动使用的手动配置项 */
  const genericConfigItems = ref<PaymentConfig[]>([]);

  /** 原始配置JSON（配置不是数组时使用） */
  const rawConfig = ref('');

  /** 是否使用原始JSON编辑 */
  const isRawConfig = ref(false);

  /** 上一次选中的驱动，用于判断是否自动替换默认名称 */
  const lastDriver = ref('');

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
        message: '请选择或输入驱动',
        type: 'string',
        trigger: 'change'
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

  /** 配置值转字符串 */
  const configValueText = (value: unknown) => {
    if (value === null || value === undefined) {
      return '';
    }
    if (typeof value === 'object') {
      return JSON.stringify(value);
    }
    return String(value);
  };

  /** 规范化配置项 */
  const normalizeConfigItem = (item: PaymentConfig): PaymentConfig => ({
    ...item,
    title: String(item?.title ?? ''),
    driverType: String(item?.driverType ?? ''),
    value: configValueText(item?.value),
    summary: String(item?.summary ?? '')
  });

  /** 清空已知驱动配置值 */
  const clearConfigValues = () => {
    for (const key of Object.keys(configValues)) {
      delete configValues[key];
    }
  };

  /** 确保当前驱动的每个配置项都有可绑定的值 */
  const ensureDriverFields = () => {
    for (const field of currentDriver.value?.fields ?? []) {
      if (configValues[field.key] === undefined) {
        configValues[field.key] = '';
      }
    }
  };

  /** 把配置数组应用到当前驱动表单 */
  const applyConfigItems = (items: PaymentConfig[]) => {
    const driver = currentDriver.value;
    if (!driver) {
      genericConfigItems.value = items;
      return;
    }
    const allowedKeys = new Set(driver.fields.map((field) => field.key));
    for (const field of driver.fields) {
      const found = items.find(
        (item) => String(item.driverType ?? '').trim() === field.key
      );
      configValues[field.key] = configValueText(found?.value);
    }
    extraConfigItems.value = items.filter(
      (item) => !allowedKeys.has(String(item.driverType ?? '').trim())
    );
  };

  /** 解析配置JSON */
  const parseConfig = (config?: string) => {
    clearConfigValues();
    extraConfigItems.value = [];
    genericConfigItems.value = [];
    rawConfig.value = '';
    isRawConfig.value = false;

    if (!config?.trim()) {
      ensureDriverFields();
      return;
    }
    try {
      const data = JSON.parse(config);
      if (data === null) {
        ensureDriverFields();
        return;
      }
      if (Array.isArray(data)) {
        applyConfigItems(data.map(normalizeConfigItem));
        ensureDriverFields();
        return;
      }
    } catch {
      // 非数组配置使用JSON文本编辑
    }
    rawConfig.value = config;
    isRawConfig.value = true;
  };

  /** 驱动对应的默认名称 */
  const defaultNameOf = (value: string) => {
    const exact = findExactPayDriver(value);
    const template = findPayDriver(value);
    if (!template) {
      return '';
    }
    return exact ? exact.defaultName : `${template.defaultName}(${value})`;
  };

  /** 驱动对应的默认说明 */
  const defaultCommentOf = (value: string) => {
    const exact = findExactPayDriver(value);
    return exact?.defaultComment ?? findPayDriver(value)?.defaultComment ?? '';
  };

  /** 切换渠道驱动 */
  const handleDriverChange = (value: string) => {
    const previous = findPayDriver(lastDriver.value);
    const next = findPayDriver(value);

    if (next) {
      if (
        !form.name?.trim() ||
        form.name === defaultNameOf(lastDriver.value)
      ) {
        form.name = defaultNameOf(value);
      }
      if (
        !form.comment?.trim() ||
        form.comment === defaultCommentOf(lastDriver.value)
      ) {
        form.comment = defaultCommentOf(value);
      }
      // 余额渠道不能用于钱包充值，避免出现"用余额充值余额"
      if (next.value === 'balance') {
        form.isBalance = 0;
      }
      // 切换渠道时只保留通用的回调地址，避免把上一渠道的密钥带入新渠道
      const common: Record<string, string> = {
        notify_url: configValues.notify_url ?? '',
        return_url: configValues.return_url ?? ''
      };
      clearConfigValues();
      for (const field of next.fields) {
        configValues[field.key] = common[field.key] ?? '';
      }
      extraConfigItems.value = [];
      genericConfigItems.value = [];
      rawConfig.value = '';
      isRawConfig.value = false;
    } else if (previous) {
      // 从已知渠道切换为自定义驱动：把当前参数转成手动配置项
      const items: PaymentConfig[] = [];
      for (const field of previous.fields) {
        const text = String(configValues[field.key] ?? '').trim();
        if (text) {
          items.push({
            title: field.label,
            driverType: field.key,
            value: text,
            summary: field.summary ?? ''
          });
        }
      }
      items.push(...extraConfigItems.value);
      genericConfigItems.value = items;
      clearConfigValues();
      extraConfigItems.value = [];
      rawConfig.value = '';
      isRawConfig.value = false;
      if (!form.name?.trim()) {
        form.name = value;
      }
      if (!form.comment?.trim()) {
        form.comment = '自定义支付渠道';
      }
    } else if (!form.name?.trim()) {
      form.name = value;
    }

    lastDriver.value = value;
  };

  /** 添加额外配置项 */
  const addExtraConfigItem = () => {
    extraConfigItems.value.push({
      title: '',
      driverType: '',
      value: '',
      summary: ''
    });
  };

  /** 删除额外配置项 */
  const removeExtraConfigItem = (index: number) => {
    extraConfigItems.value.splice(index, 1);
  };

  /** 添加手动配置项 */
  const addGenericConfigItem = () => {
    genericConfigItems.value.push({
      title: '',
      driverType: '',
      value: '',
      summary: ''
    });
  };

  /** 删除手动配置项 */
  const removeGenericConfigItem = (index: number) => {
    genericConfigItems.value.splice(index, 1);
  };

  /** 生成保存用的配置JSON */
  const buildConfig = () => {
    if (isRawConfig.value) {
      return rawConfig.value;
    }
    const driver = currentDriver.value;
    if (!driver) {
      return JSON.stringify(genericConfigItems.value);
    }
    const items: PaymentConfig[] = [];
    for (const field of driver.fields) {
      const value = String(configValues[field.key] ?? '').trim();
      if (!value) {
        continue;
      }
      items.push({
        title: field.label,
        driverType: field.key,
        value,
        summary: field.summary ?? ''
      });
    }
    items.push(...extraConfigItems.value);
    return JSON.stringify(items);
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
      const driver = currentDriver.value;
      if (!isRawConfig.value && driver) {
        const missing = driver.fields.filter(
          (field) =>
            field.required && !String(configValues[field.key] ?? '').trim()
        );
        if (missing.length) {
          EleMessage.warning({
            message: `请填写：${missing.map((field) => field.label).join('、')}`,
            plain: true
          });
          return;
        }
      }
      loading.value = true;
      form.config = buildConfig();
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
    lastDriver.value = String(props.data.driver ?? '');
    parseConfig(props.data.config);
    isUpdate.value = true;
  }
</script>

<style lang="scss" scoped>
  .driver-option__code {
    float: right;
    margin-left: 16px;
    font-size: 12px;
    color: var(--el-text-color-secondary);
  }

  .pay-config-hint {
    margin-top: 4px;
    font-size: 12px;
    line-height: 1.5;
    color: var(--el-text-color-secondary);
  }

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
