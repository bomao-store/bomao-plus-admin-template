import request from "@/utils/request";
import type { ApiResult, PageResult } from "@/api";
import type { StoreSetting, StoreSettingParam } from "./model";

/**
 * 分页查询用户
 */
export async function pageStoreSettings(params: StoreSettingParam) {
  const res = await request.get<ApiResult<PageResult<StoreSetting>>>(
    '/settings/store-setting/page',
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
export async function listStoreSettings(params?: StoreSettingParam) {
  const res = await request.get<ApiResult<StoreSetting[]>>('/settings/store-setting', {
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
export async function getStoreSetting(id: number) {
  const res = await request.get<ApiResult<StoreSetting>>('/settings/store-setting/' + id);
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加用户
 */
export async function addStoreSetting(data: StoreSetting) {
  const res = await request.post<ApiResult<unknown>>('/settings/store-setting', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改用户
 */
export async function updateStoreSetting(data: StoreSetting) {
  const res = await request.put<ApiResult<unknown>>('/settings/store-setting', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除用户
 */
export async function removeStoreSetting(id?: number) {
  const res = await request.delete<ApiResult<unknown>>('/settings/store-setting/' + id);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除用户
 */
export async function removeStoreSettings(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>('/settings/store-setting/batch', {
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
export async function updateStoreSettingStatus(id?: number, status?: number) {
  const res = await request.put<ApiResult<unknown>>('/settings/store-setting/status', {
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
export async function updateStoreSettingPcStatus(id?: number, isDesktop?: number) {
  const res = await request.put<ApiResult<unknown>>(
    '/settings/store-setting/handlingStatus', { id, isDesktop }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
