import { PageParam } from "@/api";

export interface RebateRecord {
  // 自增id
  id?: number;

  // 下级会员昵称
  lowerNickName?: string;

  // 上级用户
  superiorEmail?: string;

  // 下级用户
  lowerEmail?: string;

  // 购买的产品
  productName?: string;

  // 订单金额
  money?: number;

  // 返利佣金
  brokerage?: number;

  // 支付日期
  paymentTime?: string;

  // 订单id
  orderId?: string;

  // 订单id
  lowerMemberId?: number;

  // 会员id
  memberId?: number;

  // 状态
  status?: number;

  // 租户id
  tenantId?: number;

  // 创建时间
  createTime?: string;

  // 创建时间
  updateTime?: string;

}

/**
 * 用户搜索条件
 */
export interface RebateRecordParam extends PageParam {  // 自增ID
  id?: number;

  // 上级会员邮箱
  superiorEmail?: string;

  // x下级会员邮箱
  lowerEmail?: string;

  // 订单id
  orderId?: string;

}
