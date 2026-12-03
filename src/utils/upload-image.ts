import { EleMessage } from 'ele-admin-plus';
import { uploadImageFile } from '@/api/system/file';

/** 编辑器图片信息 */
export interface EditorImage {
  url: string;
  alt: string;
  title: string;
}

/**
 * 上传 markdown 编辑器的图片
 * 支持一次选择多个文件, 逐个上传并保持选择的顺序
 * @param files 选择的文件
 */
export async function uploadEditorImages(
  files: File[]
): Promise<EditorImage[]> {
  if (!files.length) {
    return [];
  }
  const loading = EleMessage.loading({
    message: '图片上传中..',
    plain: true
  });
  const results = await Promise.allSettled(
    files.map(async (file) => {
      const res = await uploadImageFile(file, void 0, file.name);
      return { url: res.url ?? '', alt: file.name, title: '' };
    })
  );
  loading.close();
  const failed = results.find((item) => item.status === 'rejected');
  if (failed && failed.status === 'rejected') {
    const reason = failed.reason;
    EleMessage.error({
      message: reason instanceof Error ? reason.message : '图片上传失败',
      plain: true
    });
  }
  return results
    .filter(
      (item): item is PromiseFulfilledResult<EditorImage> =>
        item.status === 'fulfilled'
    )
    .map((item) => item.value);
}
