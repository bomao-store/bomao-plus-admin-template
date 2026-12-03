import request from "@/utils/request";
import type { ApiResult, PageResult } from "@/api";
import { Voucher, VoucherParam } from "./model";

/**
 * 分页查询兑换码
 */
export async function pageVouchers(params: VoucherParam) {
  const res = await request.get<ApiResult<PageResult<Voucher>>>(
    '/marketing/voucher/page',
    { params }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询兑换码列表
 */
export async function listVouchers(params?: VoucherParam) {
  const res = await request.get<ApiResult<Voucher[]>>(
    '/marketing/voucher',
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
 * 根据id查询兑换码
 */
export async function getVoucher(id: number) {
  const res = await request.get<ApiResult<Voucher>>(
    '/marketing/voucher/' + id
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加兑换码
 */
export async function addVoucher(data: Voucher) {
  const res = await request.post<ApiResult<unknown>>(
    '/marketing/voucher',
    data
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改兑换码
 */
export async function updateVoucher(data: Voucher) {
  const res = await request.put<ApiResult<unknown>>(
    '/marketing/voucher',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除兑换码
 */
export async function removeVoucher(id?: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/marketing/voucher/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除兑换码
 */
export async function removeVouchers(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>(
    '/marketing/voucher/batch',
    {
      data
    }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
