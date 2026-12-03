import request from '@/utils/request';
import type { ApiResult, PageResult } from '@/api';
import type { AgentOrders, AgentOrdersParam } from './model';

/**
 * 分页查询用户
 */
export async function pageAgentOrders(params: AgentOrdersParam) {
  const res = await request.get<ApiResult<PageResult<AgentOrders>>>(
    '/income/agent-orders/page',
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
export async function listAgentOrders(params?: AgentOrdersParam) {
  const res = await request.get<ApiResult<AgentOrders[]>>(
    '/income/agent-orders',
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
 * 根据id查询用户
 */
export async function getAgentOrders(id: string | number) {
  const res = await request.get<ApiResult<AgentOrders>>(
    '/income/agent-orders/' + id
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加用户
 */
export async function addAgentOrders(data: AgentOrders) {
  const res = await request.post<ApiResult<unknown>>(
    '/income/agent-orders',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改用户
 */
export async function updateAgentOrders(data: AgentOrders) {
  const res = await request.put<ApiResult<unknown>>(
    '/income/agent-orders',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除用户
 */
export async function removeAgentOrders(id?: string | number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/income/agent-orders/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除用户
 */
export async function removeAgentOrderss(
  data: (string | number | undefined)[]
) {
  const res = await request.delete<ApiResult<unknown>>(
    '/income/agent-orders/batch',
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
 * 清理未支付订单
 */
export async function clearAgentOrders() {
  const res = await request.delete<ApiResult<unknown>>(
    '/income/agent-orders/clearUnpaid'
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
