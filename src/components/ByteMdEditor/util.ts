import type { BytemdPlugin, BytemdAction, BytemdLocale } from 'bytemd';
import zh_Hans from 'bytemd/locales/zh_Hans.json';
import zh_Hant from 'bytemd/locales/zh_Hant.json';
import en from 'bytemd/locales/en.json';
import zh_HansGfm from '@bytemd/plugin-gfm/locales/zh_Hans.json';
import zh_HantGfm from '@bytemd/plugin-gfm/locales/zh_Hant.json';
import enGfm from '@bytemd/plugin-gfm/locales/en.json';
import type { BytemdPluginGfmOptions } from '@bytemd/plugin-gfm';
import type { BytemdPluginMathSsrOptions } from '@bytemd/plugin-math-ssr';
import { EleMessage } from 'ele-admin-plus';
import type { ComponentLangs } from '@/utils/use-component-lang';
import { getUploadConfig, uploadFile } from '@/api/system/file';
import {
  defaultLangs,
  rehypeEleMdProcess,
  renderAllMermaid,
  handleAction
} from '../ByteMdViewer/util';
import type {
  EleMdProcessLocale,
  EleMdProcessOption
} from '../ByteMdViewer/util';
export { handleAction };

/**
 * 文案国际化
 */
export interface EleMdProcessEditorLocale extends EleMdProcessLocale {
  mermaid: string;
  flowchart: string;
  sequence: string;
  class: string;
  state: string;
  er: string;
  uj: string;
  gantt: string;
  pie: string;
  mindmap: string;
  timeline: string;
  uploadVideo: string;
  //
  bytemd?: BytemdLocale;
  bytemdGfm?: BytemdPluginGfmOptions['locale'];
  bytemdMath?: BytemdPluginMathSsrOptions['locale'];
}

/**
 * 参数配置
 */
export interface EleMdProcessEditorOption extends Omit<
  EleMdProcessOption,
  'locale'
> {
  /** 文案 */
  locale?: EleMdProcessEditorLocale;
}

/**
 * 国际化文案
 */
export const defaultEditorLangs: ComponentLangs<EleMdProcessEditorLocale> = {
  zh_CN: {
    ...defaultLangs.zh_CN,
    class: '类图',
    er: '关系图',
    flowchart: '流程图',
    gantt: '甘特图',
    mermaid: 'Mermaid图表',
    mindmap: '思维导图',
    pie: '饼状图',
    sequence: '时序图',
    state: '状态图',
    timeline: '时间轴',
    uj: '旅程图',
    uploadVideo: '上传视频',
    //
    bytemd: zh_Hans,
    bytemdGfm: zh_HansGfm,
    bytemdMath: {
      block: '块级公式',
      blockText: '公式',
      inline: '行内公式',
      inlineText: '公式'
    }
  },
  zh_TW: {
    ...defaultLangs.zh_TW,
    class: '類別圖',
    er: '實體關係圖',
    flowchart: '流程圖',
    gantt: '甘特圖',
    mermaid: 'Mermaid 圖表',
    mindmap: '心智圖',
    pie: '圓餅圖',
    sequence: '序列圖',
    state: '狀態圖',
    timeline: '時間軸',
    uj: '旅程圖',
    uploadVideo: '上傳影片',
    //
    bytemd: zh_Hant,
    bytemdGfm: zh_HantGfm,
    bytemdMath: {
      block: '塊級公式',
      blockText: '公式',
      inline: '內聯公式',
      inlineText: '公式'
    }
  },
  en: {
    ...defaultLangs.en,
    class: 'Class diagram',
    er: 'Entity relationship diagram',
    flowchart: 'Flow chart',
    gantt: 'Gantt chart',
    mermaid: 'Mermaid diagrams',
    mindmap: 'Mindmaps',
    pie: 'Pie chart',
    sequence: 'Sequence diagram',
    state: 'State diagram',
    timeline: 'Timeline',
    uj: 'User journey diagram',
    uploadVideo: 'Upload video',
    //
    bytemd: en,
    bytemdGfm: enGfm,
    bytemdMath: {
      block: 'Block formula',
      blockText: 'formula',
      inline: 'Inline formula',
      inlineText: 'formula'
    }
  }
};

/**
 * 支持代码工具栏, 图表插件, 超链接新窗口打开
 */
export function eleMdProcessEditor(
  option?: EleMdProcessEditorOption
): BytemdPlugin {
  const locale: EleMdProcessEditorLocale = {
    ...defaultEditorLangs.zh_CN,
    ...(option?.locale || {})
  };
  const opt = { ...(option || {}), locale };
  return {
    rehype: (processor) => processor.use(rehypeEleMdProcess, opt),
    actions: getActions(locale),
    viewerEffect: ({ markdownBody }) => {
      renderAllMermaid(markdownBody);
    }
  };
}

/**
 * 图标
 */
