import request from "@/utils/request";
import type { ApiResult, PageResult } from "@/api";
import type { MoneyRecord, MoneyRecordParam } from "./model";

/**
 * 分页查询用户
 */
export async function pageMoneyRecords(params: MoneyRecordParam) {
  const res = await request.get<ApiResult<PageResult<MoneyRecord>>>(
    '/income/money-record/page',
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
export async function listMoneyRecords(params?: MoneyRecordParam) {
  const res = await request.get<ApiResult<MoneyRecord[]>>(
    '/income/money-record',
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
export async function getMoneyRecord(id: number) {
  const res = await request.get<ApiResult<MoneyRecord>>(
    '/income/money-record/' + id
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加用户
 */
export async function addMoneyRecord(data: MoneyRecord) {
  const res = await request.post<ApiResult<unknown>>(
    '/income/money-record',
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
export async function updateMoneyRecord(data: MoneyRecord) {
  const res = await request.put<ApiResult<unknown>>(
    '/income/money-record',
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
export async function removeMoneyRecord(id?: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/income/money-record/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除用户
 */
export async function removeMoneyRecords(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>(
    '/income/money-record/batch',
    {
      data
    }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
