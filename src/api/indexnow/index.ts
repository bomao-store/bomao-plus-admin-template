import request from '@/utils/request';
import type { ApiResult, PageResult } from '@/api';
import type {
  IndexNowLog,
  IndexNowLogParam,
  IndexNowRun,
  IndexNowRunParam,
  IndexNowSettings,
  IndexNowSettingsSaveParam
} from './model';

/** 查询 IndexNow 设置 */
export async function getIndexNowSettings() {
  const res = await request.get<ApiResult<IndexNowSettings>>(
    '/indexnow/admin/settings'
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 保存 IndexNow 设置 */
export async function updateIndexNowSettings(data: IndexNowSettingsSaveParam) {
  const res = await request.put<ApiResult<IndexNowSettings>>(
    '/indexnow/admin/settings',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 立即批量提交一次 */
export async function runIndexNow() {
  const res = await request.post<ApiResult<IndexNowRun>>('/indexnow/admin/run');
  if (res.data.code === 0) {
    return res.data.data as IndexNowRun;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 运行记录 */
export async function pageIndexNowRuns(params?: IndexNowRunParam) {
  const res = await request.get<ApiResult<PageResult<IndexNowRun>>>(
    '/indexnow/admin/runs',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 提交明细 */
export async function pageIndexNowLogs(params?: IndexNowLogParam) {
  const res = await request.get<ApiResult<PageResult<IndexNowLog>>>(
    '/indexnow/admin/logs',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 单个分销商的 IndexNow 开关 */
export async function updateResellerIndexNow(id: number, enabled: number) {
  const res = await request.put<ApiResult<unknown>>(
    `/indexnow/admin/resellers/${id}/enabled`,
    { enabled }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