const icons = {
  Video:
    '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 48 48"><rect width="32" height="24" x="4" y="12" stroke="currentColor" stroke-width="4" rx="4"/><path fill="currentColor" stroke="currentColor" stroke-linejoin="round" stroke-width="4" d="m36 20 8-5v18l-8-5z"/><circle cx="20" cy="24" r="5" fill="currentColor"/></svg>',
  ChartGraph:
    '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="none" viewBox="0 0 48 48"><path stroke="currentColor" stroke-linejoin="round" stroke-width="4" d="M17 6h14v9H17zM6 33h14v9H6zM28 33h14v9H28z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="M24 16v8M13 33v-9h22v9"/></svg>'
};

/**
 * 获取编辑器操作菜单
 * @param locale 文案
 */
function getActionItems(locale: EleMdProcessEditorLocale) {
  return [
    {
      title: locale.flowchart,
      code: `graph TD
Start --> Stop`
    },
    {
      title: locale.sequence,
      code: `sequenceDiagram
  Alice ->> John: Hello John, how are you?
  John -->> Alice: Great!
  Alice -) John: See you later!`
    },
    {
      title: locale.class,
      code: `classDiagram
  Animal <|-- Duck
  Animal <|-- Fish
  Animal <|-- Zebra
  Animal : +int age
  Animal : +String gender
  Animal: +isMammal()
  Animal: +mate()

  class Duck{
    +String beakColor
    +swim()
    +quack()
  }

  class Fish{
    -int sizeInFeet
    -canEat()
  }

  class Zebra{
    +bool is_wild
    +run()
  }`
    },
    {
      title: locale.state,
      code: `stateDiagram-v2
  [*] --> Still
  Still --> [*]

  Still --> Moving
  Moving --> Still
  Moving --> Crash
  Crash --> [*]`
    },
    {
      title: locale.er,
      code: `erDiagram
  CUSTOMER ||--o{ ORDER : places
  ORDER ||--|{ LINE-ITEM : contains
  CUSTOMER }|..|{ DELIVERY-ADDRESS : uses`
    },
    {
      title: locale.uj,
      code: `journey
  title My working day
  section Go to work
    Make tea: 5: Me
    Go upstairs: 3: Me
    Do work: 1: Me, Cat
  section Go home
    Go downstairs: 5: Me
    Sit down: 5: Me`
    },
    {
      title: locale.gantt,
      code: `gantt
  title A Gantt Diagram
  dateFormat  YYYY-MM-DD
  section Section
    A task           :a1, 2014-01-01, 30d
    Another task     :after a1  , 20d
  section Another
    Task in sec      :2014-01-12  , 12d
    another task      : 24d`
    },
    {
      title: locale.pie,
      code: `pie title Pets adopted by volunteers
  "Dogs" : 386
  "Cats" : 85
  "Rats" : 15`
    },
    {
      title: locale.mindmap,
      code: `mindmap
  Root
    A
      B
      C
    `
    },
    {
      title: locale.timeline,
      code: `timeline
  title History of Social Media Platform
  2002 : LinkedIn
  2004 : Facebook
       : Google
  2005 : Youtube
  2006 : Twitter
      `
    }
  ];
}

/**
 * 获取编辑器操作按钮
 * @param locale 文案
 */
function pickVideoFile(onSelected: (file: File) => void) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'video/*';
  input.style.display = 'none';
  input.onchange = () => {
    const file = input.files?.[0];
    input.remove();
    if (file) {
      onSelected(file);
    }
  };
  document.body.appendChild(input);
  input.click();
}

function getActions(locale: EleMdProcessEditorLocale): BytemdAction[] {
  return [
    {
      title: locale.uploadVideo,
      icon: icons.Video,
      handler: {
        type: 'action',
        async click({ editor, appendBlock }) {
          pickVideoFile(async (file) => {
            if (!file.type.startsWith('video/')) {
              EleMessage.error({ message: '请选择视频文件', plain: true });
              return;
            }
            const { maxUploadMB } = await getUploadConfig();
            if (maxUploadMB > 0 && file.size > maxUploadMB * 1024 * 1024) {
              EleMessage.error({
                message: `视频大小不能超过${maxUploadMB}MB`,
                plain: true
              });
              return;
            }
            const loading = EleMessage.loading({
              message: '视频上传中..',
              plain: true
            });
            try {
              const res = await uploadFile(file, void 0, file.name);
              const url = res.url || res.path;
              if (!url) {
                throw new Error('上传接口未返回视频地址');
              }
              appendBlock(`![video](${url})`);
              editor.focus();
              EleMessage.success({ message: '视频上传成功', plain: true });
            } catch (e: any) {
              EleMessage.error({
                message: e?.message || '视频上传失败',
                plain: true
              });
            } finally {
              loading.close();
            }
          });
        }
      }
    },
    {
      title: locale.mermaid,
      icon: icons.ChartGraph,
      cheatsheet: '```mermaid',
      handler: {
        type: 'dropdown',
        actions: getActionItems(locale).map(({ title, code }) => ({
          title,
          handler: {
            type: 'action',
            click({ editor, appendBlock, codemirror }) {
              const { line } = appendBlock('```mermaid\n' + code + '\n```');
              editor.setSelection(
                codemirror.Pos(line + 1, 0),
                codemirror.Pos(line + code.split('\n').length)
              );
              editor.focus();
            }
          }
        }))
      }
    }
  ];
}
