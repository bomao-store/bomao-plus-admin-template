import type { PageParam } from '@/api';

export interface Carousel {
  // 自增ID
  id?: number;

  // 标题
  title?: string;

  // 副标题
  subtitle?: string;

  // 描述
  info?: string;

  // 图片
  image?: string;

  // 跳转链接
  link?: string;

  // 排序
  sortNumber?: number;

  // 状态: 1启用 0禁用
  status?: number;

  // 租户id
  tenantId?: number;

  // 创建时间
  createTime?: string;

  // 修改时间
  updateTime?: string;
}

/**
 * 轮播图搜索条件
 */
export interface CarouselParam extends PageParam {
  title?: string;
  status?: number;
}
