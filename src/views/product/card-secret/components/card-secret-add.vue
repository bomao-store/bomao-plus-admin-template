<!-- 卡密添加弹窗 -->
<template>
  <ele-modal
    :width="740"
    title="添加卡密"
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
      <el-row :gutter="16">
        <el-col :md="12" :sm="24" :xs="24">
          <el-form-item label="选择商品" prop="productId">
            <ele-table-select
              ref="selectRef"
              clearable
              placeholder="请选择商品"
              value-key="productId"
              label-key="name"
              v-model="form.productId"
              :table-props="tableProps"
              :popper-width="420"
              @select="onSelect"
            >
              <template #cardType="{ row }">
                <el-tag
                  size="small"
                  :type="row.cardType === 0 ? 'success' : 'warning'"
                  :disable-transitions="true"
                >
                  {{ row.cardType === 0 ? '一次卡' : '重复卡' }}
                </el-tag>
              </template>
              <template #toolbar>
                <table-classify-select-search @search="searchProduct" />
              </template>
            </ele-table-select>
          </el-form-item>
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
              :disabled="reusableDisabled"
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
              {
                required: true,
                message: '请输入已售出数量',
                trigger: 'blur'
              }
            ]"
          >
            <el-input-number
              class="ele-fluid"
              :min="0"
              :max="99999"
              placeholder="请输入已售出数量"
              v-model="form.soldCount"
              :disabled="reusableDisabled"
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
        </el-col>
        <el-col :md="12" :sm="24" :xs="24">
          <el-form-item
            v-if="skuList.length > 1"
            label="商品规格"
            prop="skuId"
            :rules="[
              {
                required: true,
                message: '请选择商品规格',
                trigger: 'change'
              }
            ]"
          >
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
          <el-form-item label="卡密去重">
            <el-radio-group v-model="form.removeRepeat">
              <el-radio :value="false">关闭去重</el-radio>
              <el-radio :value="true">开启去重</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
      <div style="margin-bottom: 22px">
        <el-divider />
      </div>
      <el-form-item label="卡密内容" prop="cardSecret">
        <el-input
          clearable
          type="textarea"
          :maxlength="9999999"
          :rows="11"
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
  import { computed, reactive, ref, watch } from 'vue';
  import type { FormInstance, FormRules } from 'element-plus';
  import { EleMessage } from 'ele-admin-plus';
  import type { EleTableSelect } from 'ele-admin-plus';
  import type { TableSelectProps } from 'ele-admin-plus/es/ele-table-select/props';
  import TableClassifySelectSearch from './table-classify-select-search.vue';
  import { useFormData } from '@/utils/use-form-data';
  import { addCardSecret } from '@/api/product/card-secret';
  import type { CardSecret } from '@/api/product/card-secret/model';
  import { pageProducts } from '@/api/product/product';
  import type { Product, ProductParam } from '@/api/product/product/model';
  import { listSkus } from '@/api/product/sku';
  import type { ProductSku } from '@/api/product/sku/model';

  type SelectTableProps = Exclude<TableSelectProps['tableProps'], undefined>;

  /** 弹窗是否打开 */
  const visible = defineModel<boolean>('visible', { default: false });

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  /** 选择框实例 */
  const selectRef = ref<InstanceType<typeof EleTableSelect> | null>(null);

  /** 商品表格配置 */
  const tableProps = reactive({
    datasource: ({ pages, where, orders }) => {
      return pageProducts({
        ...where,
        shippingType: 0,
        ...orders,
        ...pages
      });
    },
    columns: [
      {
        prop: 'productId',
        label: '商品ID',
        width: 80,
        align: 'center',
        sortable: 'custom'
      },
      {
        prop: 'name',
        label: '商品名称'
      },
      {
        prop: 'cardType',
        label: '发货类型',
        width: 100,
        align: 'center',
        slot: 'cardType'
      }
    ],
    tools: ['reload', 'columns'],
    toolbar: true,
    highlightCurrentRow: true,
    pagination: {
      pageSize: 5,
      pageSizes: [5, 10, 15, 20],
      layout: 'total, prev, pager, next, sizes',
      style: { padding: '0px' }
    }
  } as SelectTableProps);

  /** 当前选中的商品 */
  const productEntity = ref<Product>({});

  /** 当前选中的SKU */
  const skuEntity = ref<ProductSku>({});

  /** 商品规格 */
  const skuList = ref<
    { value?: number; label?: string; sku?: ProductSku }[]
  >([]);

  /** 表单组件 */
  const formRef = ref<FormInstance | null>(null);

  /** 提交状态 */
  const loading = ref(false);

  /** 表单数据 */
  const [form, resetFields] = useFormData<CardSecret>({
    cardSecretId: void 0,
    productId: void 0,
    skuId: void 0,
    cardSecret: '',
    totalCount: 1,
    soldCount: 0,
    removeRepeat: false,
    status: 0,
    sortOrder: 1000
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
    ],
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

  /** 重复型卡密数量输入是否禁用 */
  const reusableDisabled = computed(() => {
    const cardType = skuEntity.value.cardType ?? productEntity.value.cardType;
    return cardType === 0;
  });

  /** 选择商品 */
  const onSelect = (product: Product) => {
    productEntity.value = product;
    if (product.cardType === 0) {
      form.soldCount = 0;
      form.totalCount = 1;
    }
    form.skuId = void 0;
    skuList.value = [];
    skuEntity.value = {};
    if (product?.productId) {
      listSkus(product.productId)
        .then((list) => {
          skuList.value = list.map((d) => ({
            value: d.skuId,
            label: d.specText || d.name || `SKU ${d.skuId}`,
            sku: d
          }));
          if (list.length === 1) {
            form.skuId = list[0].skuId;
            skuEntity.value = list[0];
          }
        })
        .catch((e) => {
          EleMessage.error({ message: e.message, plain: true });
        });
    }
  };

  /** 选择商品规格 */
  const onSelectSku = (value?: number) => {
    skuEntity.value = skuList.value.find((d) => d.value === value)?.sku ?? {};
  };

  /** 商品搜索 */
  const searchProduct = (where: ProductParam) => {
    selectRef.value?.tableRef?.reload?.({ where, page: 1 });
  };

  /** 保存 */
  const save = () => {
    if (!formRef.value) {
      return;
    }
    formRef.value
      .validate()
      .then(() => {
        loading.value = true;
        // 进行去重操作
        if (form.cardSecret && form.removeRepeat) {
          const uniqueSecrets = Array.from(
            new Set(form.cardSecret.split('\n'))
          ).join('\n');
          form.cardSecret = uniqueSecrets;
        }
        addCardSecret(form)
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
    if (!value) {
      productEntity.value = {};
      skuEntity.value = {};
      skuList.value = [];
      resetFields();
      formRef.value?.clearValidate();
    }
  });
</script>
