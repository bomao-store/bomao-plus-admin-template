import request from '@/utils/request';
import type { ApiResult } from '@/api';
import type { ProductSku, SkuConfig, SkuConfigParam } from './model';

/** 查询商品SKU配置 */
export async function getSkuConfig(productId: number) {
  const res = await request.get<ApiResult<SkuConfig>>('/product/sku/config', {
    params: { productId }
  });
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 保存商品SKU配置 */
export async function saveSkuConfig(data: SkuConfigParam) {
  const res = await request.put<ApiResult<unknown>>('/product/sku/config', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 查询商品SKU列表 */
export async function listSkus(productId: number) {
  const res = await request.get<ApiResult<ProductSku[]>>('/product/sku/list', {
    params: { productId }
  });
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}
