import dayjs from 'dayjs';

type TagType = 'primary' | 'success' | 'warning' | 'danger' | 'info';

export const profileStatusMap: Record<
  string,
  { label: string; type: TagType }
> = {
  pending_review: { label: '待审核', type: 'warning' },
  active: { label: '已启用', type: 'success' },
  rejected: { label: '已拒绝', type: 'danger' },
  disabled: { label: '已停用', type: 'info' }
};

export const settlementStatusMap: Record<
  string,
  { label: string; type: TagType }
> = {
  normal: { label: '正常结算', type: 'success' },
  frozen: { label: '结算冻结', type: 'danger' }
};

export const domainStatusMap: Record<
  string,
  { label: string; type: TagType }
> = {
  pending_review: { label: '待审核', type: 'warning' },
  active: { label: '已生效', type: 'success' },
  disabled: { label: '已停用', type: 'info' }
};

export const verifyStatusMap: Record<
  string,
  { label: string; type: TagType }
> = {
  pending: { label: '待验证', type: 'warning' },
  verified: { label: '已验证', type: 'success' },
  failed: { label: '验证失败', type: 'danger' }
};

export const ledgerTypeMap: Record<string, string> = {
  order_profit: '订单利润',
  refund_deduct: '退款扣减',
  manual_adjust: '人工调整',
  withdraw_lock: '提现锁定',
  withdraw_paid: '提现已打款'
};

export const ledgerStatusMap: Record<
  string,
  { label: string; type: TagType }
> = {
  pending_confirm: { label: '待确认', type: 'warning' },
  available: { label: '可用', type: 'success' },
  locked: { label: '提现锁定', type: 'warning' },
  withdrawn: { label: '已提现', type: 'info' },
  canceled: { label: '已取消', type: 'info' }
};

export const balanceStatusMap: Record<
  string,
  { label: string; type: TagType }
> = {
  normal: { label: '正常', type: 'success' },
  negative_balance: { label: '负余额', type: 'danger' },
  frozen_review: { label: '风控冻结', type: 'warning' },
  disabled: { label: '已停用', type: 'info' }
};

export const withdrawStatusMap: Record<
  string,
  { label: string; type: TagType }
> = {
  pending: { label: '待处理', type: 'warning' },
  rejected: { label: '已拒绝', type: 'danger' },
  paid: { label: '已打款', type: 'success' }
};

export const pricingModeMap: Record<string, string> = {
  inherit: '继承平台价',
  markup_percent: '按比例加价',
  fixed_markup: '固定加价',
  fixed_price: '固定售价'
};

export const pricingModeOptions = Object.entries(pricingModeMap).map(
  ([value, label]) => ({ value, label })
);

export function formatMoney(value?: number | string | null) {
  if (value == null || value === '') {
    return '-';
  }
  const num = Number(value);
  return Number.isNaN(num) ? String(value) : num.toFixed(2);
}

export function formatDateTime(value?: string | number | Date | null) {
  if (!value) {
    return '';
  }
  const date = dayjs(
    typeof value === 'number' && String(value).length === 10
      ? value * 1000
      : value
  );
  return date.isValid() ? date.format('YYYY-MM-DD HH:mm:ss') : String(value);
}

export function formatPricing(setting?: {
  pricingMode?: string;
  markupPercent?: number;
  fixedMarkupAmount?: number;
  fixedPriceAmount?: number;
}) {
  if (!setting?.pricingMode || setting.pricingMode === 'inherit') {
    return '继承平台价';
  }
  if (setting.pricingMode === 'markup_percent') {
    return `加价 ${formatMoney(setting.markupPercent)}%`;
  }
  if (setting.pricingMode === 'fixed_markup') {
    return `加价 ${formatMoney(setting.fixedMarkupAmount)} 元`;
  }
  return `固定 ${formatMoney(setting.fixedPriceAmount)} 元`;
}

export function parseJson(value?: string | null) {
  if (!value) {
    return null;
  }
  try {
    return JSON.parse(value);
  } catch (e) {
    return null;
  }
}
