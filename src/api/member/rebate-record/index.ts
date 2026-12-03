import request from "@/utils/request";
import type { ApiResult, PageResult } from "@/api";
import type { RebateRecord, RebateRecordParam } from "./model";

/**
 * 分页查询用户
 */
export async function pageRebateRecords(params: RebateRecordParam) {
  const res = await request.get<ApiResult<PageResult<RebateRecord>>>(
    '/member/rebate-record/page',
    { params }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询用户列表
 */
export async function listRebateRecords(params?: RebateRecordParam) {
  const res = await request.get<ApiResult<RebateRecord[]>>(
    '/member/rebate-record',
    {
      params
    }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 根据id查询用户
 */
export async function getRebateRecord(id: number) {
  const res = await request.get<ApiResult<RebateRecord>>(
    '/member/rebate-record/' + id
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加用户
 */
export async function addRebateRecord(data: RebateRecord) {
  const res = await request.post<ApiResult<unknown>>(
    '/member/rebate-record',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改用户
 */
export async function updateRebateRecord(data: RebateRecord) {
  const res = await request.put<ApiResult<unknown>>(
    '/member/rebate-record',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除用户
 */
export async function removeRebateRecord(id?: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/member/rebate-record/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除用户
 */
export async function removeRebateRecords(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>(
    '/member/rebate-record/batch',
    {
      data
    }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
