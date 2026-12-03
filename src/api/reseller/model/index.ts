import type { PageParam } from '@/api';

/** 分销商资料 */
export interface ResellerProfile {
  id?: number;
  memberId?: number;
  memberEmail?: string;
  memberNickName?: string;
  status?: string;
  applyReason?: string;
  rejectReason?: string;
  defaultMarkupPercent?: number;
  maxMarkupPercent?: number;
  settlementStatus?: string;
  reviewedBy?: number;
  reviewedAt?: string;
  domainCount?: number;
  siteConfigured?: number;
  orderCount?: number;
  indexnowEnabled?: number;
  createTime?: string;
  updateTime?: string;
}

/** 分销域名 */
export interface ResellerDomain {
  id?: number;
  resellerId?: number;
  domain?: string;
  type?: string;
  verificationToken?: string;
  verificationStatus?: string;
  status?: string;
  isPrimary?: number;
  verifiedAt?: string;
  memberEmail?: string;
  memberNickName?: string;
  profileStatus?: string;
  createTime?: string;
  updateTime?: string;
}

/** 分销站点配置 */
export interface ResellerSiteConfig {
  id?: number;
  resellerId?: number;
  siteName?: string;
  logo?: string;
  favicon?: string;
  announcementEnabled?: number;
  announcementTitle?: string;
  announcementContent?: string;
  urgentMessage?: string;
  seoKeywords?: string;
  seoDescription?: string;
  introduction?: string;
  supportConfig?: string;
  workTimeConfig?: string;
  footerLinks?: string;
  navConfig?: string;
  themeColor?: string;
  storeServiceConfig?: string;
  memberEmail?: string;
  memberNickName?: string;
  profileStatus?: string;
  createTime?: string;
  updateTime?: string;
}

/** 分销商品配置 */
export interface ResellerProductSetting {
  id?: number;
  resellerId?: number;
  productId?: number;
  categoryId?: number;
  skuId?: number;
  isListed?: number;
  pricingMode?: string;
  markupPercent?: number;
  fixedMarkupAmount?: number;
  fixedPriceAmount?: number;
  sortOrder?: number;
  productName?: string;
  categoryName?: string;
  skuName?: string;
  specText?: string;
  memberEmail?: string;
  memberNickName?: string;
  createTime?: string;
  updateTime?: string;
}

/** 分销商品分类（SKU） */
export interface ResellerCategoryOption {
  categoryId: number;
  skuId?: number;
  name?: string;
  specText?: string;
  price?: number;
  costPrice?: number;
  status?: number;
  sortOrder?: number;
}

/** 分销商品配置行 */
export interface ResellerProductRow {
  productId: number;
  name?: string;
  coverImage?: string;
  price?: number;
  costPrice?: number;
  categoryEnabled?: number;
  categoryCount?: number;
  skuCount?: number;
  categories?: ResellerCategoryOption[];
  skus?: ResellerCategoryOption[];
  productSetting?: ResellerProductSetting | null;
  categorySettings?: ResellerProductSetting[];
  skuSettings?: ResellerProductSetting[];
  configured?: number;
}

/** 分销资金流水 */
export interface ResellerLedgerEntry {
  id?: number;
  resellerId?: number;
  orderId?: string;
  type?: string;
  amount?: number;
  status?: string;
  availableAt?: string;
  withdrawRequestId?: number;
  remark?: string;
  memberEmail?: string;
  memberNickName?: string;
  domain?: string;
  createTime?: string;
}

/** 分销余额 */
export interface ResellerBalanceAccount {
  id?: number;
  resellerId?: number;
  status?: string;
  availableAmount?: number;
  lockedAmount?: number;
  negativeAmount?: number;
  riskNote?: string;
  memberEmail?: string;
  memberNickName?: string;
  createTime?: string;
}

/** 分销提现 */
export interface ResellerWithdrawRequest {
  id?: number;
  resellerId?: number;
  amount?: number;
  channel?: string;
  account?: string;
  status?: string;
  rejectReason?: string;
  processedBy?: number;
  processedAt?: string;
  memberEmail?: string;
  memberNickName?: string;
  createTime?: string;
}

/** 分销商下拉项 */
export interface ResellerProfileOption {
  resellerId: number;
  memberId: number;
  status?: string;
  memberEmail?: string;
  memberNickName?: string;
}

/** 分销站点配置行 */
export interface ResellerSiteConfigRow {
  resellerId: number;
  memberId: number;
  memberEmail?: string;
  memberNickName?: string;
  profileStatus?: string;
  settlementStatus?: string;
  configured?: number;
  siteConfig?: ResellerSiteConfig | null;
}

/** 分销概览 */
export interface ResellerOverview {
  profiles: Record<string, number>;
  domains: Record<string, number>;
  siteConfigs: number;
  orders: Record<string, number>;
  finance: Record<string, number>;
  topResellers: {
    resellerId: number;
    memberId: number;
    email?: string;
    nickName?: string;
    orders: number;
    paid: number;
    profit: number;
  }[];
  recentOrders: ResellerOrderRow[];
  pendingWithdraws: number;
}

/** 分销订单行 */
export interface ResellerOrderRow {
  id?: number;
  orderId?: string;
  resellerId?: number;
  domain?: string;
  memberId?: number;
  buyerMemberId?: number;
  productId?: number;
  categoryId?: number;
  quantity?: number;
  baseUnitAmount?: number;
  resellerUnitAmount?: number;
  baseAmount?: number;
  resellerAmount?: number;
  profitAmount?: number;
  profitEligible?: number;
  profitBlockReason?: string;
  pricingMode?: string;
  ruleSource?: string;
  refundDeducted?: number;
  productName?: string;
  categoryName?: string;
  skuName?: string;
  specText?: string;
  buyerEmail?: string;
  buyerNickName?: string;
  orderStatus?: number;
  paymentTime?: string;
  orderCreateTime?: string;
  createTime?: string;
}

export interface ResellerProfileParam extends PageParam {
  keyword?: string;
  status?: string;
  settlementStatus?: string;
  createTimeStart?: string;
  createTimeEnd?: string;
}

export interface ResellerDomainParam extends PageParam {
  keyword?: string;
  status?: string;
  type?: string;
  verificationStatus?: string;
  resellerId?: number;
}

export interface ResellerSiteConfigParam extends PageParam {
  keyword?: string;
}

export interface ResellerProductSettingParam extends PageParam {
  resellerId?: number;
  keyword?: string;
  classifyId?: number;
}

export interface ResellerLedgerParam extends PageParam {
  keyword?: string;
  type?: string;
  status?: string;
  orderId?: string;
  resellerId?: number;
  createTimeStart?: string;
  createTimeEnd?: string;
}

export interface ResellerBalanceParam extends PageParam {
  keyword?: string;
  status?: string;
}

export interface ResellerWithdrawParam extends PageParam {
  keyword?: string;
  status?: string;
  channel?: string;
}

export interface ResellerSettingInput {
  categoryId: number;
  skuId?: number;
  isListed?: number;
  pricingMode?: string;
  markupPercent?: number;
  fixedMarkupAmount?: number;
  fixedPriceAmount?: number;
}

export interface ResellerProductSettingsSaveParam {
  resellerId?: number;
  productId: number;
  product?: ResellerSettingInput;
  categories?: ResellerSettingInput[];
  skus?: ResellerSettingInput[];
}
