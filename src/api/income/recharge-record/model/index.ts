import { PageParam } from '@/api';

export interface RechargeRecord {
  // 充值ID
  rechargeId?: string;

  // 充值名称
  name?: string;

  // 会员ID
  memberId?: number;

  // 下单用户邮箱
  memberEmail?: string;

  // 总金额
  totalAmount?: number;

  // 支付状态
  status?: number;

  // 支付类型
  paymentType?: string;

  // 支付时间
  paymentTime?: string;

  // 流水号
  serialNumber?: string;

  // 订单备注
  remark?: string;

  // 租户id
  tenantId?: number;

  // 创建日期
  createTime?: string;

  // 更新日期
  updateTime?: string;
}

export interface BalanceRanking {
  // 自增id
  id?: number;

  // 充值记录id
  rechargeId?: number;

  // 客户邮箱
  email?: string;

  // 下单订单
  orderCount?: number;

  // 下单金额
  totalSalesAmount?: number;
}

export interface BalanceRankingParam {
  // 下单订单
  orderCount?: number;

  // 充值金额
  totalSalesAmount?: number;

  createTimeStart?: string;

  createTimeEnd?: string;
}

/**
 * 用户搜索条件
 */
export interface RechargeRecordParam extends PageParam {
  rechargeId?: string;

  name?: string;

  // 用户邮箱
  email?: string;

  // 支付状态
  status?: number;
  // 支付类型
  paymentType?: string;
  // 流水号
  serialNumber?: string;
}
