import request from "@/utils/request";
import type { ApiResult, PageResult } from "@/api";
import type { PayConfig, PayConfigParam } from "./model";

/**
 * 分页查询用户
 */
export async function pagePayConfigs(params: PayConfigParam) {
  const res = await request.get<ApiResult<PageResult<PayConfig>>>(
    '/settings/pay-config/page',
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
export async function listPayConfigs(params?: PayConfigParam) {
  const res = await request.get<ApiResult<PayConfig[]>>('/settings/pay-config', {
    params
  });
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 根据id查询用户
 */
export async function getPayConfig(id: number) {
  const res = await request.get<ApiResult<PayConfig>>('/settings/pay-config/' + id);
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加用户
 */
export async function addPayConfig(data: PayConfig) {
  const res = await request.post<ApiResult<unknown>>('/settings/pay-config', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改用户
 */
export async function updatePayConfig(data: PayConfig) {
  const res = await request.put<ApiResult<unknown>>('/settings/pay-config', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除用户
 */
export async function removePayConfig(id?: number) {
  const res = await request.delete<ApiResult<unknown>>('/settings/pay-config/' + id);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除用户
 */
export async function removePayConfigs(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>('/settings/pay-config/batch', {
    data
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改用户状态
 */
export async function updatePayConfigStatus(id?: number, status?: number) {
  const res = await request.put<ApiResult<unknown>>('/settings/pay-config/status', {
    id,
    status
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改用户状态
 */
export async function updatePayConfigPcStatus(id?: number, isDesktop?: number) {
  const res = await request.put<ApiResult<unknown>>(
    '/settings/pay-config/handlingPcStatus', { id, isDesktop }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改用户状态
 */
export async function updatePayConfigMobileStatus(id?: number, isMobile?: number) {
  const res = await request.put<ApiResult<unknown>>(
    '/settings/pay-config/handlingMobileStatus', { id, isMobile }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
