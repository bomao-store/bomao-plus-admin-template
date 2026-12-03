import dayjs from 'dayjs';

type TagType = 'primary' | 'success' | 'warning' | 'danger' | 'info';

export const connectionStatusMap: Record<
  string,
  { label: string; type: TagType }
> = {
  pending: { label: '待测试', type: 'warning' },
  active: { label: '已启用', type: 'success' },
  disabled: { label: '已停用', type: 'info' }
};

export const procurementStatusMap: Record<
  string,
  { label: string; type: TagType }
> = {
  pending: { label: '待提交', type: 'info' },
  submitting: { label: '提交中', type: 'warning' },
  accepted: { label: '已接单', type: 'primary' },
  fulfilled: { label: '已交付', type: 'success' },
  rejected: { label: '已拒绝', type: 'danger' },
  failed: { label: '失败', type: 'danger' },
  canceled: { label: '已取消', type: 'info' },
  refunded: { label: '已退款', type: 'info' },
  partially_refunded: { label: '部分退款', type: 'warning' },
  refund_pending: { label: '退款处理中', type: 'warning' }
};

export const reconciliationStatusMap: Record<
  string,
  { label: string; type: TagType }
> = {
  pending: { label: '待执行', type: 'info' },
  running: { label: '执行中', type: 'warning' },
  completed: { label: '已完成', type: 'success' },
  failed: { label: '失败', type: 'danger' }
};

export const reconciliationTypeMap: Record<string, string> = {
  status: '状态对账',
  amount: '金额对账',
  full: '全量对账'
};

export const credentialStatusMap: Record<
  string,
  { label: string; type: TagType }
> = {
  pending_review: { label: '待审核', type: 'warning' },
  approved: { label: '已通过', type: 'success' },
  rejected: { label: '已拒绝', type: 'danger' }
};

export const mappingStatusMap: Record<
  string,
  { label: string; type: TagType }
> = {
  active: { label: '正常', type: 'success' },
  inactive: { label: '上游下架', type: 'info' },
  deleted: { label: '上游删除', type: 'danger' }
};

export const roundingModeMap: Record<string, string> = {
  none: '不取整',
  ceil_int: '向上取整到元',
  ceil_tenth: '向上取整到角'
};

export const roundingModeOptions = Object.entries(roundingModeMap).map(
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
    return '-';
  }
  const date = dayjs(
    typeof value === 'number' && String(value).length === 10
      ? value * 1000
      : value
  );
  return date.isValid() ? date.format('YYYY-MM-DD HH:mm:ss') : String(value);
}

export function localizedText(value?: Record<string, any> | string | null) {
  if (!value) {
    return '-';
  }
  if (typeof value === 'string') {
    return value;
  }
  for (const key of ['zh-CN', 'zh', 'zh_CN', 'en-US', 'en']) {
    if (value[key]) {
      return String(value[key]);
    }
  }
  const first = Object.values(value).find(
    (item) => item != null && String(item).trim() !== ''
  );
  return first == null ? '-' : String(first);
}
