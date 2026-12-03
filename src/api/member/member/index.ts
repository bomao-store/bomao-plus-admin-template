import request from "@/utils/request";
import type { ApiResult, PageResult } from "@/api";
import {Member, MemberInvite, MemberParam, RebateField} from "./model";
import {MemberRanking, MemberRankingParam, RechargeField} from "./model";

/**
 * 分页查询用户
 */
export async function pageMembers(params: MemberParam) {
  const res = await request.get<ApiResult<PageResult<Member>>>(
    '/member/member/page',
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
export async function pageInviteMembers(params: MemberParam) {
  const res = await request.get<ApiResult<PageResult<MemberInvite>>>(
    '/member/member/page-invite',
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
export async function pageRankingMembers(params: MemberRankingParam) {
  const res = await request.get<ApiResult<PageResult<MemberRanking>>>(
    '/dashboard/analysis/memberRankingPage',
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
export async function listMembers(params?: MemberParam) {
  const res = await request.get<ApiResult<Member[]>>('/member/member', {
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
export async function getMember(id: number) {
  const res = await request.get<ApiResult<Member>>('/member/member/' + id);
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加用户
 */
export async function addMember(data: Member) {
  const res = await request.post<ApiResult<unknown>>('/member/member', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改用户
 */
export async function updateMember(data: Member) {
  const res = await request.put<ApiResult<unknown>>('/member/member', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除用户
 */
export async function removeMember(id?: number) {
  const res = await request.delete<ApiResult<unknown>>('/member/member/' + id);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除用户
 */
export async function removeMembers(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>('/member/member/batch', {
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
export async function updateMemberStatus(id?: number, state?: number) {
  const res = await request.put<ApiResult<unknown>>('/member/member/state', {
    id,
    state
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 操作余额记录
 */
export async function updateRechargeBalance(data: RechargeField) {
  const res = await request.put<ApiResult<unknown>>(
    '/member/member/updateRechargeBalance',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 操作返现比例
 */
export async function updateRebatePercentage(data: RebateField) {
  const res = await request.put<ApiResult<unknown>>(
    '/member/member/updateRebatePercentage',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
