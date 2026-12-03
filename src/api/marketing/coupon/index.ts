import request from "@/utils/request";
import type { ApiResult, PageResult } from "@/api";
import type { Coupon, CouponParam } from "./model";
import {ProductFormState} from "./model";

/**
 * 分页查询优惠券
 */
export async function pageCoupons(params: CouponParam) {
  const res = await request.get<ApiResult<PageResult<Coupon>>>(
    '/marketing/coupon/page',
    { params }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询优惠券列表
 */
export async function listCoupons(params?: CouponParam) {
  const res = await request.get<ApiResult<Coupon[]>>('/marketing/coupon', {
    params
  });
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 根据id查询优惠券
 */
export async function getCoupon(id?: number) {
  const res = await request.get<ApiResult<Coupon>>('/marketing/coupon/' + id);
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加优惠券
 */
export async function addCoupon(data: ProductFormState) {
  const res = await request.post<ApiResult<unknown>>('/marketing/coupon', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改优惠券
 */
export async function updateCoupon(data: ProductFormState) {
  const res = await request.put<ApiResult<unknown>>('/marketing/coupon', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除优惠券
 */
export async function removeCoupon(id?: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/marketing/coupon/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除优惠券
 */
export async function removeCoupons(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>(
    '/marketing/coupon/batch',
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
 * 修改状态
 */
export async function updateCouponStatus(id?: number, status?: number) {
  const res = await request.put<ApiResult<unknown>>('/marketing/coupon/status', {
    id,
    status
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
