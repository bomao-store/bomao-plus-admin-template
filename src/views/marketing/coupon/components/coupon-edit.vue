<!-- 优惠券编辑弹窗 -->
<template>
  <ele-modal
    form
    :width="780"
    :title="isUpdate ? '修改优惠券' : '添加优惠券'"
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
          <el-form-item label="标题" prop="title">
            <el-input
              clearable
              :maxlength="50"
              v-model="form.title"
              placeholder="请输入优惠券标题"
            />
          </el-form-item>
          <el-form-item label="详细描述" prop="description">
            <el-input
              type="textarea"
              :maxlength="9999"
              :autosize="{ minRows: 4, maxRows: 5 }"
              v-model="form.description"
              placeholder="请输入优惠券描述"
            />
          </el-form-item>
          <el-form-item label="发行总量" prop="totalQuantity">
            <el-input-number
              :min="0"
              :max="99999"
              class="ele-fluid"
              :disabled="form.couponType == 0"
              v-model="form.totalQuantity"
              placeholder="请输入优惠券的发行总量"
              controls-position="right"
            />
          </el-form-item>
          <el-form-item label="可用数量" prop="remainingQuantity">
            <el-input-number
              :min="0"
              :max="99999"
              class="ele-fluid"
              :disabled="form.couponType == 0"
              v-model="form.remainingQuantity"
              placeholder="请输入可用的优惠券数量"
              controls-position="right"
            />
          </el-form-item>
          <el-form-item label="使用状态" prop="status">
            <el-radio-group v-model="form.status">
              <el-radio :value="0">未使用</el-radio>
              <el-radio :value="1">已使用</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :md="12" :sm="24" :xs="24">
          <el-form-item label="折扣类型" prop="discountType">
            <el-radio-group v-model="form.discountType">
              <el-radio :value="0">满减</el-radio>
              <el-radio :value="1">折扣</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item
            :label="form.discountType === 1 ? '折扣百分比' : '满减金额'"
            prop="discountValue"
            :rules="[
              {
                required: true,
                message:
                  form.discountType === 1
                    ? '请输入折扣百分比'
                    : '请输入满减金额'
              }
            ]"
          >
            <div
              style="display: flex; align-items: center; gap: 8px; width: 100%"
            >
              <el-input-number
                :min="0"
                :max="form.discountType === 1 ? 10 : 99999"
                class="ele-fluid"
                v-model="form.discountValue"
                :placeholder="
                  form.discountType === 1
                    ? '请输入折扣百分比'
                    : '请输入满减金额'
                "
                controls-position="right"
              />
              <span>{{ form.discountType === 1 ? '折' : '元' }}</span>
            </div>
          </el-form-item>
          <el-form-item label="最低金额" prop="minOrderAmount">
            <el-input-number
              :min="0"
              :max="99999"
              class="ele-fluid"
              v-model="form.minOrderAmount"
              placeholder="请输入最低消费金额"
              controls-position="right"
            />
          </el-form-item>
          <el-form-item label="优惠券类型" prop="couponType">
            <el-radio-group
              v-model="form.couponType"
              :disabled="isUpdate"
              @change="onGenerateTypeChange"
            >
              <el-radio :value="0">一次性券</el-radio>
              <el-radio :value="1">可重复券</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item v-if="!isUpdate" label="生成数量" prop="quantity">
            <el-input-number
              :min="0"
              :max="9999"
              class="ele-fluid"
              :disabled="form.couponType == 1"
              v-model="form.quantity"
              placeholder="请输入生成数量"
              controls-position="right"
            />
          </el-form-item>
          <el-form-item
            label="优惠券代码"
            prop="code"
            :rules="[
              {
                required: form.couponType === 1,
                message: '请输入优惠券代码'
              }
            ]"
          >
            <el-input
              clearable
              :maxlength="255"
              :disabled="form.couponType == 0"
              v-model="form.code"
              placeholder="请输入优惠券代码"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <div style="margin-bottom: 22px">
        <el-divider>配置商品</el-divider>
      </div>
      <el-form-item label="可用商品" prop="products">
        <product-select v-model="form.products" />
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
  import { addCoupon, updateCoupon } from '@/api/marketing/coupon';
  import type { Coupon, ProductFormState } from '@/api/marketing/coupon/model';
  import ProductSelect from './product-select.vue';

  const props = defineProps<{
    /** 修改回显的数据 */
    data?: Coupon | null;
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
  const [form, _resetFields, assignFields] = useFormData<ProductFormState>({
    couponId: void 0,
    title: '',
    description: '',
    products: [],
    code: '',
    discountType: 0,
    discountValue: void 0,
    couponType: 0,
    quantity: void 0,
    minOrderAmount: void 0,
    totalQuantity: 1,
    remainingQuantity: 1,
    status: 0
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    title: [
      {
        required: true,
        message: '请输入优惠券名称',
        type: 'string',
        trigger: 'blur'
      }
    ],
    description: [
      {
        required: true,
        message: '请输入优惠券描述',
        type: 'string',
        trigger: 'blur'
      }
    ],
    products: [
      {
        required: true,
        message: '请选择优惠商品',
        type: 'array',
        trigger: 'change'
      }
    ],
    discountType: [
      {
        required: true,
        message: '请选择折扣类型',
        type: 'number',
        trigger: 'change'
      }
    ],
    quantity: [
      {
        required: true,
        message: '请输入生成数量',
        type: 'number',
        trigger: 'change'
      }
    ],
    minOrderAmount: [
      {
        required: true,
        message: '请输入最低可购买的订单金额',
        type: 'number',
        trigger: 'change'
      }
    ],
    totalQuantity: [
      {
        required: true,
        message: '请输入优惠券的发行总量',
        type: 'number',
        trigger: 'change'
      }
    ],
    remainingQuantity: [
      {
        required: true,
        message: '请输入可用的优惠券数量',
        type: 'number',
        trigger: 'change'
      }
    ],
    couponType: [
      {
        required: true,
        message: '请选择优惠券类型',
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

  /** 优惠券类型改变 */
  const onGenerateTypeChange = () => {
    if (form.couponType == 0) {
      form.quantity = void 0;
      form.code = '';
      form.remainingQuantity = 1;
      form.totalQuantity = 1;
    } else {
      form.quantity = 1;
      form.remainingQuantity = void 0;
      form.totalQuantity = void 0;
    }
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
      const saveOrUpdate = isUpdate.value ? updateCoupon : addCoupon;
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
    if (props.data.products) {
      try {
        form.products = (JSON.parse(props.data.products) as unknown[]).map(
          (d) => Number(d)
        );
      } catch {
        form.products = [];
      }
    } else {
      form.products = [];
    }
    isUpdate.value = true;
  }
</script>
