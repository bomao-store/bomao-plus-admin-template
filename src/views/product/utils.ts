import dayjs from 'dayjs';

/**
 * 格式化金额，保留两位小数
 * @param value 金额
 */
export function formatMoney(value?: number | string | null): string {
  if (value === undefined || value === null || value === '') {
    return '';
  }
  const num = Number(value);
  return Number.isNaN(num) ? String(value) : num.toFixed(2);
}

/**
 * 格式化日期时间
 * @param value 日期时间
 */
export function formatDateTime(value?: number | string | Date | null): string {
  if (value === undefined || value === null || value === '') {
    return '';
  }
  if (typeof value === 'number' && String(value).length === 10) {
    return dayjs(value * 1000).format('YYYY-MM-DD HH:mm:ss');
  }
  const date = dayjs(value);
  return date.isValid() ? date.format('YYYY-MM-DD HH:mm:ss') : String(value);
}
