import request from "@/utils/request";
import type { ApiResult, PageResult } from "@/api";
import { WithdrawRecord, WithdrawRecordParam } from "./model";

/**
 * 分页查询用户
 */
export async function pageWithdrawRecords(params: WithdrawRecordParam) {
  const res = await request.get<ApiResult<PageResult<WithdrawRecord>>>(
    '/member/withdraw-record/page',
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
export async function listWithdrawRecords(params?: WithdrawRecordParam) {
  const res = await request.get<ApiResult<WithdrawRecord[]>>(
    '/member/withdraw-record',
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
export async function getWithdrawRecord(id: number) {
  const res = await request.get<ApiResult<WithdrawRecord>>(
    '/member/withdraw-record/' + id
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加用户
 */
export async function addWithdrawRecord(data: WithdrawRecord) {
  const res = await request.post<ApiResult<unknown>>(
    '/member/withdraw-record',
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
export async function updateWithdrawRecord(data: WithdrawRecord) {
  const res = await request.put<ApiResult<unknown>>(
    '/member/withdraw-record',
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
export async function removeWithdrawRecord(id?: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/member/withdraw-record/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除用户
 */
export async function removeWithdrawRecords(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>(
    '/member/withdraw-record/batch',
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
 * 完成提现
 */
export async function updateFinishWithdraw(data: WithdrawRecord) {
  const res = await request.put<ApiResult<unknown>>(
    '/member/withdraw-record/finishWithdraw',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
