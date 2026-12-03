<!-- 配置SKU（多规格组合） -->
<template>
  <ele-modal
    :width="1160"
    title="配置SKU"
    :body-style="{ paddingBottom: '0' }"
    v-model="visible"
  >
    <div v-loading="loading" class="sku-editor">
      <el-alert
        type="info"
        :closable="false"
        show-icon
        :title="
          stockSource === 1
            ? '库存来源：卡密池（库存由已上传卡密自动统计）'
            : '库存来源：手动库存（在下方SKU表格中维护）'
        "
      />

      <div class="sku-section">
        <div class="sku-section-title">
          <span>规格组</span>
          <el-button type="primary" plain size="small" @click="addGroup">
            添加规格组
          </el-button>
        </div>
        <el-empty
          v-if="!groups.length"
          :image-size="60"
          description="未设置规格组时，商品只有一个默认SKU"
        />
        <div v-for="(group, groupIndex) in groups" :key="group.groupId" class="sku-group">
          <div class="sku-group-head">
            <el-input
              v-model="group.name"
              placeholder="规格名称，如：颜色"
              style="width: 220px"
              maxlength="50"
            />
            <div class="sku-group-image-switch">
              <span>规格图片</span>
              <el-switch
                :model-value="!!group.imageEnabled"
                :disabled="
                  (group.values?.length ?? 0) === 0 ||
                  (imageOwnerGroupId !== null && imageOwnerGroupId !== group.groupId)
                "
                @change="(checked: boolean) => toggleGroupImage(group, checked)"
              />
            </div>
            <el-button link type="primary" @click="addValue(group)">添加规格值</el-button>
            <el-button link type="danger" @click="removeGroup(groupIndex)">删除规格组</el-button>
          </div>
          <div class="sku-values">
            <div v-for="(value, valueIndex) in group.values" :key="value.valueId" class="sku-value">
              <el-upload
                v-if="group.imageEnabled"
                class="spec-image-upload"
                :show-file-list="false"
                accept="image/*"
                :http-request="(options) => uploadSpecImage(value, options)"
              >
                <div class="spec-image-box" :class="{ 'has-image': !!value.image }">
                  <img v-if="value.image" :src="value.image" alt="" />
                  <div v-else class="spec-image-empty">
                    <plus-outlined />
                  </div>
                  <div class="spec-image-mask">{{ value.image ? '更换' : '上传' }}</div>
                </div>
              </el-upload>
              <el-input
                v-model="value.value"
                placeholder="规格值，如：红色"
                style="width: 180px"
                maxlength="50"
              />
              <el-button v-if="value.image" link @click="value.image = ''">
                清除图片
              </el-button>
              <el-button link type="danger" @click="removeValue(group, valueIndex)">
                删除
              </el-button>
            </div>
          </div>
        </div>
      </div>

      <div class="sku-section">
        <div class="sku-section-title">
          <span>SKU组合</span>
          <el-button type="primary" size="small" @click="generateCombos">
            生成/刷新组合
          </el-button>
        </div>
        <div class="sku-batch">
          <span>批量设置：</span>
          <el-input-number v-model="batch.price" :min="0" :precision="2" controls-position="right" placeholder="价格" style="width: 130px" />
          <el-input-number v-model="batch.costPrice" :min="0" :precision="2" controls-position="right" placeholder="成本" style="width: 130px" />
          <el-input-number v-if="stockSource === 0" v-model="batch.manualStock" :min="0" :precision="0" controls-position="right" placeholder="库存" style="width: 120px" />
          <el-select v-model="batch.status" clearable placeholder="状态" style="width: 110px">
            <el-option label="启用" :value="1" />
            <el-option label="停用" :value="0" />
          </el-select>
          <el-button size="small" @click="applyBatch(false)">应用到全部</el-button>
          <el-button size="small" @click="applyBatch(true)">应用到选中</el-button>
        </div>
        <el-table
          ref="skuTableRef"
          :data="skus"
          row-key="rowKey"
          border
          size="small"
          max-height="420"
          @selection-change="onSelectionChange"
        >
          <el-table-column type="selection" width="42" />
          <el-table-column
            v-for="group in groups"
            :key="group.groupId"
            :label="group.name || '规格'"
            min-width="110"
          >
            <template #default="{ row }">
              {{ specValueText(row, group.groupId) }}
            </template>
          </el-table-column>
          <el-table-column label="SKU编码" width="140">
            <template #default="{ row }">
              <el-input v-model="row.skuCode" size="small" placeholder="可选" maxlength="100" />
            </template>
          </el-table-column>
          <el-table-column label="价格" width="130">
            <template #default="{ row }">
              <el-input-number
                v-model="row.price"
                :min="0"
                :precision="2"
                size="small"
                controls-position="right"
                style="width: 100%"
              />
            </template>
          </el-table-column>
          <el-table-column label="成本价" width="130">
            <template #default="{ row }">
              <el-input-number
                v-model="row.costPrice"
                :min="0"
                :precision="2"
                size="small"
                controls-position="right"
                style="width: 100%"
              />
            </template>
          </el-table-column>
          <el-table-column label="SKU封面" width="180">
            <template #default="{ row }">
              <el-input v-model="row.coverImage" size="small" placeholder="图片URL" clearable />
            </template>
          </el-table-column>
          <el-table-column label="发货类型" width="110">
            <template #default="{ row }">
              <el-select v-model="row.shippingType" size="small">
                <el-option label="自动发货" :value="0" />
                <el-option label="人工发货" :value="1" />
                <el-option label="实物发货" :value="2" />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="卡密类型" width="105">
            <template #default="{ row }">
              <el-select v-model="row.cardType" size="small" :disabled="row.shippingType !== 0">
                <el-option label="一次卡" :value="0" />
                <el-option label="重复卡" :value="1" />
              </el-select>
            </template>
          </el-table-column>
          <el-table-column label="最小/最大" width="180">
            <template #default="{ row }">
              <div style="display: flex; gap: 4px">
                <el-input-number v-model="row.minPurchaseQuantity" :min="1" :precision="0" size="small" controls-position="right" style="width: 80px" />
                <el-input-number v-model="row.maxPurchaseQuantity" :min="0" :precision="0" size="small" controls-position="right" style="width: 80px" />
              </div>
            </template>
          </el-table-column>
          <el-table-column :label="stockSource === 1 ? '卡密库存' : '库存'" width="110">
            <template #default="{ row }">
              <el-input-number
                v-if="stockSource === 0"
                v-model="row.manualStock"
                :min="0"
                :precision="0"
                size="small"
                controls-position="right"
                style="width: 100%"
              />
              <span v-else>{{ row.unusedCount ?? 0 }}</span>
            </template>
          </el-table-column>
          <el-table-column label="状态" width="80" align="center">
            <template #default="{ row }">
              <el-switch v-model="row.status" :active-value="1" :inactive-value="0" size="small" />
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" :loading="saving" @click="save">保存</el-button>
    </template>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { computed, reactive, ref, watch } from 'vue';
  import { EleMessage } from 'ele-admin-plus';
  import type { TableInstance, UploadRequestOptions } from 'element-plus';
  import { uploadImageFile } from '@/api/system/file';
  import { PlusOutlined } from '@/components/icons';
  import { getSkuConfig, saveSkuConfig } from '@/api/product/sku';
  import type {
    ProductSku,
    SkuSpecItem,
    SpecGroup,
    SpecValue
  } from '@/api/product/sku/model';
  import type { Product } from '@/api/product/product/model';

  const props = defineProps<{
    data?: Product | null;
  }>();

  const emit = defineEmits<{
    (e: 'done'): void;
  }>();

  const visible = defineModel<boolean>('visible', { default: false });

  const loading = ref(false);
  const saving = ref(false);
  const product = ref<Product | null>(null);
  const stockSource = ref(0);
  const groups = ref<SpecGroup[]>([]);
  const skus = ref<(ProductSku & { rowKey: string })[]>([]);
  const skuTableRef = ref<TableInstance | null>(null);
  const selections = ref<ProductSku[]>([]);
  const batch = reactive<{
    price?: number;
    costPrice?: number;
    manualStock?: number;
    status?: number;
  }>({});

  let tempSeq = -1;
  const nextTempId = () => tempSeq--;

  const specValueText = (row: ProductSku, groupId?: number) => {
    const spec = (row.specs ?? []).find((item) => item.groupId === groupId);
    return spec?.value ?? '';
  };

  const normalizeGroups = (rows: SpecGroup[]) => {
    let ownerSet = false;
    rows.forEach((group) => {
      if (!group.groupId) {
        group.groupId = nextTempId();
      }
      group.values = group.values ?? [];
      group.values.forEach((value) => {
        if (!value.valueId) {
          value.valueId = nextTempId();
        }
      });
      // 重新打开编辑器时，以已有图片判断哪个规格组启用了规格图片；
      // 历史数据中如果多个组都有图片，只保留第一个。
      const hasImage = group.values.some((value) => !!value.image);
      group.imageEnabled = hasImage && !ownerSet;
      if (group.imageEnabled) {
        ownerSet = true;
      }
    });
    return rows;
  };

  /** 当前启用规格图片的规格组（同一商品最多一个） */
  const imageOwnerGroupId = computed(
    () => groups.value.find((group) => group.imageEnabled)?.groupId ?? null
  );

  /** 开启某个规格组的图片时，关闭并清空其他规格组的图片 */
  const toggleGroupImage = (group: SpecGroup, enabled: boolean) => {
    if (enabled) {
      groups.value.forEach((other) => {
        if (other.groupId === group.groupId) {
          return;
        }
        other.imageEnabled = false;
        (other.values ?? []).forEach((value) => {
          value.image = '';
        });
      });
    }
    group.imageEnabled = enabled;
  };

  const load = async () => {
    if (!props.data?.productId) {
      return;
    }
    loading.value = true;
    try {
      const config = await getSkuConfig(props.data.productId);
      product.value = config.product ?? props.data;
      stockSource.value = config.stockSource ?? 0;
      groups.value = normalizeGroups(config.specGroups ?? []);
      skus.value = (config.skuList ?? []).map((sku) => ({
        ...sku,
        specs: sku.specs ?? (sku as any).specList ?? [],
        rowKey: String(sku.skuId ?? nextTempId())
      }));
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    } finally {
      loading.value = false;
    }
  };

  watch(
    () => visible.value,
    (open) => {
      if (open) {
        batch.price = undefined;
        batch.costPrice = undefined;
        batch.manualStock = undefined;
        batch.status = undefined;
        selections.value = [];
        load();
      }
    },
    { immediate: true }
  );

  const addGroup = () => {
    groups.value.push({
      groupId: nextTempId(),
      name: '',
      values: []
    });
  };

  const removeGroup = (index: number) => {
    groups.value.splice(index, 1);
  };

  const addValue = (group: SpecGroup) => {
    group.values = group.values ?? [];
    group.values.push({ valueId: nextTempId(), value: '', image: '' });
  };

  const removeValue = (group: SpecGroup, index: number) => {
    group.values?.splice(index, 1);
  };

  /** 上传规格值图片；点击图片框即可选择并替换 */
  const uploadSpecImage = async (value: SpecValue, options: UploadRequestOptions) => {
    const file = options.file;
    if (!file.type.startsWith('image/')) {
      EleMessage.error({ message: '只能上传图片文件', plain: true });
      options.onError(new Error('invalid image'));
      return;
    }
    if (file.size / 1024 / 1024 > 5) {
      EleMessage.error({ message: '图片大小不能超过5MB', plain: true });
      options.onError(new Error('image too large'));
      return;
    }
    try {
      const res = await uploadImageFile(file);
      value.image = res.url || res.path || '';
      options.onSuccess(res);
      EleMessage.success({ message: '图片上传成功', plain: true });
    } catch (e: any) {
      options.onError(e);
      EleMessage.error({ message: e?.message || '图片上传失败', plain: true });
    }
  };

  const buildSpecKey = (specs: SkuSpecItem[]) =>
    specs
      .map((item) => item.valueId)
      .sort((a, b) => a - b)
      .join('-');

  const generateCombos = () => {
    const usable = groups.value.filter((group) => (group.values ?? []).length > 0);
    for (const group of groups.value) {
      if (!group.name?.trim()) {
        EleMessage.error({ message: '请填写规格组名称', plain: true });
        return false;
      }
      if (!(group.values ?? []).length) {
        EleMessage.error({ message: `规格组「${group.name}」至少需要一个规格值`, plain: true });
        return false;
      }
      if ((group.values ?? []).some((value) => !value.value?.trim())) {
        EleMessage.error({ message: `规格组「${group.name}」存在空规格值`, plain: true });
        return false;
      }
    }
    if (usable.length !== groups.value.length) {
      return false;
    }
    let combos: { groupId: number; valueId: number; name: string; value: string }[][] = [[]];
    for (const group of groups.value) {
      const next: typeof combos = [];
      for (const combo of combos) {
        for (const value of group.values ?? []) {
          next.push([
            ...combo,
            {
              groupId: group.groupId as number,
              valueId: value.valueId as number,
              name: group.name ?? '',
              value: value.value ?? ''
            }
          ]);
        }
      }
      combos = next;
      if (combos.length > 500) {
        EleMessage.error({ message: 'SKU组合不能超过500个', plain: true });
        return false;
      }
    }
    const existing = new Map<string, ProductSku & { rowKey: string }>();
    for (const sku of skus.value) {
      const specs = sku.specs ?? [];
      existing.set(buildSpecKey(specs), sku);
    }
    const base: Product = product.value ?? props.data ?? {};
    skus.value = combos.map((specs, index) => {
      const key = buildSpecKey(specs);
      const found = existing.get(key);
      const name = specs.map((item) => item.value).join(' / ');
      if (found) {
        return { ...found, specs, name: found.name || name, rowKey: found.rowKey };
      }
      return {
        rowKey: String(nextTempId()),
        skuId: 0,
        productId: base.productId,
        name,
        specs,
        coverImage: base.coverImage,
        price: base.price ?? 0,
        costPrice: base.costPrice ?? 0,
        manualStock: 0,
        status: 1,
        cardType: base.cardType ?? 0,
        shippingType: base.shippingType ?? 0,
        minPurchaseQuantity: base.minPurchaseQuantity ?? 1,
        maxPurchaseQuantity: base.maxPurchaseQuantity,
        isAgentPrice: base.isAgentPrice ?? 0,
        agentPrice: base.agentPrice
      };
    });
    if (!groups.value.length) {
      skus.value = [
        {
          ...(skus.value[0] ?? {}),
          rowKey: skus.value[0]?.rowKey ?? String(nextTempId()),
          skuId: skus.value[0]?.skuId ?? 0,
          productId: base.productId,
          name: base.name,
          specs: [],
          price: skus.value[0]?.price ?? base.price ?? 0,
          costPrice: skus.value[0]?.costPrice ?? base.costPrice ?? 0,
          manualStock: skus.value[0]?.manualStock ?? base.inventory ?? 0,
          status: skus.value[0]?.status ?? 1,
          cardType: base.cardType ?? 0,
          shippingType: base.shippingType ?? 0,
          minPurchaseQuantity: base.minPurchaseQuantity ?? 1,
          maxPurchaseQuantity: base.maxPurchaseQuantity
        }
      ];
    }
      return true;
  };

  const onSelectionChange = (rows: ProductSku[]) => {
    selections.value = rows;
  };

  const applyBatch = (selectedOnly: boolean) => {
    const rows = selectedOnly ? selections.value : skus.value;
    if (!rows.length) {
      EleMessage.warning({ message: '请选择要应用的SKU', plain: true });
      return;
    }
    if (batch.price !== undefined) {
      rows.forEach((row) => (row.price = batch.price));
    }
    if (batch.costPrice !== undefined) {
      rows.forEach((row) => (row.costPrice = batch.costPrice));
    }
    if (batch.manualStock !== undefined && stockSource.value === 0) {
      rows.forEach((row) => (row.manualStock = batch.manualStock));
    }
    if (batch.status !== undefined) {
      rows.forEach((row) => (row.status = batch.status));
    }
  };

  const save = async () => {
    if (!product.value?.productId) {
      return;
    }
    if (!generateCombos()) {
      return;
    }
    if (!skus.value.length) {
      EleMessage.error({ message: '请先生成SKU组合', plain: true });
      return;
    }
    if (groups.value.length) {
      for (const group of groups.value) {
        if (!group.name?.trim() || !(group.values ?? []).length) {
          EleMessage.error({ message: '请完善规格组和规格值', plain: true });
          return;
        }
      }
    }
    if (skus.value.some((sku) => sku.price === undefined || sku.price === null || sku.price < 0)) {
      EleMessage.error({ message: '请填写有效的SKU价格', plain: true });
      return;
    }
    saving.value = true;
    try {
      await saveSkuConfig({
        productId: product.value.productId,
        groups: groups.value.map((group, groupIndex) => ({
          groupId: group.groupId,
          name: group.name?.trim(),
          sortOrder: groupIndex,
          values: (group.values ?? []).map((value, valueIndex) => ({
            valueId: value.valueId,
            value: value.value?.trim(),
            image: group.imageEnabled ? value.image || undefined : undefined,
            sortOrder: valueIndex
          }))
        })),
        skus: skus.value.map((sku, index) => ({
          skuId: sku.skuId ?? 0,
          skuCode: sku.skuCode,
          name: sku.name,
          specs: sku.specs ?? [],
          coverImage: sku.coverImage,
          price: sku.price,
          costPrice: sku.costPrice,
          isAgentPrice: sku.isAgentPrice ?? 0,
          agentPrice: sku.agentPrice,
          manualStock: stockSource.value === 0 ? sku.manualStock ?? 0 : undefined,
          sortOrder: index,
          status: sku.status ?? 1,
          wholesaleEnabled: sku.wholesaleEnabled ?? 0,
          wholesaleConfig: sku.wholesaleConfig,
          cardType: sku.cardType ?? 0,
          minPurchaseQuantity: sku.minPurchaseQuantity ?? 1,
          maxPurchaseQuantity: sku.maxPurchaseQuantity,
          shippingType: sku.shippingType ?? 0,
          customInputEnabled: sku.customInputEnabled ?? 0,
          customInput: sku.customInput,
          usageInstructions: sku.usageInstructions
        }))
      });
      EleMessage.success({ message: '保存成功', plain: true });
      visible.value = false;
      emit('done');
    } catch (e: any) {
      EleMessage.error({ message: e.message, plain: true });
    } finally {
      saving.value = false;
    }
  };
