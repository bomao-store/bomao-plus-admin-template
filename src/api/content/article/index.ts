import request from "@/utils/request";
import type { ApiResult, PageResult } from "@/api";
import type { Article, ArticleParam } from "./model";

/**
 * 分页查询文章
 */
export async function pageArticles(params: ArticleParam) {
  const res = await request.get<ApiResult<PageResult<Article>>>(
    '/content/article/page',
    { params }
  );
  if (res.data.code === 0) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 查询文章列表
 */
export async function listArticles(params?: ArticleParam) {
  const res = await request.get<ApiResult<Article[]>>('/content/article', {
    params
  });
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 根据id查询文章
 */
export async function getArticle(id?: number) {
  const res = await request.get<ApiResult<Article>>('/content/article/' + id);
  if (res.data.code === 0 && res.data.data) {
    return res.data.data;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 添加文章
 */
export async function addArticle(data: Article) {
  const res = await request.post<ApiResult<unknown>>('/content/article', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 修改文章
 */
export async function updateArticle(data: Article) {
  const res = await request.put<ApiResult<unknown>>('/content/article', data);
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 删除文章
 */
export async function removeArticle(id?: number) {
  const res = await request.delete<ApiResult<unknown>>(
    '/content/article/' + id
  );
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}

/**
 * 批量删除文章
 */
export async function removeArticles(data: (number | undefined)[]) {
  const res = await request.delete<ApiResult<unknown>>(
    '/content/article/batch',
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
export async function updateArticleStatus(id?: number, status?: number) {
  const res = await request.put<ApiResult<unknown>>('/content/article/status', {
    id,
    status
  });
  if (res.data.code === 0) {
    return res.data.message;
  }
  return Promise.reject(new Error(res.data.message));
}
