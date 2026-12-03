import request from '@/utils/request';
import type { ApiResult, PageResult } from '@/api';
import type { Carousel, CarouselParam } from './model';

/**
 * 分页查询轮播图
 */
export async function pageCarousels(params: CarouselParam) {
  const res = await request.get<ApiResult<PageResult<Carousel>>>(
    '/settings/carousel/page',
    { params }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询轮播图列表
 */
export async function listCarousels(params?: CarouselParam) {
  const res = await request.get<ApiResult<Carousel[]>>(
    '/settings/carousel/list',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加轮播图
 */
export async function addCarousel(data: Carousel) {
  const res = await request.post<ApiResult<unknown>>(
    '/settings/carousel',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改轮播图
 */
export async function updateCarousel(data: Carousel) {
  const res = await request.put<ApiResult<unknown>>(
    '/settings/carousel',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除轮播图
 */
export async function removeCarousel(id?: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/settings/carousel/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除轮播图
 */
export async function removeCarousels(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>(
    '/settings/carousel/batch',
    { data }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改轮播图状态
 */
export async function updateCarouselStatus(id?: number, status?: number) {
  const res = await request.put<ApiResult<unknown>>(
    '/settings/carousel/status',
    { id, status }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
