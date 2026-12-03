import request from '@/utils/request';
import type { ApiResult, PageResult } from '@/api';
import type {
  ResellerBalanceAccount,
  ResellerBalanceParam,
  ResellerDomain,
  ResellerDomainParam,
  ResellerLedgerEntry,
  ResellerLedgerParam,
  ResellerOverview,
  ResellerProductRow,
  ResellerProductSettingParam,
  ResellerProductSettingsSaveParam,
  ResellerProfile,
  ResellerProfileOption,
  ResellerProfileParam,
  ResellerSiteConfig,
  ResellerSiteConfigParam,
  ResellerSiteConfigRow,
  ResellerWithdrawParam,
  ResellerWithdrawRequest
} from './model';

/** 分销概览 */
export async function getResellerOverview() {
  const res = await request.get<ApiResult<ResellerOverview>>(
    '/reseller/admin/overview'
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 分销商列表 */
export async function pageResellerProfiles(params: ResellerProfileParam) {
  const res = await request.get<ApiResult<PageResult<ResellerProfile>>>(
    '/reseller/admin/profiles',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 分销商详情 */
export async function getResellerProfile(id: number) {
  const res = await request.get<ApiResult<Record<string, any>>>(
    '/reseller/admin/profiles/' + id
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 审核通过 */
export async function approveResellerProfile(
  id: number,
  data: {
    defaultMarkupPercent?: number;
    maxMarkupPercent?: number;
    subdomain?: string;
  }
) {
  const res = await request.post<ApiResult<unknown>>(
    '/reseller/admin/profiles/' + id + '/approve',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 拒绝申请 */
export async function rejectResellerProfile(id: number, reason: string) {
  const res = await request.post<ApiResult<unknown>>(
    '/reseller/admin/profiles/' + id + '/reject',
    { reason }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 停用分销商 */
export async function disableResellerProfile(id: number, reason: string) {
  const res = await request.post<ApiResult<unknown>>(
    '/reseller/admin/profiles/' + id + '/disable',
    { reason }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 恢复分销商 */
export async function restoreResellerProfile(id: number) {
  const res = await request.post<ApiResult<unknown>>(
    '/reseller/admin/profiles/' + id + '/restore'
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 修改分销商运营配置 */
export async function updateResellerProfileConfig(
  id: number,
  data: {
    defaultMarkupPercent?: number;
    maxMarkupPercent?: number;
    settlementStatus?: string;
  }
) {
  const res = await request.post<ApiResult<unknown>>(
    '/reseller/admin/profiles/' + id + '/config',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 分配系统子域名 */
export async function assignResellerSubdomain(id: number, subdomain: string) {
  const res = await request.post<ApiResult<unknown>>(
    '/reseller/admin/profiles/' + id + '/subdomain',
    { subdomain }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 分销域名列表 */
export async function pageResellerDomains(params: ResellerDomainParam) {
  const res = await request.get<ApiResult<PageResult<ResellerDomain>>>(
    '/reseller/admin/domains',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 审核通过域名 */
export async function approveResellerDomain(id: number) {
  const res = await request.post<ApiResult<unknown>>(
    '/reseller/admin/domains/' + id + '/approve'
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 停用域名 */
export async function disableResellerDomain(id: number) {
  const res = await request.post<ApiResult<unknown>>(
    '/reseller/admin/domains/' + id + '/disable'
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 设为主域名 */
export async function setPrimaryResellerDomain(id: number) {
  const res = await request.post<ApiResult<unknown>>(
    '/reseller/admin/domains/' + id + '/primary'
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 分销站点配置列表 */
export async function pageResellerSiteConfigs(params: ResellerSiteConfigParam) {
  const res = await request.get<ApiResult<PageResult<ResellerSiteConfigRow>>>(
    '/reseller/admin/site-configs',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 查询站点配置 */
export async function getResellerSiteConfig(resellerId: number) {
  const res = await request.get<ApiResult<ResellerSiteConfig>>(
    '/reseller/admin/site-configs/' + resellerId
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 保存站点配置 */
export async function updateResellerSiteConfig(
  resellerId: number,
  data: ResellerSiteConfig
) {
  const res = await request.put<ApiResult<unknown>>(
    '/reseller/admin/site-configs/' + resellerId,
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 重置站点配置 */
export async function resetResellerSiteConfig(resellerId: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/reseller/admin/site-configs/' + resellerId
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 可配置的分销商下拉 */
export async function listResellerProductProfiles(keyword?: string) {
  const res = await request.get<ApiResult<ResellerProfileOption[]>>(
    '/reseller/admin/product-settings/profiles',
    { params: { keyword } }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 分销商品配置行 */
export async function pageResellerProductSettings(
  params: ResellerProductSettingParam
) {
  const res = await request.get<ApiResult<PageResult<ResellerProductRow>>>(
    '/reseller/admin/product-settings/products',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 保存分销商品配置 */
export async function saveResellerProductSettings(
  data: ResellerProductSettingsSaveParam
) {
  const res = await request.post<ApiResult<unknown>>(
    '/reseller/admin/product-settings',
    data
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 删除单条分销配置 */
export async function removeResellerProductSetting(id: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/reseller/admin/product-settings/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 分销流水 */
export async function pageResellerLedger(params: ResellerLedgerParam) {
  const res = await request.get<ApiResult<PageResult<ResellerLedgerEntry>>>(
    '/reseller/admin/ledger',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 分销余额 */
export async function pageResellerBalances(params: ResellerBalanceParam) {
  const res = await request.get<ApiResult<PageResult<ResellerBalanceAccount>>>(
    '/reseller/admin/balances',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 分销提现列表 */
export async function pageResellerWithdraws(params: ResellerWithdrawParam) {
  const res = await request.get<ApiResult<PageResult<ResellerWithdrawRequest>>>(
    '/reseller/admin/withdraws',
    { params }
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 确认打款 */
export async function payResellerWithdraw(id: number) {
  const res = await request.post<ApiResult<unknown>>(
    '/reseller/admin/withdraws/' + id + '/pay'
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/** 拒绝提现 */
export async function rejectResellerWithdraw(id: number, reason: string) {
  const res = await request.post<ApiResult<unknown>>(
    '/reseller/admin/withdraws/' + id + '/reject',
    { reason }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
