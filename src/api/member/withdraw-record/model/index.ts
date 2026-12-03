import { PageParam } from "@/api";

export interface WithdrawRecord {
  // 自增ID
  id?: number;

  // 提现类型
  withdrawType?: string;

  // 支付宝账号
  account?: string;

  // 支付宝姓名
  username?: string;

  // 金额
  money?: number;

  // 提现状态
  status?: number;

  // 提现说明
  summary?: string;

  // 会员ID
  memberId?: number;

  // 下单用户邮箱
  memberEmail?: string;

  // 提现手续费")
  withdrawFee?: number;

  // 实际到账金额")
  actualMoney?: number;

  // 备注")
  remark?: string;

  // 租户id
  tenantId?: number;

  // 创建时间
  createTime?: string;

  // 更新时间
  updateTime?: string;
}

/**
 * 用户搜索条件
 */
export interface WithdrawRecordParam extends PageParam {
  // 提现类型
  withdrawType?: string;
  account?: string;
  username?: string;
  status?: number;
  memberId?: string;
  // 用户邮箱
  email?: string;

}
