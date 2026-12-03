import { PageParam } from "@/api";

export interface Member {
  // 自增id
  id?: number;
  // 邀请链接
  sid?: string;
  // 昵称
  nickName?: string;
  // 头像
  avatar?: string;
  // 性别
  sex?: number;
  // 邮箱
  email?: string;
  // 邮箱是否验证,0否,1是
  emailVerified?: number;
  // 状态,0正常,1冻结
  state?: number;
  // 余额
  balance?: number;
  // 累计消费
  consumeAmount?: number;
  // 返利金额
  rebateAmount?: number;
  // 返利比例
  rebatePercentage?: number;
  // 冻结余额
  freezeBalance?: number;
  // 订单数量
  totalOrdersCount?: number;
  // 返利订单数量
  totalRebateOrdersCount?: number;
  // 邀请人数
  totalInviteCount?: number;
  // 是否删除,0否,1是
  deleted?: number;
  // 个人简介
  introduction?: string;
  // 备注
  tags?: string;
  // 是否为会员, 如 0 表示否，1 表示是
  isAgent?: number;
  // 会员套餐ID, 关联会员套餐表, 如果不是会员则为 null
  agentPackageId?: number;
  // 会员到期时间
  agentExpireDate?: string;
  // 套餐名称
  agentName?: string;
  // 注册时间
  createTime?: string;
  // 修改时间
  updateTime?: string;
}

export interface MemberInvite {
  // 自增ID
  id?: number;

  // 下级用户
  email?: string;

  // 订单数量
  totalOrders?: number;

  // 返利金额
  totalRebateAmount?: number;

  // 邀请时间
  createTime?: string;
}

export interface MemberRanking {  // 自增id
  id?: number;
  // 客户邮箱
  email?: string;

  // 下单订单
  totalOrders?: number;

  // 下单人数
  totalSpent?: number;
}

export interface MemberRankingParam extends PageParam {
  // 下单订单
  totalOrders?: number;

  // 下单人数
  totalSpent?: number;

  createTimeStart?: string;

  createTimeEnd?: string;
}

export interface RechargeField {
  id?: number;
  // 剩余余额
  balance?: number;
  // 操作类型
  rechargeType?: number;
  // 操作金额
  money?: number;
}

export interface RebateField {
  id?: number;
  // 返现比例
  rebatePercentage?: number;
}

/**
 * 用户搜索条件
 */
export interface MemberParam extends PageParam {
  // 自增id
  id?: number;
  email?: string;
  status?: number;
}
