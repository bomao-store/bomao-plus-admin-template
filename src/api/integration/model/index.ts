import type { PageParam } from '@/api';

/** 站点连接 */
export interface SiteConnection {
  id?: number;
  name?: string;
  baseUrl?: string;
  apiKey?: string;
  apiSecret?: string;
  protocol?: string;
  callbackUrl?: string;
  status?: string;
  lastPingAt?: string;
  lastPingOk?: number;
  retryMax?: number;
  retryIntervals?: string;
  exchangeRate?: number;
  priceMarkupPercent?: number;
  priceRoundingMode?: string;
  categoryMarkups?: string;
  autoSyncPrice?: number;
  productCount?: number;
  createTime?: string;
  updateTime?: string;
}

/** 站点连接查询参数 */
export interface SiteConnectionParam extends PageParam {
  keyword?: string;
  status?: string;
}

/** SKU 映射 */
export interface SkuMapping {
  id?: number;
  productMappingId?: number;
  localCategoryId?: number;
  upstreamSkuId?: number;
  upstreamPrice?: number;
  upstreamStock?: number;
  upstreamIsActive?: number;
  stockSyncedAt?: string;
  localCategoryName?: string;
  localPrice?: number;
  createTime?: string;
}

/** 商品映射 */
export interface ProductMapping {
  id?: number;
  connectionId?: number;
  localProductId?: number;
  upstreamProductId?: number;
  upstreamCategoryId?: number;
  upstreamFulfillmentType?: string;
  upstreamStatus?: string;
  isActive?: number;
  lastSyncedAt?: string;
  localProductName?: string;
  localProductPrice?: number;
  localProductStatus?: number;
  localClassifyId?: number;
  localClassifyName?: string;
  connectionName?: string;
  skuCount?: number;
  skuMappings?: SkuMapping[];
  createTime?: string;
}

/** 商品映射查询参数 */
export interface ProductMappingParam extends PageParam {
  connectionId?: number;
  keyword?: string;
  upstreamStatus?: string;
  isActive?: number;
  productStatus?: number;
}

/** 采购单 */
export interface ProcurementOrder {
  id?: number;
  connectionId?: number;
  localOrderId?: string;
  localOrderNo?: string;
  upstreamOrderId?: number;
  upstreamOrderNo?: string;
  status?: string;
  upstreamAmount?: number;
  upstreamCurrency?: string;
  localSellAmount?: number;
  currency?: string;
  errorMessage?: string;
  retryCount?: number;
  nextRetryAt?: string;
  upstreamPayload?: string;
  upstreamPayloadLineCount?: number;
  traceId?: string;
  connectionName?: string;
  localOrderStatus?: number;
  buyerEmail?: string;
  buyerNickName?: string;
  productName?: string;
  categoryName?: string;
  localTotalAmount?: number;
  createTime?: string;
  updateTime?: string;
}

/** 采购单查询参数 */
export interface ProcurementParam extends PageParam {
  connectionId?: number;
  status?: string;
  localOrderNo?: string;
  upstreamOrderNo?: string;
  createTimeStart?: string;
  createTimeEnd?: string;
}

/** 采购单统计 */
export interface ProcurementStats {
  byStatus: Record<string, number>;
  total: number;
  upstreamTotal: number;
  localTotal: number;
}

/** 对账任务 */
export interface ReconciliationJob {
  id?: number;
  connectionId?: number;
  type?: string;
  status?: string;
  timeRangeStart?: string;
  timeRangeEnd?: string;
  totalCount?: number;
  matchedCount?: number;
  mismatchedCount?: number;
  resultJson?: string;
  startedAt?: string;
  finishedAt?: string;
  connectionName?: string;
  items?: ReconciliationItem[];
  createTime?: string;
}

/** 对账差异项 */
export interface ReconciliationItem {
  id?: number;
  jobId?: number;
  procurementOrderId?: number;
  localOrderNo?: string;
  upstreamOrderNo?: string;
  localStatus?: string;
  upstreamStatus?: string;
  localAmount?: number;
  upstreamAmount?: number;
  mismatchType?: string;
  resolved?: number;
  resolvedBy?: number;
  resolvedAt?: string;
  remark?: string;
  createTime?: string;
}

/** 对账任务查询参数 */
export interface ReconciliationParam extends PageParam {
  connectionId?: number;
  status?: string;
  type?: string;
}

/** API 凭证 */
export interface ApiCredential {
  id?: number;
  memberId?: number;
  apiKey?: string;
  status?: string;
  rejectReason?: string;
  approvedAt?: string;
  isActive?: number;
  lastUsedAt?: string;
  memberEmail?: string;
  memberNickName?: string;
  createTime?: string;
}

/** API 凭证查询参数 */
export interface ApiCredentialParam extends PageParam {
  keyword?: string;
  status?: string;
  isActive?: number;
}

/** 上游分类 */
export interface UpstreamCategory {
  id: number;
  parent_id: number;
  slug: string;
  name: Record<string, any>;
  icon: string;
  sort_order: number;
}

/** 上游 SKU */
export interface UpstreamSku {
  id: number;
  sku_code?: string;
  spec_values?: Record<string, any>;
  price_amount?: string;
  original_price?: string;
  member_price?: string;
  stock_status?: string;
  stock_quantity?: number;
  is_active?: boolean;
}

/** 上游商品 */
export interface UpstreamProduct {
  id: number;
  slug?: string;
  title?: Record<string, any>;
  description?: Record<string, any>;
  content?: Record<string, any>;
  images?: string[];
  tags?: string[];
  price_amount?: string;
  currency?: string;
  fulfillment_type?: string;
  is_active?: boolean;
  category_id?: number;
  skus?: UpstreamSku[];
  created_at?: string;
  updated_at?: string;
  mapped?: boolean;
}

/** 上游商品查询结果 */
export interface UpstreamProductResult {
  list: UpstreamProduct[];
  total: number;
  page: number;
  pageSize: number;
  includesInactive?: boolean;
}

/** 分类商品统计 */
export interface CategoryCounts {
  counts: Record<string, number>;
  total: number;
}