</script>

<style lang="scss" scoped>
  .sku-editor {
    max-height: 68vh;
    overflow-y: auto;
    padding-right: 4px;
  }

  .sku-section {
    margin-top: 16px;
  }

  .sku-section-title {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
    font-weight: 600;
  }

  .sku-group {
    padding: 12px;
    margin-bottom: 10px;
    background: var(--el-fill-color-lighter);
    border-radius: 6px;
  }

  .sku-group-head {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .sku-group-image-switch {
    display: flex;
    gap: 6px;
    align-items: center;
    color: var(--el-text-color-secondary);
    font-size: 13px;
  }

  .sku-values {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 10px;
  }

  .sku-value {
    display: flex;
    gap: 10px;
    align-items: center;
  }

  .spec-image-upload {
    flex-shrink: 0;

    :deep(.el-upload) {
      display: block;
    }
  }

  .spec-image-box {
    position: relative;
    width: 48px;
    height: 48px;
    overflow: hidden;
    cursor: pointer;
    background: var(--el-fill-color-blank);
    border: 1px dashed var(--el-border-color);
    border-radius: 6px;
    transition: border-color 0.15s ease;

    &:hover {
      border-color: var(--el-color-primary);

      .spec-image-mask {
        opacity: 1;
      }
    }

    &.has-image {
      border-style: solid;
    }

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .spec-image-empty {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    color: var(--el-text-color-secondary);
    font-size: 18px;
  }

  .spec-image-mask {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    color: #fff;
    pointer-events: none;
    background: rgba(0, 0, 0, 0.45);
    opacity: 0;
    transition: opacity 0.15s ease;
  }

  .sku-batch {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    margin-bottom: 10px;
  }
</style>
