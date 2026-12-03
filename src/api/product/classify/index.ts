import request from '@/utils/request';
import type { ApiResult, PageResult } from '@/api';
import type { Classify, ClassifyParam } from './model';

/**
 * 分页查询角色
 */
export async function pageClassifys(params: ClassifyParam) {
  const res = await request.get<ApiResult<PageResult<Classify>>>(
    '/product/classify/page',
    { params }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询角色列表
 */
export async function listClassifys(params?: ClassifyParam) {
  const res = await request.get<ApiResult<Classify[]>>('/product/classify', {
    params
  });
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加角色
 */
export async function addClassify(data: Classify) {
  const res = await request.post<ApiResult<unknown>>('/product/classify', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改角色
 */
export async function updateClassify(data: Classify) {
  const res = await request.put<ApiResult<unknown>>('/product/classify', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除角色
 */
export async function removeClassify(id?: number) {
  const res = await request.delete<ApiResult<unknown>>('/product/classify/' + id);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除角色
 */
export async function removeClassifys(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>('/product/classify/batch', {
    data
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改商品状态
 */
export async function updateClassifyStatus(classifyId?: number, status?: number) {
  const res = await request.put<ApiResult<unknown>>('/product/classify/status', {
    classifyId,
    status
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
