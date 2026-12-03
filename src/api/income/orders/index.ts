import request from '@/utils/request';
import type { ApiResult, PageResult } from '@/api';
import type {
  AnalysisData,
  Order,
  OrderParam,
  SaleroomData
} from './model';

/**
 * 分页查询订单
 */
export async function pageOrders(params: OrderParam) {
  const res = await request.get<ApiResult<PageResult<Order>>>(
    '/income/orders/page',
    { params }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询订单列表
 */
export async function listOrders(params?: OrderParam) {
  const res = await request.get<ApiResult<Order[]>>('/income/orders', {
    params
  });
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加订单
 */
export async function addOrder(data: Order) {
  const res = await request.post<ApiResult<unknown>>('/income/orders', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改订单
 */
export async function updateOrder(data: Order) {
  const res = await request.put<ApiResult<unknown>>('/income/orders', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 订单发货
 */
export async function delivery(data: Order) {
  const res = await request.post<ApiResult<unknown>>(
    '/income/orders/delivery',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 补发订单
 */
export async function fillOrder(data: Order) {
  const res = await request.put<ApiResult<unknown>>(
    '/income/orders/fillOrder',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 订单退款
 */
export async function submitOrdersRefund(params: OrderParam) {
  const res = await request.put<ApiResult<unknown>>(
    '/income/orders/refund',
    params
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除订单
 */
export async function removeOrder(id?: string | number) {
  const res = await request.delete<ApiResult<unknown>>('/income/orders/' + id);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除订单
 */
export async function removeOrders(data: (string | number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>('/income/orders/batch', {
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
export async function updateOrderStatus(
  OrderId?: string | number,
  status?: number
) {
  const res = await request.put<ApiResult<unknown>>('/income/orders/status', {
    OrderId,
    status
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询订单列表
 */
export async function getAnalysisData() {
  const res = await request.get<ApiResult<AnalysisData>>(
    '/dashboard/analysis/getAnalysisData'
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询订单列表
 */
export async function getSaleroomList() {
  const res = await request.get<ApiResult<SaleroomData>>(
    '/dashboard/analysis/getSaleroomList'
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 清理未支付订单
 */
export async function clearOrdersRecords() {
  const res = await request.delete<ApiResult<unknown>>(
    '/income/orders/clearUnpaid'
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 清理未支付订单
 */
export async function clearSenveDaysOrdersRecords() {
  const res = await request.delete<ApiResult<unknown>>(
    '/income/orders/clearSenveDaysOrder'
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
