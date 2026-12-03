import request from '@/utils/request';
import type { ApiResult, PageResult } from '@/api';
import type { CardSecret, CardSecretParam } from './model';
import { download } from '@/utils/common';

/**
 * 分页查询卡密
 */
export async function pageCardSecrets(params: CardSecretParam) {
  const res = await request.get<ApiResult<PageResult<CardSecret>>>(
    '/product/card-secret/page',
    { params }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 分页查询卡密
 */
export async function pageScreenCardSecrets(params: CardSecretParam) {
  const res = await request.get<ApiResult<PageResult<CardSecret>>>(
    '/product/card-secret/screen-secret-page',
    { params }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 分页回收站查询卡密
 */
export async function pageCardSecretRecycles(params: CardSecretParam) {
  const res = await request.get<ApiResult<PageResult<CardSecret>>>(
    '/product/card-secret/pageRecycle',
    { params }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询卡密列表
 */
export async function listCardSecrets(params?: CardSecretParam) {
  const res = await request.get<ApiResult<CardSecret[]>>('/product/card-secret', {
    params
  });
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加卡密
 */
export async function addCardSecret(data: CardSecret) {
  const res = await request.post<ApiResult<unknown>>('/product/card-secret', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改卡密
 */
export async function updateCardSecret(data: CardSecret) {
  const res = await request.put<ApiResult<unknown>>('/product/card-secret', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除卡密
 */
export async function throwCardSecret(id?: number) {
  const res = await request.delete<ApiResult<unknown>>('/product/card-secret/throwCard/' + id);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除卡密
 */
export async function throwCardSecrets(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>('/product/card-secret/throwCardBatch', {
    data
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除卡密
 */
export async function recoverCardSecret(id?: number) {
  const res = await request.delete<ApiResult<unknown>>('/product/card-secret/recoverCard/' + id);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除卡密
 */
export async function recoverCardSecrets(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>('/product/card-secret/recoverCardBatch', {
    data
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除卡密
 */
export async function removeCardSecret(id?: number) {
  const res = await request.delete<ApiResult<unknown>>('/product/card-secret/' + id);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除卡密
 */
export async function removeCardSecrets(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>('/product/card-secret/batch', {
    data
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除卡密
 */
export async function removeClenaAlls() {
  const res = await request.delete<ApiResult<unknown>>('/product/card-secret/clena-all-card-secret');
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改商品状态
 */
export async function updateCardSecretStatus(cardSecretId?: number, status?: number) {
  const res = await request.put<ApiResult<unknown>>('/product/card-secret/status', {
    cardSecretId,
    status
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 导出卡密
 */
export async function exportCardSecret(productName?: string, params?: CardSecretParam) {
  try {
    // 发送 GET 请求
    const res = await request.get<Blob>('/product/card-secret/export', {
      params,
      responseType: 'blob', // 必须设置为 blob
    });

    console.log(res.headers)
    // 下载文件
    download(res.data, productName + '.txt', 'text/plain;charset=utf-8');
  } catch (error) {
    console.error('文件下载失败', error);
    throw error; // 如果需要，可以抛出错误以便上层调用处理
  }
}
