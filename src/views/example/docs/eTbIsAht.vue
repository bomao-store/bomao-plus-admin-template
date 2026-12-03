<!-- 默认导出 csv 格式可以阻止默认导出并自定义导出 xlsx 格式, 还可在 App.vue 中全局配置 -->
<template>
  <div style="padding: 12px">
    <ele-pro-table
      row-key="userId"
      :columns="columns"
      :datasource="datasource"
      :export-config="exportConfig"
      :tools="['reload', 'export', 'maximized']"
    />
  </div>
</template>

<script setup>
  import { ref, reactive } from 'vue';
  import { pageUsers } from '@/api/system/user';
  import ExcelJS from 'exceljs';
  import { download } from '@/utils/common';
  import { useLogin } from './common/use-login.ts';

  useLogin();

  const columns = ref([
    {
      type: 'index',
      columnKey: 'index',
      width: 48,
      align: 'center'
    },
    {
      label: '用户账号',
      prop: 'username'
    },
    {
      label: '用户名',
      prop: 'nickname'
    }
  ]);

  const datasource = ({ pages }) => {
    return pageUsers({ ...pages });
  };

  const exportConfig = reactive({
    beforeExport: (params) => {
      console.log(params); // 这里的参数格式见上面打印的 beforePrint 说明
      const {
        headerData,
        bodyData,
        footerData,
        bodyCols,
        fileName,
        closeModal
      } = params;
      const workbook = new ExcelJS.Workbook();
      const sheet = workbook.addWorksheet('Sheet1');
      const sheetRows = []; // 行数据
      const sheetMerges = []; // 设置单元格合并
      [...headerData, ...bodyData, ...footerData].forEach((item, index) => {
        const sheetCols = []; // 每一行的单元格数据
        item.forEach((d, colIndex) => {
          sheetCols.push(d.text ?? ''); // 单元格文本
          // 单元格合并
          if ((d.rowspan && d.rowspan > 1) || (d.colspan && d.colspan > 1)) {
            sheetMerges.push([
              index + 1,
              colIndex + 1,
              index + (d.rowspan || 1),
              colIndex + (d.colspan || 1)
            ]);
          }
        });
        sheetRows.push(sheetCols);
      });
      sheet.addRows(sheetRows);
      sheetMerges.forEach((merges) => {
        sheet.mergeCells(merges);
      });
      // 列宽
      bodyCols.forEach((col, colIndex) => {
        const w = col.width ?? col.minWidth;
        sheet.getColumn(colIndex + 1).width = w == null ? void 0 : w / 8;
        // exceljs 的列宽设置的是字符数量而不是 px 所以要做些换算
      });
      workbook.xlsx.writeBuffer().then((data) => {
        download(data, `${fileName}.xlsx`);
        closeModal(); // 导出完关闭导出弹窗
      });
      return false; // 阻止默认导出行为
    }
  });
</script>
