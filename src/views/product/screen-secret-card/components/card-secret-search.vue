<!-- 搜索表单 -->
<template>
  <div class="screen-secret-search">
    <el-form label-position="top" @submit.prevent="">
      <el-form-item label="选择商品">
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
      <el-form-item v-if="skuList.length > 1" label="商品规格">
        <el-select
          clearable
          filterable
          v-model="form.skuId"
          placeholder="请选择商品规格"
        >
          <el-option
            v-for="item in skuList"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="卡密状态">
        <el-select clearable v-model="form.status" placeholder="请选择卡密状态">
          <el-option :value="0" label="未出售" />
          <el-option :value="1" label="已出售" />
        </el-select>
      </el-form-item>
      <el-form-item label="检索内容">
        <el-input
          clearable
          type="textarea"
          :maxlength="5000"
          :rows="12"
          show-word-limit
          v-model="form.cardSecrets"
          placeholder="输入要查询的卡密信息、多个请回车换行、一个一行、支持模糊查询"
        />
      </el-form-item>
      <el-form-item>
        <btn-items
          :wrap="false"
          :items="[
            { preset: 'search', onClick: () => search() },
            { preset: 'reset', onClick: () => reset() }
          ]"
        />
      </el-form-item>
    </el-form>
  </div>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import { EleMessage } from 'ele-admin-plus';
  import type { EleTableSelect } from 'ele-admin-plus';
  import type { TableSelectProps } from 'ele-admin-plus/es/ele-table-select/props';
  import TableClassifySelectSearch from '@/views/product/card-secret/components/table-classify-select-search.vue';
  import { pageProducts } from '@/api/product/product';
  import type { Product, ProductParam } from '@/api/product/product/model';
  import { listSkus } from '@/api/product/sku';
  import type { CardSecretParam } from '@/api/product/card-secret/model';
  import { useFormData } from '@/utils/use-form-data';

  type SelectTableProps = Exclude<TableSelectProps['tableProps'], undefined>;

  const emit = defineEmits<{
    (e: 'search', where?: CardSecretParam): void;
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

  /** 商品规格 */
  const skuList = ref<{ value?: number; label?: string }[]>([]);

  /** 表单数据 */
  const [form, resetFields] = useFormData<CardSecretParam>({
    productId: void 0,
    skuId: void 0,
    cardSecrets: void 0,
    status: void 0
  });

  /** 选择商品 */
  const onSelect = (product: Product) => {
    productEntity.value = product;
    form.skuId = void 0;
    skuList.value = [];
    if (product?.productId) {
      listSkus(product.productId)
        .then((list) => {
          skuList.value = list.map((d) => ({
            value: d.skuId,
            label: d.specText || d.name || `SKU ${d.skuId}`
          }));
          if (list.length === 1) {
            form.skuId = list[0].skuId;
          }
        })
        .catch((e) => {
          EleMessage.error({ message: e.message, plain: true });
        });
    }
  };

  /** 商品搜索 */
  const searchProduct = (where: ProductParam) => {
    selectRef.value?.tableRef?.reload?.({ where, page: 1 });
  };

  /** 搜索 */
  const search = () => {
    emit('search', { ...form });
  };

  /** 重置 */
  const reset = () => {
    resetFields();
    productEntity.value = {};
    skuList.value = [];
    search();
  };
</script>

<style lang="scss" scoped>
  .screen-secret-search {
    height: 100%;
    padding: 16px;
    overflow: auto;
  }
</style>
