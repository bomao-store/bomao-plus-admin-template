import type { PageParam } from '@/api';

/**
 * 角色
 */
export interface CardSecret {
  // 自增ID
  cardSecretId?: number;

  classifyId?: number;

  // 商品ID
  productId?: number;

  // 对应的商品名称
  productName?: string;

  // 品类名称（兼容字段）
  categoryName?: string;

  // SKU名称
  skuName?: string;

  // 规格文本
  specText?: string;

  // SKU ID
  skuId?: number;

  // 卡密类型
  cardType?: number;

  // 类别ID（兼容字段）
  categoryId?: number;

  // SKU ID
  skuId?: number;

  // 卡密内容
  cardSecret?: string;

  // 重复性卡密的总数
  totalCount?: number;

  // 已售出数量
  soldCount?: number;

  // 分类状态
  status?: number;

  // 分类排序
  sortOrder?: number;

  // 所属订单
  orderId?: string;

  // 去除重复
  removeRepeat?: boolean;

  // 标记为删除
  isDeleted?: number;

  // 租户id
  tenantId?: number;

  // 创建时间
  createTime?: string;

  // 修改时间
  updateTime?: string;
}

/**
 * 角色搜索条件
 */
export interface CardSecretParam extends PageParam {

  // 商品ID
  productId?: number;

  // 类别ID（兼容字段）
  categoryId?: number;

  // SKU ID
  skuId?: number;

  // 卡密内容
  cardSecret?: string;

  // 查询内容
  cardSecrets?: string;

  // 分类状态
  status?: number;

  // 标记为删除
  isDeleted?: number;
}
