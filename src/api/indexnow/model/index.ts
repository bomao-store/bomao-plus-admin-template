/** IndexNow 全局设置 */
export interface IndexNowSettings {
  enabled: number;
  scheduleMode: string;
  dailyTime: string;
  intervalMinutes: number;
  includeMainSite: number;
  mainHosts: string[];
  lastRunAt?: string | null;
  updateTime?: string | null;
  activeDomains: number;
  running: boolean;
  latestRun?: IndexNowRun | null;
  storefrontConfigured: boolean;
  secretConfigured: boolean;
}

/** 一次批量提交运行记录 */
export interface IndexNowRun {
  id: number;
  triggerType: string;
  status: string;
  total: number;
  success: number;
  failed: number;
  startedAt?: string | null;
  finishedAt?: string | null;
  message?: string | null;
  createTime?: string | null;
}

/** 单个域名的提交明细 */
export interface IndexNowLog {
  id: number;
  runId: number;
  domain: string;
  resellerId?: number;
  memberEmail?: string;
  success: number;
  submitted: number;
  message?: string;
  createTime?: string;
}

export interface IndexNowSettingsSaveParam {
  enabled: number;
  scheduleMode: string;
  dailyTime: string;
  intervalMinutes: number;
  includeMainSite: number;
}

export interface IndexNowRunParam {
  page?: number;
  limit?: number;
}

export interface IndexNowLogParam {
  runId?: number;
  page?: number;
  limit?: number;
  domain?: string;
  success?: number;
}
