import request from '@/utils/request';
import type { ApiResult, PageResult } from '@/api';
import {
  BalanceRanking,
  BalanceRankingParam,
  RechargeRecord,
  RechargeRecordParam
} from './model';

/**
 * 分页查询用户
 */
export async function pageRechargeRecords(params: RechargeRecordParam) {
  const res = await request.get<ApiResult<PageResult<RechargeRecord>>>(
    '/income/recharge-record/page',
    { params }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 分页查询用户
 */
export async function pageRankingBalances(params: BalanceRankingParam) {
  const res = await request.get<ApiResult<PageResult<BalanceRanking>>>(
    '/dashboard/analysis/balanceRankingPage',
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
export async function listRechargeRecords(params?: RechargeRecordParam) {
  const res = await request.get<ApiResult<RechargeRecord[]>>(
    '/income/recharge-record',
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
export async function getRechargeRecord(id: string | number) {
  const res = await request.get<ApiResult<RechargeRecord>>(
    '/income/recharge-record/' + id
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加用户
 */
export async function addRechargeRecord(data: RechargeRecord) {
  const res = await request.post<ApiResult<unknown>>(
    '/income/recharge-record',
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
export async function updateRechargeRecord(data: RechargeRecord) {
  const res = await request.put<ApiResult<unknown>>(
    '/income/recharge-record',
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
export async function removeRechargeRecord(id?: string | number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/income/recharge-record/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除用户
 */
export async function removeRechargeRecords(
  data: (string | number | undefined)[]
) {
  const res = await request.delete<ApiResult<unknown>>(
    '/income/recharge-record/batch',
    {
      data
    }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 清理未支付订单
 */
export async function clearRechargeRecords() {
  const res = await request.delete<ApiResult<unknown>>(
    '/income/recharge-record/clearUnpaid'
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
