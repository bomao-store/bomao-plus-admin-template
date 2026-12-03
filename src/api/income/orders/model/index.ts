import type { PageParam } from '@/api';

/**
 * 角色
 */
export interface Order {
  // 订单ID
  orderId?: string;

  // 对应的商品名称
  productName?: string;

  // 品类名称
  categoryName?: string;

  // SKU ID
  skuId?: number;

  // SKU名称
  skuName?: string;

  // 规格快照
  specSnapshot?: string;

  // 规格文本
  specText?: string;

  // 下单用户邮箱
  memberEmail?: string;

  // 订单状态
  status?: number;

  // 订单数量
  number?: number;

  // 商品ID
  productId?: number;

  // 发货模式
  shippingType?: number;

  // 支付类型
  paymentType?: string;

  // 买家IP
  buyerIp?: string;

  // 购买设备
  buyDevice?: string;

  // 流水号
  serialNumber?: string;

  // 总金额
  totalAmount?: number;

  // 是否使用优惠券
  isCoupon?: number;

  // 优惠券代码
  couponCode?: string;

  // 优惠券ID
  couponId?: number;

  // 卡密信息
  cardSecretInfo?: string;

  // 附加信息
  attachInfo?: string;

  // 使用说明
  instructions?: string;

  // 收货人姓名
  receiverName?: string;

  // 收货人手机号
  receiverPhone?: string;

  // 收货地址
  receiverAddress?: string;

  // 物流公司
  shippingCompany?: string;

  // 物流单号
  trackingNumber?: string;

  // 发货时间
  shippedTime?: string;

  // 订单备注
  remark?: string;

  // 会员ID
  memberId?: number;

  // 租户ID
  tenantId?: number;

  // 支付时间
  paymentTime?: string;

  // 创建时间
  createTime?: string;
}

/**
 * 角色搜索条件
 */
/**
 * 统计面板-总览数据
 */
export interface AnalysisStatistics {
  // 总销售额
  total_sales_amount?: number | string;

  // 今日销售额
  today_sales_amount?: number | string;

  // 总支付笔数
  total_payment_count?: number | string;

  // 今日支付笔数
  today_payment_count?: number | string;

  // 总充值余额
  total_recharge_balance?: number | string;

  // 今日充值金额
  today_recharge_amount?: number | string;

  // 总会员开通金额
  total_open_member_amount?: number | string;

  // 总会员开通数量
  total_open_member_count?: number | string;

  // 今日会员开通金额
  today_open_member_amount?: number | string;

  // 今日会员开通数量
  today_open_member_count?: number | string;
}

/**
 * 统计面板-总览返回结果
 */
export interface AnalysisData {
  statistics?: AnalysisStatistics;
}

/**
 * 统计面板-每日数据
 */
export interface SaleroomDataItem {
  day?: string;
  value?: number | string;
}

/**
 * 统计面板-销售趋势返回结果
 */
export interface SaleroomData {
  salesData?: SaleroomDataItem[];
  orderCounts?: SaleroomDataItem[];
  rechargeData?: SaleroomDataItem[];
}

export interface OrderParam extends PageParam {
  // 订单ID
  orderId?: string;

  // 用户邮箱
  email?: string;

  // 订单状态
  status?: number;

  // 订单数量
  number?: number;

  // 退款类型
  refundType?: number;

  // 退款金额
  refundAmount?: number;

  // 商品ID
  productId?: number;

  // 产品名称
  productName?: string;

  // 发货模式
  shippingType?: number;

  // 支付类型
  paymentType?: string;

  // 会员ID
  memberId?: number;

  // 流水号
  serialNumber?: string;

  // 卡密信息
  cardSecretInfo?: string;
}
