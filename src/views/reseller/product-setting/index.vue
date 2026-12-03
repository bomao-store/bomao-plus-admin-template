<template>
  <ele-page hide-footer flex-table="auto">
    <ele-card search-form>
      <el-form label-width="90px" @keyup.enter="search" @submit.prevent="">
        <el-row :gutter="16">
          <el-col :lg="7" :md="10" :sm="14" :xs="24">
            <el-form-item label="分销商">
              <el-select
                v-model="resellerId"
                filterable
                clearable
                placeholder="请选择分销商"
                class="ele-fluid"
                @change="handleResellerChange"
              >
                <el-option
                  v-for="item in resellerOptions"
                  :key="item.resellerId"
                  :value="item.resellerId"
                  :label="`#${item.resellerId} ${item.memberNickName || ''} ${item.memberEmail || ''}`"
                >
                  <span>#{{ item.resellerId }} {{ item.memberNickName || '-' }}</span>
                  <span style="float: right; color: #999; font-size: 12px">
                    {{ item.memberEmail }}
                  </span>
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="6" :md="8" :sm="12" :xs="24">
            <el-form-item label="商品名称">
              <el-input
                v-model.trim="keyword"
                placeholder="请输入商品名称"
                clearable
              />
            </el-form-item>
          </el-col>
          <el-col :lg="8" :md="12" :sm="24" :xs="24">
            <el-form-item label-width="0px">
              <btn-items
                :wrap="false"
                :items="[
                  { preset: 'search', onClick: () => search() },
                  { preset: 'reset', onClick: () => reset() }
                ]"
              />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </ele-card>

    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="productId"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        :pagination="{ pageSizes: [10, 20, 30, 40, 50, 100] }"
        cache-key="resellerProductSettingTable"
      >
        <template #product="{ row }">
          <div class="product-cell">
            <el-image
              v-if="row.coverImage"
              :src="row.coverImage"
              fit="cover"
              class="product-cover"
            />
            <div class="product-name">{{ row.name }}</div>
          </div>
        </template>
        <template #price="{ row }">
          ¥{{ formatMoney(row.price) }}
        </template>
        <template #categoryCount="{ row }">
          <el-tag v-if="(row.skuCount ?? row.categoryCount ?? 0) > 1" size="small" type="info">
            {{ row.skuCount ?? row.categoryCount }} 个规格
          </el-tag>
          <span v-else class="muted">单规格</span>
        </template>
        <template #listed="{ row }">
          <el-tag
            v-if="row.productSetting && row.productSetting.isListed === 0"
            size="small"
            type="danger"
          >
            已下架
          </el-tag>
          <el-tag v-else size="small" type="success">在售</el-tag>
        </template>
        <template #pricing="{ row }">
          {{ formatPricing(row.productSetting) }}
        </template>
        <template #configured="{ row }">
          <el-tag v-if="row.configured" size="small" type="success">
            {{ row.configured }} 项配置
          </el-tag>
          <span v-else class="muted">未配置</span>
        </template>
        <template #action="{ row }">
          <btn-items
            type="link"
            :items="[
              {
                title: '配置',
                onClick: () => openEdit(row)
              }
            ]"
          />
        </template>
        <template #empty>
          <el-empty
            :description="
              resellerId ? '暂无商品数据' : '请先选择需要配置的分销商'
            "
            :image-size="80"
          />
        </template>
      </ele-pro-table>
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { onMounted, ref } from 'vue';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import {
    listResellerProductProfiles,
    pageResellerProductSettings
  } from '@/api/reseller';
  import type {
    ResellerProductRow,
    ResellerProfileOption
  } from '@/api/reseller/model';
  import { formatMoney, formatPricing } from '../utils';

  defineOptions({ name: 'ResellerProductSetting' });

  const { openModal } = useModal();
  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);
  const resellerOptions = ref<ResellerProfileOption[]>([]);
  const resellerId = ref<number | undefined>(void 0);
  const keyword = ref('');

  const columns = ref<Columns>([
    { type: 'index', columnKey: 'index', width: 50, align: 'center' },
    {
      prop: 'name',
      label: '商品',
      minWidth: 220,
      slot: 'product'
    },
    {
      prop: 'price',
      label: '平台价',
      width: 100,
      align: 'right',
      slot: 'price'
    },
    {
      prop: 'categoryCount',
      label: '规格',
      width: 110,
      align: 'center',
      slot: 'categoryCount'
    },
    {
      prop: 'productSetting.isListed',
      label: '展示状态',
      width: 100,
      align: 'center',
      slot: 'listed'
    },
    {
      prop: 'productSetting.pricingMode',
      label: '商品定价',
      minWidth: 140,
      slot: 'pricing'
    },
    {
      prop: 'configured',
      label: '配置项',
      width: 100,
      align: 'center',
      slot: 'configured'
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 90,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    if (!resellerId.value) {
      return Promise.resolve({ list: [], count: 0 });
    }
    return pageResellerProductSettings({
      ...where,
      ...orders,
      ...pages,
      resellerId: resellerId.value,
      keyword: keyword.value || void 0
    });
  };

  const loadOptions = () => {
    listResellerProductProfiles()
      .then((data) => {
        resellerOptions.value = data;
        if (!resellerId.value && data.length) {
          resellerId.value = data[0].resellerId;
          tableRef.value?.reload?.();
        }
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  const handleResellerChange = () => {
    tableRef.value?.reload?.({ page: 1 });
  };

  const search = () => {
    tableRef.value?.reload?.({ page: 1 });
  };

  const reset = () => {
    keyword.value = '';
    search();
  };

  const reload = () => tableRef.value?.reload?.();

  const openEdit = (row: ResellerProductRow) => {
    if (!resellerId.value) {
      EleMessage.error({ message: '请先选择分销商', plain: true });
      return;
    }
    openModal({
      custom: true,
      asyncComponent: () =>
        import('./components/product-setting-edit.vue'),
      componentProps: {
        data: row,
        resellerId: resellerId.value,
        onDone: reload
      }
    });
  };

  onMounted(loadOptions);
</script>

<style scoped>
  .product-cell {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .product-cover {
    width: 42px;
    height: 42px;
    border-radius: 6px;
    flex-shrink: 0;
    background: #f5f5f5;
  }

  .product-name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .muted {
    color: #bbb;
    font-size: 12px;
  }
</style>
