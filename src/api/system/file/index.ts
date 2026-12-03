import type { AxiosRequestConfig } from 'axios';
import { transformParams } from '@/utils/common';
import request from '@/utils/request';
import type { ApiResult, PageResult } from '@/api';
import type { FileRecord, FileRecordParam } from './model';

export interface UploadConfig {
  /** 单个文件（含视频）最大上传大小，单位MB */
  maxUploadMB: number;
  /** 图片最大上传大小，单位MB */
  imageMaxUploadMB: number;
}

// 后端未提供配置接口时无法得知真实上限：0 表示跳过前端预校验，
// 由后端按实际配置处理，避免错误地按旧版 100MB 限制拦截大视频。
const defaultUploadConfig: UploadConfig = {
  maxUploadMB: 0,
  imageMaxUploadMB: 20
};

let uploadConfigPromise: Promise<UploadConfig> | null = null;

/**
 * 查询后台上传大小限制。结果在页面生命周期内复用。
 */
export function getUploadConfig(): Promise<UploadConfig> {
  if (!uploadConfigPromise) {
    uploadConfigPromise = request
      .get<ApiResult<UploadConfig>>('/file/upload-config')
      .then((res) => {
        if (res.data.code === 0 && res.data.data) {
          return {
            maxUploadMB:
              Number(res.data.data.maxUploadMB) ||
              defaultUploadConfig.maxUploadMB,
            imageMaxUploadMB:
              Number(res.data.data.imageMaxUploadMB) ||
              defaultUploadConfig.imageMaxUploadMB
          };
        }
        return defaultUploadConfig;
      })
      .catch(() => {
        // 接口暂不可用时不要永久缓存旧限制，下次上传时重新获取。
        uploadConfigPromise = null;
        return defaultUploadConfig;
      });
  }
  return uploadConfigPromise;
}

/**
 * 上传文件
 * @param file 文件
 * @param config 请求配置
 * @param fileName 文件名称
 * @param params 更多请求参数
 */
export async function uploadFile(
  file: File | Blob,
  config?: AxiosRequestConfig,
  fileName?: string,
  params?: Record<string, any>
) {
  const formData = new FormData();
  formData.append('file', file, fileName);
  if (isImageFile(file)) {
    formData.append('type', 'image');
  }
  transformParams(params).forEach((d) => {
    formData.append(d[0], d[1]);
  });
  const res = await request.post<ApiResult<FileRecord>>(
    '/file/upload',
    formData,
    config
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 上传图片（服务端严格校验图片内容并生成缩略图）
 */
export async function uploadImageFile(
  file: File | Blob,
  config?: AxiosRequestConfig,
  fileName?: string,
  params?: Record<string, any>
) {
  const formData = new FormData();
  formData.append('file', file, fileName);
  formData.append('type', 'image');
  transformParams(params).forEach((d) => {
    formData.append(d[0], d[1]);
  });
  const res = await request.post<ApiResult<FileRecord>>(
    '/file/upload',
    formData,
    config
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

function isImageFile(file: File | Blob) {
  return typeof file.type === 'string' && file.type.startsWith('image/');
}

/**
 * 上传base64文件
 * @param base64 base64数据
 * @param fileName 文件名称
 */
export async function uploadBase64File(base64: string, fileName?: string) {
  const formData = new FormData();
  formData.append('base64', base64);
  if (fileName) {
    formData.append('fileName', fileName);
  }
  const res = await request.post<ApiResult<FileRecord>>(
    '/file/upload/base64',
    formData
  );
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 分页查询文件上传记录
 */
export async function pageFiles(params: FileRecordParam) {
  const res = await request.get<ApiResult<PageResult<FileRecord>>>(
    '/file/page',
    { params }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询文件上传记录列表
 */
export async function listFiles(params: FileRecordParam) {
  const res = await request.get<ApiResult<FileRecord[]>>('/file/list', {
    params
  });
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除文件
 */
export async function removeFile(id?: number) {
  const res = await request.delete<ApiResult<unknown>>(`/file/remove/${id}`);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除文件
 */
export async function removeFiles(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>('/file/remove/batch', {
    data
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
