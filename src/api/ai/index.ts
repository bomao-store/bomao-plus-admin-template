import request from '@/utils/request';
import type { ApiResult } from '@/api';

export type AiPolishScene = 'product' | 'article' | 'setting';

export interface AiPolishResult {
  content: string;
}

/** 对单个字段做独立 AI 润色 */
export async function polishText(
  scene: AiPolishScene,
  field: string,
  content: string
) {
  const res = await request.post<ApiResult<AiPolishResult>>(
    `/ai/polish/${scene}`,
    { field, content }
  );
  if (res.data.code === 0 && res.data.data?.content) {
    return res.data.data.content;
  }
  return Promise.reject(new Error(res.data.message));
}
