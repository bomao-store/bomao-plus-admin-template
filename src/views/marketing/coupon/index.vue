<template>
  <ele-page hide-footer flex-table="auto">
    <coupon-search @search="(where) => reload(where, 1)" />
    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="couponId"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        v-model:selections="selections"
        :highlight-current-row="true"
        cache-key="MarketingCouponTable"
      >
        <template #toolbar>
          <btn-items
            :items="[
              {
                preset: 'add',
                title: '添加优惠券',
                onClick: () => openEdit()
              },
              { preset: 'del', onClick: () => remove() }
            ]"
          />
        </template>
        <template #couponType="{ row }">
          <el-tag
            size="small"
            :type="row.couponType == 0 ? 'success' : 'warning'"
            :disable-transitions="true"
          >
            {{ row.couponType == 0 ? '一次券' : '重复券' }}
          </el-tag>
        </template>
        <template #discountType="{ row }">
          <el-tag
            v-if="row.discountType == 0"
            size="small"
            type="success"
            :disable-transitions="true"
          >
            满减
          </el-tag>
          <el-tag
            v-else-if="row.discountType == 1"
            size="small"
            type="warning"
            :disable-transitions="true"
          >
            折扣
          </el-tag>
        </template>
        <template #discountValue="{ row }">
          <div v-if="row.discountType == 0">{{ row.discountValue }} 元</div>
          <div v-else-if="row.discountType == 1">
            {{ row.discountValue }} 折
          </div>
        </template>
        <template #status="{ row }">
          <el-switch
            size="small"
            :model-value="row.status === 1"
            active-text="启用"
            inactive-text="关闭"
            @change="(checked: boolean) => editStatus(checked, row)"
          />
        </template>
        <template #action="{ row }">
          <btn-items
            divider
            type="link"
            :items="[
              { preset: 'edit', onClick: () => openEdit(row) },
              { preset: 'del', onClick: () => remove(row) }
            ]"
          />
        </template>
      </ele-pro-table>
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { ref } from 'vue';
  import dayjs from 'dayjs';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    DatasourceFunction,
    Columns
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import CouponSearch from './components/coupon-search.vue';
  import {
    pageCoupons,
    removeCoupon,
    removeCoupons,
    updateCouponStatus
  } from '@/api/marketing/coupon';
  import type { Coupon, CouponParam } from '@/api/marketing/coupon/model';

  defineOptions({ name: 'MarketingCoupon' });

  const { openModal } = useModal();

  /** 表格实例 */
  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  /** 表格列配置 */
  const columns = ref<Columns>([
    {
      type: 'selection',
      columnKey: 'selection',
      width: 50,
      align: 'center',
      showOverflowTooltip: false
    },
    {
      type: 'index',
      columnKey: 'index',
      width: 50,
      align: 'center'
    },
    {
      prop: 'title',
      label: '标题',
      minWidth: 160
    },
    {
      prop: 'discountType',
      label: '折扣类型',
      width: 100,
      align: 'center',
      slot: 'discountType',
      formatter: (row) => (row.discountType == 0 ? '满减' : '折扣')
    },
    {
      prop: 'discountValue',
      label: '折扣',
      width: 90,
      align: 'center',
      slot: 'discountValue'
    },
    {
      prop: 'code',
      label: '优惠券代码',
      width: 140,
      align: 'center'
    },
    {
      prop: 'couponType',
      label: '优惠券类型',
      width: 110,
      align: 'center',
      slot: 'couponType',
      formatter: (row) => (row.couponType == 0 ? '一次券' : '重复券')
    },
    {
      prop: 'totalQuantity',
      label: '发行总量',
      width: 100,
      align: 'center'
    },
    {
      prop: 'remainingQuantity',
      label: '可用数量',
      width: 100,
      align: 'center'
    },
    {
      prop: 'status',
      label: '状态',
      width: 100,
      align: 'center',
      sortable: 'custom',
      slot: 'status',
      formatter: (row) => (row.status === 1 ? '启用' : '关闭')
    },
    {
      prop: 'createTime',
      label: '创建时间',
      sortable: 'custom',
      width: 180,
      align: 'center',
      formatter: (row) =>
        row.createTime
          ? dayjs(row.createTime).format('YYYY-MM-DD HH:mm:ss')
          : ''
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 140,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  /** 表格选中数据 */
  const selections = ref<Coupon[]>([]);

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageCoupons({ ...where, ...orders, ...pages });
  };

  /** 搜索 */
  const reload = (where?: CouponParam, page?: number) => {
    selections.value = [];
    tableRef.value?.reload?.({ where, page });
  };

  /** 打开编辑弹窗 */
  const openEdit = (row?: Coupon) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/coupon-edit.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 删除 */
  const remove = (row?: Coupon) => {
    const rows = row == null ? selections.value : [row];
    if (!rows.length) {
      EleMessage.error({ message: '请至少选择一条数据', plain: true });
      return;
    }
    ElMessageBox.confirm(
      `确定要删除“${rows.map((d) => d.title).join(', ')}”吗?`,
      '系统提示',
      { type: 'warning', draggable: true }
    )
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        const request = row
          ? removeCoupon(row.couponId)
          : removeCoupons(rows.map((d) => d.couponId));
        request
          .then((msg) => {
            loading.close();
            EleMessage.success({ message: msg, plain: true });
            reload();
          })
          .catch((e) => {
            loading.close();
            EleMessage.error({ message: e.message, plain: true });
          });
      })
      .catch(() => {});
  };

  /** 修改优惠券状态 */
  const editStatus = (checked: boolean, row: Coupon) => {
    const status = checked ? 1 : 0;
    updateCouponStatus(row.couponId, status)
      .then((msg) => {
        row.status = status;
        EleMessage.success({ message: msg, plain: true });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };
</script>
