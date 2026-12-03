import { PageParam } from '@/api';

export interface Article {
  id?: number;

  // 类别id
  categoryId?: number;

  // 置顶
  isPinned?: number;

  // 文章标题
  title?: string;

  // 摘要
  summary?: string;

  // 文章内容
  content?: string;

  // 点赞数
  likes?: number;

  // 查看数量
  seeNumber?: number;

  // 文章图片
  cover?: string;

  // 文章状态
  status?: number;

  // 视频播放")
  isVideo?: number;

  // 视频封面")
  videoCover?: string;

  // 视频地址")
  videoUrl?: string;

  // 标签数据
  tags?: number[];

  // 回显数据（原模板引用了不存在的 content/tag 模型，这里改为通用类型）
  initValue?: unknown[];

  // 租户id
  tenantId?: number;

  // 创建时间
  createTime?: string;

  // 更新时间
  updateTime?: string;
}

/**
 * 文章搜索条件
 */
export interface ArticleParam extends PageParam {
  // 类别id
  categoryId?: number;
  title?: string;
}
