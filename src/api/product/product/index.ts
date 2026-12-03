import request from '@/utils/request';
import type { ApiResult, PageResult } from '@/api';
import type { Product, ProductParam } from './model';
import {MemberRanking, MemberRankingParam} from "@/api/member/member/model";
import {ProductRanking, ProductRankingParam} from "./model";

/**
 * 分页查询角色
 */
export async function pageProducts(params: ProductParam) {
  const res = await request.get<ApiResult<PageResult<Product>>>(
    '/product/product/page',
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
export async function pageRankingProducts(params: ProductRankingParam) {
  const res = await request.get<ApiResult<PageResult<ProductRanking>>>(
    '/dashboard/analysis/productRankingPage',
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
export async function listProducts(params?: ProductParam) {
  const res = await request.get<ApiResult<Product[]>>('/product/product', {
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
export async function addProduct(data: Product) {
  const res = await request.post<ApiResult<unknown>>('/product/product', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改角色
 */
export async function updateProduct(data: Product) {
  const res = await request.put<ApiResult<unknown>>('/product/product', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除角色
 */
export async function removeProduct(id?: number) {
  const res = await request.delete<ApiResult<unknown>>('/product/product/' + id);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除角色
 */
export async function removeProducts(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>('/product/product/batch', {
    data
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量复制商品
 */
export async function copyProducts(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>('/product/product/batchCopyProduct', {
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
export async function updateProductStatus(productId?: number, status?: number) {
  const res = await request.put<ApiResult<unknown>>('/product/product/status', {
    productId,
    status
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
