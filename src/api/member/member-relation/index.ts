import request from "@/utils/request";
import type { ApiResult, PageResult } from "@/api";
import type { MemberRelation, MemberRelationParam } from "./model";

/**
 * 分页查询用户
 */
export async function pageMemberRelations(params: MemberRelationParam) {
  const res = await request.get<ApiResult<PageResult<MemberRelation>>>(
    '/member/member-relation/page',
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
export async function listMemberRelations(params?: MemberRelationParam) {
  const res = await request.get<ApiResult<MemberRelation[]>>(
    '/member/member-relation',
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
export async function getMemberRelation(id: number) {
  const res = await request.get<ApiResult<MemberRelation>>(
    '/member/member-relation/' + id
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加用户
 */
export async function addMemberRelation(data: MemberRelation) {
  const res = await request.post<ApiResult<unknown>>(
    '/member/member-relation',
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
export async function updateMemberRelation(data: MemberRelation) {
  const res = await request.put<ApiResult<unknown>>(
    '/member/member-relation',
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
export async function removeMemberRelation(id?: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/member/member-relation/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除用户
 */
export async function removeMemberRelations(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>(
    '/member/member-relation/batch',
    {
      data
    }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
