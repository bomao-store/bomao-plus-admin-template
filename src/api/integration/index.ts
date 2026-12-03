import request from '@/utils/request';
import { download } from '@/utils/common';
import type { ApiResult, PageResult } from '@/api';
import type {
  ApiCredential,
  ApiCredentialParam,
  CategoryCounts,
  ProcurementOrder,
  ProcurementParam,
  ProcurementStats,
  ProductMapping,
  ProductMappingParam,
  ReconciliationItem,
  ReconciliationJob,
  ReconciliationParam,
  SiteConnection,
  SiteConnectionParam,
  UpstreamCategory,
  UpstreamProductResult
} from './model';

/* ------------------------------ 连接管理 ------------------------------ */

/** 分页查询站点连接 */
export async function pageConnections(params: SiteConnectionParam) {
  const res = await request.get<ApiResult<PageResult<SiteConnection>>>(
    '/integration/admin/connections',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 查询站点连接详情 */
export async function getConnection(id: number) {
  const res = await request.get<ApiResult<SiteConnection>>(
    '/integration/admin/connections/' + id
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 新增站点连接 */
export async function addConnection(data: SiteConnection) {
  const res = await request.post<ApiResult<SiteConnection>>(
    '/integration/admin/connections',
    data
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 修改站点连接 */
export async function updateConnection(id: number, data: SiteConnection) {
  const res = await request.put<ApiResult<SiteConnection>>(
    '/integration/admin/connections/' + id,
    data
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 删除站点连接 */
export async function removeConnection(id: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/integration/admin/connections/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 测试站点连接 */
export async function pingConnection(id: number) {
  const res = await request.post<ApiResult<unknown>>(
    '/integration/admin/connections/' + id + '/ping'
  );
  if (res.data.code === 0) {
    return res.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 修改连接状态 */
export async function updateConnectionStatus(id: number, status: string) {
  const res = await request.put<ApiResult<unknown>>(
    '/integration/admin/connections/' + id + '/status',
    { status }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 查询上游分类 */
export async function listConnectionCategories(connectionId: number) {
  const res = await request.get<
    ApiResult<{ supported: boolean; categories: UpstreamCategory[] }>
  >('/integration/admin/connections/' + connectionId + '/categories');
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 统计上游分类商品数 */
export async function getConnectionCategoryCounts(connectionId: number) {
  const res = await request.get<ApiResult<CategoryCounts>>(
    '/integration/admin/connections/' + connectionId + '/category-counts'
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 重新应用加价 */
export async function reapplyMarkup(connectionId: number) {
  const res = await request.post<ApiResult<{ updated: number }>>(
    '/integration/admin/connections/' + connectionId + '/reapply-markup'
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/* ------------------------------ 商品映射 ------------------------------ */

/** 查询上游商品（用于导入） */
export async function listUpstreamProducts(params: {
  connectionId: number;
  page?: number;
  pageSize?: number;
  categoryId?: number;
  keyword?: string;
  includeInactive?: boolean;
}) {
  const res = await request.get<ApiResult<UpstreamProductResult>>(
    '/integration/admin/upstream-products',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 查询上游分类（用于导入） */
export async function listUpstreamCategories(connectionId: number) {
  const res = await request.get<
    ApiResult<{ supported: boolean; categories: UpstreamCategory[] }>
  >('/integration/admin/upstream-categories', { params: { connectionId } });
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 分页查询商品映射 */
export async function pageMappings(params: ProductMappingParam) {
  const res = await request.get<ApiResult<PageResult<ProductMapping>>>(
    '/integration/admin/mappings',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 查询商品映射详情 */
export async function getMapping(id: number) {
  const res = await request.get<ApiResult<ProductMapping>>(
    '/integration/admin/mappings/' + id
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 导入上游商品 */
export async function importMapping(data: {
  connectionId: number;
  upstreamProductId: number;
  localClassifyId?: number;
  uniqueLink?: string;
  autoCreateClassify?: boolean;
}) {
  const res = await request.post<ApiResult<ProductMapping>>(
    '/integration/admin/mappings/import',
    data
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 批量导入上游商品 */
export async function batchImportMappings(data: {
  connectionId: number;
  upstreamProductIds: number[];
  localClassifyId?: number;
  autoCreateClassify?: boolean;
}) {
  const res = await request.post<ApiResult<unknown>>(
    '/integration/admin/mappings/batch-import',
    data
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 按上游分类批量导入 */
export async function batchImportByCategory(data: {
  connectionId: number;
  upstreamCategoryId?: number;
  localClassifyId?: number;
  autoCreateClassify?: boolean;
}) {
  const res = await request.post<ApiResult<unknown>>(
    '/integration/admin/mappings/batch-import-by-category',
    data
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 同步商品映射 */
export async function syncMapping(id: number) {
  const res = await request.post<ApiResult<ProductMapping>>(
    '/integration/admin/mappings/' + id + '/sync'
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 批量同步商品映射 */
export async function batchSyncMappings(ids: number[]) {
  const res = await request.post<ApiResult<unknown>>(
    '/integration/admin/mappings/batch-sync',
    { ids }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 修改映射状态 */
export async function updateMappingStatus(id: number, isActive: boolean) {
  const res = await request.put<ApiResult<unknown>>(
    '/integration/admin/mappings/' + id + '/status',
    { isActive }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 批量修改映射状态 */
export async function batchUpdateMappingStatus(
  ids: number[],
  isActive: boolean
) {
  const res = await request.post<ApiResult<unknown>>(
    '/integration/admin/mappings/batch-status',
    { ids, isActive }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 删除映射 */
export async function removeMapping(id: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/integration/admin/mappings/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 批量删除映射 */
export async function batchRemoveMappings(ids: number[]) {
  const res = await request.post<ApiResult<unknown>>(
    '/integration/admin/mappings/batch-delete',
    { ids }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/* ------------------------------ 采购单 ------------------------------ */

/** 分页查询采购单 */
export async function pageProcurements(params: ProcurementParam) {
  const res = await request.get<ApiResult<PageResult<ProcurementOrder>>>(
    '/integration/admin/procurements',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 采购单统计 */
export async function getProcurementStats(params: ProcurementParam) {
  const res = await request.get<ApiResult<ProcurementStats>>(
    '/integration/admin/procurements/stats',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 采购单详情 */
export async function getProcurement(id: number) {
  const res = await request.get<ApiResult<ProcurementOrder>>(
    '/integration/admin/procurements/' + id
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 下载上游交付内容 */
export async function downloadProcurementPayload(id: number) {
  const res = await request.get<Blob>(
    '/integration/admin/procurements/' + id + '/payload',
    { responseType: 'blob' }
  );
  download(res.data, 'procurement-' + id + '.txt', 'text/plain;charset=utf-8');
}

/** 重试采购单 */
export async function retryProcurement(id: number) {
  const res = await request.post<ApiResult<unknown>>(
    '/integration/admin/procurements/' + id + '/retry'
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 取消采购单 */
export async function cancelProcurement(id: number) {
  const res = await request.post<ApiResult<unknown>>(
    '/integration/admin/procurements/' + id + '/cancel'
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/* ------------------------------ 对账 ------------------------------ */

/** 发起对账 */
export async function runReconciliation(data: {
  connectionId: number;
  type: string;
  timeRangeStart: string;
  timeRangeEnd: string;
}) {
  const res = await request.post<ApiResult<ReconciliationJob>>(
    '/integration/admin/reconciliation/run',
    data
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 分页查询对账任务 */
export async function pageReconciliationJobs(params: ReconciliationParam) {
  const res = await request.get<ApiResult<PageResult<ReconciliationJob>>>(
    '/integration/admin/reconciliation/jobs',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 查询对账详情 */
export async function getReconciliationJob(id: number) {
  const res = await request.get<ApiResult<ReconciliationJob>>(
    '/integration/admin/reconciliation/jobs/' + id
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 处理对账差异 */
export async function resolveReconciliationItem(
  id: number,
  remark: string
) {
  const res = await request.put<ApiResult<unknown>>(
    '/integration/admin/reconciliation/items/' + id + '/resolve',
    { remark }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 对账差异项类型（用于弹窗展示） */
export type { ReconciliationItem };

/* ------------------------------ API 凭证 ------------------------------ */

/** 分页查询 API 凭证 */
export async function pageApiCredentials(params: ApiCredentialParam) {
  const res = await request.get<ApiResult<PageResult<ApiCredential>>>(
    '/integration/admin/credentials',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 查询 API 凭证详情 */
export async function getApiCredential(id: number) {
  const res = await request.get<ApiResult<ApiCredential>>(
    '/integration/admin/credentials/' + id
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 审核通过 API 凭证 */
export async function approveApiCredential(id: number) {
  const res = await request.post<ApiResult<unknown>>(
    '/integration/admin/credentials/' + id + '/approve'
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 拒绝 API 凭证 */
export async function rejectApiCredential(id: number, reason: string) {
  const res = await request.post<ApiResult<unknown>>(
    '/integration/admin/credentials/' + id + '/reject',
    { reason }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 启停 API 凭证 */
export async function updateApiCredentialStatus(
  id: number,
  isActive: boolean
) {
  const res = await request.put<ApiResult<unknown>>(
    '/integration/admin/credentials/' + id + '/status',
    { isActive }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 删除 API 凭证 */
export async function removeApiCredential(id: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/integration/admin/credentials/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
