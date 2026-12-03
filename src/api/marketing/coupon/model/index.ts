import { PageParam } from "@/api";

export interface Coupon {
  // 优惠券ID
  couponId?: number;

  // 优惠券的名称
  title?: string;

  // 详细描述
  description?: string;

  // 商品ID
  products?: string;

  // 优惠券代码
  code?: string;

  // 优惠券的类型
  discountType?: number;

  // 折扣金额或折扣百分比
  discountValue?: number;

  // 最低订单金额
  minOrderAmount?: number;

  // 优惠券的发行总量
  totalQuantity?: number;

  // 优惠券的类型
  couponType?: number;

  // 可用的优惠券数量
  remainingQuantity?: number;

  // 优惠券的状态
  status?: number;

  // 租户id
  tenantId?: number;

  // 创建时间
  createTime?: string;

  // 更新时间
  updateTime?: string;
}

export interface ProductFormState {
  // 优惠券ID
  couponId?: number;

  // 优惠券的名称
  title?: string;

  // 详细描述
  description?: string;

  // 商品ID
  products?: number[];

  // 优惠券代码
  code?: string;

  // 优惠券的类型
  discountType?: number;

  // 折扣金额或折扣百分比
  discountValue?: number;

  // 生成类型
  couponType?: number;

  // 生成数量
  quantity?: number;

  // 最低订单金额
  minOrderAmount?: number;

  // 优惠券的发行总量
  totalQuantity?: number;

  // 可用的优惠券数量
  remainingQuantity?: number;

  // 优惠券的状态
  status?: number;
}

/**
 * 文章搜索条件
 */
export interface CouponParam extends PageParam {
  // 优惠券ID
  couponId?: number;

  // 优惠券的名称
  title?: string;

  // 详细描述
  description?: string;

  // 商品ID
  products?: number[];

  // 优惠券代码
  code?: string;

  // 优惠券的类型
  discountType?: number;

  // 折扣金额或折扣百分比
  discountValue?: number;

  // 生成类型
  couponType?: number;

  // 生成数量
  quantity?: number;

  // 最低订单金额
  minOrderAmount?: number;

  // 优惠券的发行总量
  totalQuantity?: number;

  // 可用的优惠券数量
  remainingQuantity?: number;

  // 优惠券的状态
  status?: number;
}
