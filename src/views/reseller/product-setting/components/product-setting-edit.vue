<!-- 编辑分销商品配置 -->
<template>
  <ele-modal
    form
    :width="880"
    title="分销商品配置"
    :loading="loading"
    v-bind="modalProps"
    :body-style="{ maxHeight: '68vh', overflow: 'auto' }"
  >
    <div class="product-head">
      <el-image
        v-if="data?.coverImage"
        :src="data.coverImage"
        fit="cover"
        class="product-cover"
      />
      <div class="product-info">
        <div class="product-name">{{ data?.name }}</div>
        <div class="product-meta">
          平台价：¥{{ formatMoney(data?.price) }}
          <template v-if="(data?.skuCount ?? data?.categoryCount ?? 0) > 1">
            · {{ data?.skuCount ?? data?.categoryCount }} 个规格
          </template>
        </div>
      </div>
      <el-tag v-if="product.isListed === 0" type="danger" size="small">
        商品已下架
      </el-tag>
      <el-tag v-else type="success" size="small">商品在售</el-tag>
    </div>

    <div class="section-title">商品级设置</div>
    <el-form label-width="110px" @submit.prevent="">
      <el-row :gutter="16">
        <el-col :span="8">
          <el-form-item label="在分销站展示">
            <el-switch
              v-model="product.isListed"
              :active-value="1"
              :inactive-value="0"
            />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="定价模式">
            <el-select v-model="product.pricingMode" class="ele-fluid">
              <el-option
                v-for="item in pricingModeOptions"
                :key="item.value"
                :value="item.value"
                :label="item.label"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="定价值">
            <el-input-number
              v-if="product.pricingMode === 'markup_percent'"
              v-model="product.markupPercent"
              :min="0"
              :max="1000"
              :precision="2"
              controls-position="right"
              class="ele-fluid"
            />
            <el-input-number
              v-else-if="product.pricingMode === 'fixed_markup'"
              v-model="product.fixedMarkupAmount"
              :min="0"
              :precision="2"
              controls-position="right"
              class="ele-fluid"
            />
            <el-input-number
              v-else-if="product.pricingMode === 'fixed_price'"
              v-model="product.fixedPriceAmount"
              :min="0.01"
              :precision="2"
              controls-position="right"
              class="ele-fluid"
            />
            <span v-else class="muted">继承平台价</span>
          </el-form-item>
        </el-col>
      </el-row>
      <div class="hint">
        商品级设置会应用到该商品的所有规格；规格级设置优先于商品级设置。
      </div>
    </el-form>

    <template v-if="categories.length > 1">
      <div class="section-title">规格级设置</div>
      <el-table :data="categories" size="small" border>
        <el-table-column label="规格" min-width="140">
          <template #default="{ row }">{{ row.specText || row.name }}</template>
        </el-table-column>
        <el-table-column label="平台价" width="100" align="right">
          <template #default="{ row }">
            {{ formatMoney(row.price) }}
          </template>
        </el-table-column>
        <el-table-column label="展示" width="80" align="center">
          <template #default="{ row }">
            <el-switch
              v-model="row.isListed"
              :active-value="1"
              :inactive-value="0"
            />
          </template>
        </el-table-column>
        <el-table-column label="定价模式" width="150">
          <template #default="{ row }">
            <el-select v-model="row.pricingMode" size="small" class="ele-fluid">
              <el-option
                v-for="item in pricingModeOptions"
                :key="item.value"
                :value="item.value"
                :label="item.label"
              />
            </el-select>
          </template>
        </el-table-column>
        <el-table-column label="定价值" width="170">
          <template #default="{ row }">
            <el-input-number
              v-if="row.pricingMode === 'markup_percent'"
              v-model="row.markupPercent"
              :min="0"
              :max="1000"
              :precision="2"
              size="small"
              controls-position="right"
              class="ele-fluid"
            />
            <el-input-number
              v-else-if="row.pricingMode === 'fixed_markup'"
              v-model="row.fixedMarkupAmount"
              :min="0"
              :precision="2"
              size="small"
              controls-position="right"
              class="ele-fluid"
            />
            <el-input-number
              v-else-if="row.pricingMode === 'fixed_price'"
              v-model="row.fixedPriceAmount"
              :min="0.01"
              :precision="2"
              size="small"
              controls-position="right"
              class="ele-fluid"
            />
            <span v-else class="muted">继承商品设置</span>
          </template>
        </el-table-column>
        <el-table-column label="分销价预览" width="110" align="right">
          <template #default="{ row }">
            {{ previewPrice(row) }}
          </template>
        </el-table-column>
      </el-table>
    </template>

    <template #footer>
      <btn-items
        :items="[
          { preset: 'cancel', onClick: () => closeModal() },
          { preset: 'save', onClick: () => handleSave() }
        ]"
      />
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import { saveResellerProductSettings } from '@/api/reseller';
  import type {
    ResellerCategoryOption,
    ResellerProductRow,
    ResellerProductSetting,
    ResellerSettingInput
  } from '@/api/reseller/model';
  import { formatMoney, pricingModeOptions } from '../../utils';

  interface CategorySettingForm extends ResellerCategoryOption {
    isListed: number;
    pricingMode: string;
    markupPercent: number;
    fixedMarkupAmount: number;
    fixedPriceAmount: number;
  }

  const props = defineProps<{
    data?: ResellerProductRow | null;
    resellerId?: number;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  const { modalProps, closeModal } = useModal();
  const loading = ref(false);

  const initialProduct = props.data?.productSetting;
  const product = reactive({
    isListed: initialProduct?.isListed ?? 1,
    pricingMode: initialProduct?.pricingMode ?? 'inherit',
    markupPercent: Number(initialProduct?.markupPercent ?? 0),
    fixedMarkupAmount: Number(initialProduct?.fixedMarkupAmount ?? 0),
    fixedPriceAmount: Number(initialProduct?.fixedPriceAmount ?? 0)
  });

  const settingBySku = (skuId: number) => {
    return (
      props.data?.skuSettings ??
      props.data?.categorySettings ??
      []
    ).find(
      (setting: ResellerProductSetting) =>
        (setting.skuId ?? setting.categoryId) === skuId
    );
  };

  const categories = reactive<CategorySettingForm[]>(
    (props.data?.skus ?? props.data?.categories ?? []).map((category) => {
      const setting = settingBySku(category.skuId ?? category.categoryId);
      return {
        ...category,
        isListed: setting?.isListed ?? 1,
        pricingMode: setting?.pricingMode ?? 'inherit',
        markupPercent: Number(setting?.markupPercent ?? 0),
        fixedMarkupAmount: Number(setting?.fixedMarkupAmount ?? 0),
        fixedPriceAmount: Number(setting?.fixedPriceAmount ?? 0)
      };
    })
  );

  const previewPrice = (row: CategorySettingForm) => {
    const base = Number(row.price ?? 0);
    if (row.isListed === 0) {
      return '不展示';
    }
    let value = base;
    if (row.pricingMode === 'markup_percent') {
      value = Number(
        (base * (100 + Number(row.markupPercent || 0))) / 100
      );
    } else if (row.pricingMode === 'fixed_markup') {
      value = base + Number(row.fixedMarkupAmount || 0);
    } else if (row.pricingMode === 'fixed_price') {
      value = Number(row.fixedPriceAmount || 0);
    } else if (product.pricingMode !== 'inherit') {
      if (product.pricingMode === 'markup_percent') {
        value = Number(
          (base * (100 + Number(product.markupPercent || 0))) / 100
        );
      } else if (product.pricingMode === 'fixed_markup') {
        value = base + Number(product.fixedMarkupAmount || 0);
      } else if (product.pricingMode === 'fixed_price') {
        value = Number(product.fixedPriceAmount || 0);
      }
    }
    return '¥' + value.toFixed(2);
  };

  const toInput = (row: {
    isListed: number;
    pricingMode: string;
    markupPercent: number;
    fixedMarkupAmount: number;
    fixedPriceAmount: number;
  }): ResellerSettingInput => ({
    skuId: 0,
    isListed: row.isListed,
    pricingMode: row.pricingMode,
    markupPercent: row.markupPercent,
    fixedMarkupAmount: row.fixedMarkupAmount,
    fixedPriceAmount: row.fixedPriceAmount
  });

  const handleSave = () => {
    loading.value = true;
    const payload = {
      resellerId: props.resellerId,
      productId: props.data?.productId as number,
      product: toInput(product),
      skus: categories.map((row) => ({
        ...toInput(row),
        skuId: row.skuId ?? row.categoryId
      }))
    };
    saveResellerProductSettings(payload)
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
  };
</script>

<style scoped>
  .product-head {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 12px 16px;
    background: #fafafa;
    border-radius: 8px;
    margin-bottom: 18px;
  }

  .product-cover {
    width: 54px;
    height: 54px;
    border-radius: 8px;
    flex-shrink: 0;
    background: #f0f0f0;
  }

  .product-info {
    flex: 1;
    min-width: 0;
  }

  .product-name {
    font-size: 15px;
    font-weight: 600;
    color: #262626;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .product-meta {
    color: #999;
    font-size: 12px;
    margin-top: 4px;
  }

  .section-title {
    font-size: 14px;
    font-weight: 600;
    color: #262626;
    margin: 8px 0 14px;
    padding-left: 8px;
    border-left: 3px solid #531dab;
  }

  .hint {
    color: #999;
    font-size: 12px;
    margin: -6px 0 16px 110px;
  }

  .muted {
    color: #bbb;
    font-size: 12px;
  }
</style>
