<!-- 查看邀请用户弹窗 -->
<template>
  <ele-modal :width="800" title="查看邀请用户" v-bind="modalProps">
    <ele-pro-table
      ref="tableRef"
      row-key="id"
      :columns="columns"
      :datasource="datasource"
      :show-overflow-tooltip="true"
      v-model:selections="selections"
      :where="defaultWhere"
      cache-key="proMemberMemberInviteTable"
    >
      <template #toolbar>
        <btn-items :items="[{ preset: 'del', onClick: () => remove() }]" />
      </template>
      <template #action="{ row }">
        <btn-items
          type="link"
          :items="[
            {
              preset: 'del',
              title: '删除邀请',
              onClick: () => remove(row)
            }
          ]"
        />
      </template>
    </ele-pro-table>
  </ele-modal>
</template>

<script lang="ts" setup>
  import { reactive, ref } from 'vue';
  import dayjs from 'dayjs';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import { pageInviteMembers } from '@/api/member/member';
  import type { Member, MemberInvite } from '@/api/member/member/model';
  import {
    removeMemberRelation,
    removeMemberRelations
  } from '@/api/member/member-relation';

  const props = defineProps<{
    /** 当前会员数据 */
    data?: Member | null;
  }>();

  const { modalProps } = useModal();

  /** 表格实例 */
  const tableRef = ref<InstanceType<typeof EleProTable> | null>(null);

  /** 格式化金额 */
  const formatMoney = (value?: number | string | null) => {
    if (value == null || value === '') {
      return '';
    }
    const num = Number(value);
    return Number.isNaN(num) ? String(value) : num.toFixed(2);
  };

  /** 格式化时间 */
  const formatDateTime = (value?: string | number | Date | null) => {
    if (!value) {
      return '';
    }
    const date = dayjs(
      typeof value === 'number' && String(value).length === 10
        ? value * 1000
        : value
    );
    return date.isValid() ? date.format('YYYY-MM-DD HH:mm:ss') : String(value);
  };

  /** 表格列配置 */
  const columns = ref<Columns>([
    {
      type: 'selection',
      columnKey: 'selection',
      width: 50,
      align: 'center'
    },
    {
      prop: 'email',
      label: '邮箱号',
      width: 140,
      align: 'center'
    },
    {
      prop: 'totalOrders',
      label: '订单数量',
      width: 80,
      align: 'center',
      sortable: 'custom'
    },
    {
      prop: 'totalRebateAmount',
      label: '积分合计',
      width: 80,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatMoney(row.totalRebateAmount)
    },
    {
      prop: 'createTime',
      label: '邀请时间',
      width: 120,
      sortable: 'custom',
      formatter: (row) => formatDateTime(row.createTime)
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 70,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  /** 表格选中数据 */
  const selections = ref<MemberInvite[]>([]);

  /** 默认搜索条件 */
  const defaultWhere = reactive({
    id: props.data?.id
  });

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageInviteMembers({ ...where, ...orders, ...pages });
  };

  /** 刷新表格 */
  const reload = () => {
    selections.value = [];
    tableRef.value?.reload?.({ page: 1 });
  };

  /** 删除邀请 */
  const remove = (row?: MemberInvite) => {
    const rows = row == null ? selections.value : [row];
    if (!rows.length) {
      EleMessage.error({ message: '请至少选择一条数据', plain: true });
      return;
    }
    ElMessageBox.confirm(
      row == null ? '确定要删除选中的邀请用户吗？' : '确定要删除此邀请用户吗？',
      '系统提示',
      { type: 'warning', draggable: true }
    )
      .then(() => {
        const loading = EleMessage.loading({
          message: '请求中..',
          plain: true
        });
        const request =
          row == null
            ? removeMemberRelations(rows.map((d) => d.id))
            : removeMemberRelation(row.id);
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
</script>
