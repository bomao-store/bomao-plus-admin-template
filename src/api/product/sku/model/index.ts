import type { Product } from '@/api/product/product/model';

/** 规格组 */
export interface SpecGroup {
  groupId?: number;
  productId?: number;
  name?: string;
  sortOrder?: number;
  /** 仅前端：该规格组是否启用规格图片，同一商品最多一个 */
  imageEnabled?: boolean;
  values?: SpecValue[];
}

/** 规格值 */
export interface SpecValue {
  valueId?: number;
  groupId?: number;
  productId?: number;
  value?: string;
  image?: string;
  sortOrder?: number;
}

/** SKU 规格项 */
export interface SkuSpecItem {
  groupId: number;
  valueId: number;
  name: string;
  value: string;
}

/** 商品SKU */
export interface ProductSku {
  skuId?: number;
  productId?: number;
  skuCode?: string;
  name?: string;
  specJson?: string;
  specKey?: string;
  specs?: SkuSpecItem[];
  coverImage?: string;
  price?: number;
  costPrice?: number;
  isAgentPrice?: number;
  agentPrice?: number;
  manualStock?: number;
  sortOrder?: number;
  status?: number;
  wholesaleEnabled?: number;
  wholesaleConfig?: string;
  cardType?: number;
  minPurchaseQuantity?: number;
  maxPurchaseQuantity?: number;
  shippingType?: number;
  customInputEnabled?: number;
  customInput?: string;
  usageInstructions?: string;
  salesVolume?: number;
  unusedCount?: number;
  usedCount?: number;
  legacyCategoryId?: number;
}

export interface SkuConfig {
  product: Product;
  specGroups: SpecGroup[];
  skuList: ProductSku[];
  stockSource: number;
}

export interface SkuConfigParam {
  productId: number;
  groups: SpecGroup[];
  skus: ProductSku[];
}
