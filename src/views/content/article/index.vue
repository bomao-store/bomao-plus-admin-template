<template>
  <ele-page hide-footer flex-table="auto">
    <article-search @search="(where) => reload(where, 1)" />
    <ele-card :body-style="{ paddingTop: '8px' }" flex-table="auto">
      <ele-pro-table
        ref="tableRef"
        row-key="id"
        :columns="columns"
        :datasource="datasource"
        :show-overflow-tooltip="true"
        v-model:selections="selections"
        :highlight-current-row="true"
        cache-key="ContentArticleTable"
      >
        <template #toolbar>
          <btn-items
            :items="[
              {
                preset: 'add',
                title: '添加文章',
                onClick: () => openEdit()
              },
              { preset: 'del', onClick: () => remove() }
            ]"
          />
        </template>
        <template #cover="{ row }">
          <el-avatar
            v-if="row.cover"
            shape="square"
            :size="32"
            :src="row.cover"
          />
          <el-avatar
            v-else
            shape="square"
            :size="32"
            style="background: var(--el-color-primary)"
          >
            {{
              row.title && row.title.length > 2
                ? row.title.substring(row.title.length - 2)
                : row.title
            }}
          </el-avatar>
        </template>
        <template #status="{ row }">
          <el-switch
            size="small"
            :model-value="row.status === 1"
            active-text="上架"
            inactive-text="下架"
            @change="(checked: boolean) => editStatus(checked, row)"
          />
        </template>
        <template #action="{ row }">
          <btn-items
            divider
            type="link"
            :items="[
              {
                preset: 'edit',
                title: '编辑文章',
                onClick: () => openEdit(row)
              },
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
  import ArticleSearch from './components/search.vue';
  import {
    pageArticles,
    removeArticle,
    removeArticles,
    updateArticleStatus
  } from '@/api/content/article';
  import type { Article, ArticleParam } from '@/api/content/article/model';

  defineOptions({ name: 'ContentArticle' });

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
      prop: 'cover',
      label: '封面',
      width: 80,
      align: 'center',
      slot: 'cover'
    },
    {
      prop: 'title',
      label: '文章标题',
      minWidth: 180
    },
    {
      prop: 'summary',
      label: '摘要',
      minWidth: 150
    },
    {
      prop: 'content',
      label: '内容',
      minWidth: 150,
      sortable: 'custom'
    },
    {
      prop: 'status',
      label: '状态',
      width: 100,
      align: 'center',
      slot: 'status',
      formatter: (row) => (row.status === 1 ? '上架' : '下架')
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
      width: 160,
      align: 'center',
      slot: 'action',
      hideInPrint: true,
      hideInExport: true
    }
  ]);

  /** 表格选中数据 */
  const selections = ref<Article[]>([]);

  /** 表格数据源 */
  const datasource: DatasourceFunction = ({ pages, where, orders }) => {
    return pageArticles({ ...where, ...orders, ...pages });
  };

  /** 搜索 */
  const reload = (where?: ArticleParam, page?: number) => {
    selections.value = [];
    tableRef.value?.reload?.({ where, page });
  };

  /** 打开编辑弹窗 */
  const openEdit = (row?: Article) => {
    openModal({
      custom: true,
      asyncComponent: () => import('./components/article-edit.vue'),
      componentProps: { data: row, onDone: () => reload() }
    });
  };

  /** 删除 */
  const remove = (row?: Article) => {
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
          ? removeArticle(row.id)
          : removeArticles(rows.map((d) => d.id));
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

  /** 修改分类状态 */
  const editStatus = (checked: boolean, row: Article) => {
    const status = checked ? 1 : 0;
    updateArticleStatus(row.id, status)
      .then((msg) => {
        row.status = status;
        EleMessage.success({ message: msg, plain: true });
      })
      .catch((e) => {
        EleMessage.error({ message: e.message, plain: true });
      });
  };
</script>
