import { PageParam } from "@/api";

export interface MemberRelation {
  // 自增id
  id?: number;

  // 上级用户ID
  parentId?: number;

  // 下级用户ID
  childId?: number;

  // 租户id
  tenantId?: number;

  // 创建时间
  createTime?: string;

  // 修改时间
  updateTime?: string;

}

/**
 * 用户搜索条件
 */
export interface MemberRelationParam extends PageParam {  // 自增ID
  // 自增id
  id?: number;

  // 上级用户ID
  parentId?: number;

  // 下级用户ID
  childId?: number;

}
