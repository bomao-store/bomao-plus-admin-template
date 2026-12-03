<!-- 卡密导出弹窗 -->
<template>
  <ele-modal
    :width="360"
    title="导出卡密"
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
      <el-form-item label="选择分类">
        <el-select
          clearable
          filterable
          v-model="form.classifyId"
          placeholder="请选择商品分类"
          @change="onChangeProduct"
        >
          <el-option
            v-for="item in classifyList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="选择产品">
        <el-select
          clearable
          filterable
          v-model="form.productId"
          placeholder="请选择商品"
          @change="onProductSelect"
        >
          <el-option
            v-for="item in productList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item v-if="skuList.length > 1" label="商品规格" prop="skuId">
        <el-select
          clearable
          filterable
          v-model="form.skuId"
          placeholder="请选择商品规格"
          @change="onSelectSku"
        >
          <el-option
            v-for="item in skuList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="卡密状态" prop="status">
        <el-radio-group v-model="form.status">
          <el-radio :value="0">未使用</el-radio>
          <el-radio :value="1">已使用</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="updateVisible(false)">取消</el-button>
      <el-button type="primary" :loading="loading" @click="save">
        导出卡密
      </el-button>
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { reactive, ref, watch } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage } from 'ele-admin-plus';
  import { useFormData } from '@/utils/use-form-data';
  import { exportCardSecret } from '@/api/product/card-secret';
  import type { CardSecretParam } from '@/api/product/card-secret/model';
  import { listProducts } from '@/api/product/product';
  import type { Product } from '@/api/product/product/model';
  import { listSkus } from '@/api/product/sku';
  import type { ProductSku } from '@/api/product/sku/model';
  import { listClassifys } from '@/api/product/classify';

  interface ExportForm extends CardSecretParam {
    classifyId?: number;
  }

  /** 弹窗是否打开 */
  const visible = defineModel<boolean>('visible', { default: false });

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  /** 当前选中的商品 */
  const productEntity = ref<Product>({});

  /** 商品规格 */
  const skuList = ref<
    { value?: number; label?: string; sku?: ProductSku }[]
  >([]);

  /** 商品列表 */
  const productList = ref<
    { value?: number; label?: string; product?: Product }[]
  >([]);

  /** 商品分类 */
  const classifyList = ref<{ value?: number; label?: string }[]>([]);

  /** 商品名称 */
  const productName = ref('');

  /** 选中的规格名称 */
  const skuName = ref('');

  /** 表单组件 */
  const formRef = ref<FormInstance | null>(null);

  /** 提交状态 */
  const loading = ref(false);

  /** 表单数据 */
  const [form, resetFields] = useFormData<ExportForm>({
    classifyId: void 0,
    productId: void 0,
    skuId: void 0,
    status: 0
  });

  /** 表单验证规则 */
  const rules = reactive<FormRules>({
    productId: [
      {
        required: true,
        message: '请选择商品类型',
        type: 'number',
        trigger: 'change'
      }
    ]
  });

  /** 查询商品分类 */
  listClassifys()
    .then((list) => {
      classifyList.value = list.map((d) => ({
        value: d.classifyId,
        label: d.name
      }));
    })
    .catch((e) => {
      EleMessage.error({ message: e.message, plain: true });
    });

  /** 选择商品分类 */
  const onChangeProduct = (classifyId?: number) => {
    productEntity.value = {};
    form.productId = void 0;
    form.skuId = void 0;
    productName.value = '';
    skuName.value = '';
    productList.value = [];
    skuList.value = [];
    listProducts({ classifyId })
      .then((list) => {
        productList.value = list.map((d) => ({
          value: d.productId,
          label: d.name,
          product: d
        }));
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  /** 选择商品 */
  const onProductSelect = (productId?: number) => {
    const product = productList.value.find(
      (d) => d.value === productId
    )?.product;
    productEntity.value = product ?? {};
    form.skuId = void 0;
    skuList.value = [];
    skuName.value = '';
    productName.value = product?.name ?? '';
    if (!product) {
      return;
    }
    listSkus(product.productId)
      .then((list) => {
        skuList.value = list.map((d) => ({
          value: d.skuId,
          label: d.specText || d.name || `SKU ${d.skuId}`,
          sku: d
        }));
        if (list.length === 1) {
          form.skuId = list[0].skuId;
          skuName.value = skuList.value[0].label ?? '';
        }
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  /** 选择商品规格 */
  const onSelectSku = (skuId?: number) => {
    skuName.value =
      skuList.value.find((d) => d.value === skuId)?.label ?? '';
  };

  /** 导出卡密 */
  const save = () => {
    if (!formRef.value) {
      return;
    }
    formRef.value
      .validate()
      .then(() => {
        loading.value = true;
        const name = skuName.value
          ? `[${skuName.value}]${productName.value}`
          : productName.value;
        exportCardSecret(name, form)
          .then(() => {
            loading.value = false;
            EleMessage.success({ message: '文件导出成功', plain: true });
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

  /** 弹窗关闭监听 */
  watch(visible, (value) => {
    if (!value) {
      productEntity.value = {};
      skuList.value = [];
      productList.value = [];
      productName.value = '';
      skuName.value = '';
      resetFields();
      formRef.value?.clearValidate();
    }
  });
</script>
