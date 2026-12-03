import type { PageParam } from '@/api';

/**
 * 角色
 */
export interface Product {
  // 商品id
  productId?: number;

  // 分类ID
  classifyId?: number;

  // 分类名称
  classifyName?: string;

  // 商品名称
  name?: string;

  // 商品价格
  price?: number;

  // 是否启用会员
  isAgentPrice?: number;

  // 会员价格
  agentPrice?: number;

  // 成本价格
  costPrice?: number;

  // 商品介绍
  description?: string;

  // 是否开启公告
  isPlacard?: number;

  // 商品公告
  placard?: string;

  // 商品详情
  details?: string;

  // 商品状态
  status?: number;


  // 商品封面图片URL
  coverImage?: string;

  // 卡密类型
  cardType?: number;

  // 最低购买数量
  minPurchaseQuantity?: number;

  // 最大购买数量
  maxPurchaseQuantity?: number;

  // 是否启用批发功能
  wholesaleEnabled?: number;

  // 批发配置（JSON格式或其他）
  wholesaleConfig?: string;

  // 发货类型
  shippingType?: number;

  // 商品库存
  inventory?: number;

  // 库存来源：0手动 1卡密池
  stockSource?: number;

  // 销量
  salesVolume?: number;

  // 是否开启自定义输入框
  customInputEnabled?: number;

  // 自定义输入框内容
  customInput?: string;

  // 是否启用多规格（兼容字段，由SKU自动推导）
  categoryEnabled?: number;

  // 规格组
  specGroups?: import('@/api/product/sku/model').SpecGroup[];

  // SKU列表
  skuList?: import('@/api/product/sku/model').ProductSku[];

  // 默认SKU
  defaultSkuId?: number;

  // SKU数量
  skuCount?: number;

  // 是否开启弹窗通知
  popupNotificationEnabled?: number;

  // 通知内容
  notificationContent?: string;

  // 商品链接（唯一）
  uniqueLink?: string;

  // 卡密使用说明
  usageInstructions?: string;

  // 商品排序
  sortOrder?: number;

  // 未使用卡密数量
  unusedCount?: number;

  // 未使用卡密数量
  usedCount?: number;

  // 租户id
  tenantId?: number;

  // 注册时间
  createTime?: string;

  // 修改时间
  updateTime?: string;
}

export interface ProductRanking {  // 自增id
  id?: number;

  // 商品id
  productId?: number;

  // 商品名称
  productName?: string;

  // 下单订单
  orderCount?: number;

  // 下单人数
  totalSalesAmount?: number;
}

export interface ProductRankingParam extends PageParam {
  // 下单订单
  orderCount?: number;

  // 下单人数
  totalSalesAmount?: number;

  createTimeStart?: string;

  createTimeEnd?: string;
}

/**
 * 角色搜索条件
 */
export interface ProductParam extends PageParam {
  // 商品id
  productId?: number;

  // 分类ID
  classifyId?: number;

  // 商品名称
  name?: string;

  // 发货类型
  shippingType?: number;

}
