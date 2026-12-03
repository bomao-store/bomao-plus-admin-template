<template>
  <ele-page hide-footer flex-table="auto">
    <member-list-search :where="defaultWhere" @search="reload" />
    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="id"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        v-model:selections="selections"
        :where="defaultWhere"
        cache-key="proMemberMemberTable"
      >
        <template #toolbar>
          <btn-items :items="[{ preset: 'del', onClick: () => remove() }]" />
        </template>
        <template #avatar="{ row }">
          <el-avatar v-if="row.avatar" :src="row.avatar" :size="32" />
          <el-avatar
            v-else
            :size="32"
            :style="{ background: 'var(--el-color-primary)' }"
          >
            {{
              row.nickName && row.nickName.length > 2
                ? row.nickName.substring(row.nickName.length - 2)
                : row.nickName
            }}
          </el-avatar>
        </template>
        <template #rebatePercentage="{ row }">
          {{ row.rebatePercentage }} %
        </template>
        <template #isAgent="{ row }">
          <el-tooltip
            :content="`到期时间: ${
              row.isAgent === 1 ? row.agentExpireDate : '暂未开通'
            }`"
          >
            <el-tag
              size="small"
              :type="row.isAgent === 1 ? 'success' : 'warning'"
            >
              {{ row.isAgent === 1 ? row.agentName : '暂未开通' }}
            </el-tag>
          </el-tooltip>
        </template>
        <template #state="{ row }">
          <el-switch
            size="small"
            :model-value="row.state === 0"
            @change="(checked: boolean) => editStatus(checked, row)"
          />
        </template>
        <template #totalInviteCount="{ row }">
          <span>{{ row.totalInviteCount }}</span>
          <el-divider direction="vertical" />
          <el-link type="primary" underline="never" @click="openInvite(row)">
            查看邀请
          </el-link>
        </template>
        <template #tags="{ row }">
          <el-link
            v-if="row.tags"
            type="primary"
            underline="never"
            @click="openTags(row)"
          >
            {{ row.tags }}
          </el-link>
          <el-link
            v-else
            type="primary"
            underline="never"
            @click="openTags(row)"
          >
            编辑备注
          </el-link>
        </template>
        <template #action="{ row }">
          <btn-items
            divider
            type="link"
            :items="[
              {
                title: '充值/扣除',
                onClick: () => openRecharge(row)
              },
              {
                preset: 'more',
                title: '更多操作',
                dropdownProps: { trigger: 'click' },
                dropdownItems: [
                  {
                    title: '开通会员',
                    onClick: () => openAgent(row)
                  },
                  {
                    title: '返现比例',
                    divided: true,
                    onClick: () => openRebate(row)
                  },
                  {
                    title: '修改用户',
                    divided: true,
                    onClick: () => openEdit(row)
                  },
                  {
                    preset: 'del',
                    title: '删除用户',
                    danger: true,
                    divided: true,
                    onClick: () => remove(row)
                  }
                ]
              }
            ]"
          />
        </template>
      </ele-pro-table>
    </ele-card>
  </ele-page>
</template>

<script lang="ts" setup>
  import { reactive, ref, watch } from 'vue';
  import dayjs from 'dayjs';
  import { useRouter } from 'vue-router';
  import { ElMessageBox } from 'element-plus';
  import { EleMessage, useModal } from 'ele-admin-plus';
  import type { EleProTable } from 'ele-admin-plus';
  import type {
    Columns,
    DatasourceFunction
  } from 'ele-admin-plus/es/ele-pro-table/types';
  import MemberListSearch from './components/member-list-search.vue';
  import {
    pageMembers,
    removeMember,
    removeMembers,
    updateMemberStatus
  } from '@/api/member/member';
  import type { Member, MemberParam } from '@/api/member/member/model';

  defineOptions({ name: 'MemberMember' });

  const { currentRoute } = useRouter();
  const { openModal } = useModal();

  /** 路由路径 */
  const ROUTE_PATH = '/ticketing/ticket';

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
      prop: 'avatar',
      label: '头像',
      width: 80,
      align: 'center',
      slot: 'avatar'
    },
    {
      prop: 'email',
      label: '邮箱号',
      width: 180
    },
    {
      prop: 'balance',
      label: '账户余额',
      width: 100,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatMoney(row.balance)
    },
    {
      prop: 'consumeAmount',
      label: '累计消费',
      width: 100,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatMoney(row.consumeAmount)
    },
    {
      prop: 'rebateAmount',
      label: '积分数量',
      width: 100,
      align: 'center',
      sortable: 'custom',
      formatter: (row) => formatMoney(row.rebateAmount)
    },
    {
      prop: 'rebatePercentage',
      label: '返现比例',
      width: 90,
      align: 'center',
      slot: 'rebatePercentage'
    },
    {
      prop: 'totalInviteCount',
      label: '邀请用户',
      width: 130,
      align: 'center',
      sortable: 'custom',
      slot: 'totalInviteCount'
    },
    {
      prop: 'isAgent',
      label: '会员状态',
      width: 100,
      align: 'center',
      sortable: 'custom',
      slot: 'isAgent'
    },
    {
      prop: 'state',
      label: '状态',
      width: 100,
      align: 'center',
      sortable: 'custom',
      slot: 'state'
    },
    {
      prop: 'tags',
      label: '会员备注',
      width: 120,
      align: 'center',
      sortable: 'custom',
      slot: 'tags'
    },
    {
      prop: 'createTime',
      label: '注册时间',
      width: 180,
      sortable: 'custom',
      formatter: (row) => formatDateTime(row.createTime)
    },
    {
      columnKey: 'action',
      label: '操作',
      width: 180,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  /** 表格选中数据 */
  const selections = ref<Member[]>([]);

  /** 默认搜索条件 */
  const defaultWhere = reactive<MemberParam>({
    id: currentRoute.value.query.memberId as unknown as number,
    email: ''
  });

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageMembers({ ...where, ...orders, ...pages });
  };

  /** 搜索 */
  const reload = (where?: MemberParam) => {
    selections.value = [];
    tableRef.value?.reload?.({ where, page: 1 });
  };

  /** 打开编辑弹窗 */
  const openEdit = (row?: Member) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/member-list-edit.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 打开余额充值弹窗 */
  const openRecharge = (row?: Member) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/member-list-recharge.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 打开返现比例弹窗 */
  const openRebate = (row?: Member) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/member-list-rebate.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 打开会员套餐弹窗 */
  const openAgent = (row?: Member) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/member-list-agent.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 打开客户备注弹窗 */
  const openTags = (row?: Member) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/member-list-remark.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 打开邀请用户弹窗 */
  const openInvite = (row?: Member) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/member-list-Invite.vue'),
      componentProps: { data: row }
    });
  };

  /** 删除 */
  const remove = (row?: Member) => {
    const rows = row == null ? selections.value : [row];
    if (!rows.length) {
      EleMessage.error({ message: '请至少选择一条数据', plain: true });
      return;
    }
    ElMessageBox.confirm(
      row == null ? '确定要删除选中的用户吗?' : '确定要删除此用户吗？',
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
            ? removeMembers(rows.map((d) => d.id))
            : removeMember(row.id);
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

  /** 修改用户状态 */
  const editStatus = (checked: boolean, row: Member) => {
    const state = checked ? 0 : 1;
    updateMemberStatus(row.id, state)
      .then((msg) => {
        row.state = state;
        EleMessage.success({ message: msg, plain: true });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };

  /** 路由变化时更新默认搜索条件 */
  watch(currentRoute, (route) => {
    if (route.path !== ROUTE_PATH) {
      return;
    }
    const memberId = route.query.memberId;
    if (memberId) {
      defaultWhere.id = memberId as unknown as number;
    }
  });
</script>
