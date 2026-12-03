import request from "@/utils/request";
import type { ApiResult, PageResult } from "@/api";
import type { ArticleCategory, ArticleCategoryParam } from "./model";

/**
 * 分页查询类别
 */
export async function pageArticleCategorys(params: ArticleCategoryParam) {
  const res = await request.get<ApiResult<PageResult<ArticleCategory>>>(
    '/content/article-category/page',
    { params }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询类别列表
 */
export async function listArticleCategorys(params?: ArticleCategoryParam) {
  const res = await request.get<ApiResult<ArticleCategory[]>>('/content/article-category', {
    params
  });
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 根据id查询类别
 */
export async function getArticleCategory(id?: number) {
  const res = await request.get<ApiResult<ArticleCategory>>('/content/article-category/' + id);
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加类别
 */
export async function addArticleCategory(data: ArticleCategory) {
  const res = await request.post<ApiResult<unknown>>('/content/article-category', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改类别
 */
export async function updateArticleCategory(data: ArticleCategory) {
  const res = await request.put<ApiResult<unknown>>('/content/article-category', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除类别
 */
export async function removeArticleCategory(id?: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/content/article-category/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除类别
 */
export async function removeArticleCategorys(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>(
    '/content/article-category/batch',
    {
      data
    }
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改状态
 */
export async function updateArticleCategoryStatus(id?: number, status?: number) {
  const res = await request.put<ApiResult<unknown>>('/content/article-category/status', {
    id,
    status
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
