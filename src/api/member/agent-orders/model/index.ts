import { PageParam } from '@/api';

export interface AgentOrders {
  // 自增id
  agentOrderId?: string;

  // 交易金额
  totalAmount?: number;

  // 交易流水号
  serialNumber?: string;

  // 订单状态
  status?: number;

  // 交易类型(1、新订单, 2、续费订单)
  transactionType?: number;

  // 代理套餐ID
  agentId?: number;

  // 会员ID
  memberId?: number;

  // 下单用户邮箱
  memberEmail?: string;

  // 套餐名称
  packageName?: string;

  // 支付方式
  paymentType?: string;

  // 支付时间
  paymentTime?: string;

  // 开通时间
  startTime?: string;

  // 结束时间
  endTime?: string;

  // 订单备注
  remark?: string;

  // 租户id
  tenantId?: number;

  // 订单创建时间
  createTime?: string;

  // 修改时间
  updateTime?: string;
}

/**
 * 用户搜索条件
 */
export interface AgentOrdersParam extends PageParam {
  // 自增ID
  // 自增id
  agentOrderId?: string;

  // 交易金额
  totalAmount?: number;

  // 交易流水号
  serialNumber?: string;

  // 订单状态
  status?: number;

  // 交易类型(1、新订单, 2、续费订单)
  transactionType?: number;

  // 代理套餐ID
  agentId?: number;

  // 会员ID
  memberId?: number;

  // 用户邮箱
  email?: string;

  // 支付方式
  paymentType?: string;

  // 支付时间
  paymentTime?: string;

  // 开通时间
  startTime?: string;

  // 结束时间
  endTime?: string;

  // 订单备注
  remark?: string;
}
