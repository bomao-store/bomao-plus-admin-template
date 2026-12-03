import request from '@/utils/request';
import type { ApiResult, PageResult } from '@/api';
import type { AgentPackage, AgentPackageParam } from './model';

/**
 * 分页查询角色
 */
export async function pageAgentPackages(params: AgentPackageParam) {
  const res = await request.get<ApiResult<PageResult<AgentPackage>>>(
    '/marketing/agent-package/page',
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
export async function listAgentPackages(params?: AgentPackageParam) {
  const res = await request.get<ApiResult<AgentPackage[]>>('/marketing/agent-package', {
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
export async function addAgentPackage(data: AgentPackage) {
  const res = await request.post<ApiResult<unknown>>('/marketing/agent-package', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改角色
 */
export async function updateAgentPackage(data: AgentPackage) {
  const res = await request.put<ApiResult<unknown>>('/marketing/agent-package', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除角色
 */
export async function removeAgentPackage(id?: number) {
  const res = await request.delete<ApiResult<unknown>>('/marketing/agent-package/' + id);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除角色
 */
export async function removeAgentPackages(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>('/marketing/agent-package/batch', {
    data
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改会员套餐状态
 */
export async function updateAgentPackageStatus(classifyId?: number, status?: number) {
  const res = await request.put<ApiResult<unknown>>('/marketing/agent-package/status', {
    classifyId,
    status
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
