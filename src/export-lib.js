// 找货大师 · 导出核心（无 DOM / Electron 依赖）：CSV / Excel XML 文本生成。
// 标题、店铺名来自第三方平台页面，属于不可信内容：
//  - 以 = + - @ 制表符/回车 开头的单元格会被 Excel 当作公式执行，需加单引号前缀；
//  - XML 1.0 不允许大部分控制字符，混入会让整份 .xls 打不开。
(function (root) {
  'use strict';

  const FORMULA_LEAD = /^[=+\-@\t\r]/;
  // eslint-disable-next-line no-control-regex
  const XML_ILLEGAL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g;

  function neutralize(v) {
    const s = v == null ? '' : String(v);
    if (typeof v === 'number') return s;
    return FORMULA_LEAD.test(s) ? "'" + s : s;
  }
  function csvCell(v) { return '"' + neutralize(v).replace(/"/g, '""') + '"'; }
  function xmlText(v) {
    return String(v == null ? '' : v).replace(XML_ILLEGAL, '').replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
  }

  function buildCsv(rows, cols) {
    return '\ufeff' + [cols.map(csvCell).join(','), ...rows.map(r => cols.map(c => csvCell(r[c])).join(','))].join('\r\n');
  }

  function buildXls(rows, cols, sheetName) {
    const cell = (c, r) => {
      const v = r[c];
      const num = c === '价格' && typeof v === 'number' && isFinite(v);
      return `<Cell><Data ss:Type="${num ? 'Number' : 'String'}">${xmlText(num ? v : neutralize(v))}</Data></Cell>`;
    };
    return `<?xml version="1.0" encoding="UTF-8"?><?mso-application progid="Excel.Sheet"?><Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet" xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"><Styles><Style ss:ID="h"><Font ss:Bold="1"/><Interior ss:Color="#FFF1EB" ss:Pattern="Solid"/></Style></Styles><Worksheet ss:Name="${xmlText(sheetName || '找货结果')}"><Table>${cols.map(() => '<Column ss:Width="120"/>').join('')}<Row>${cols.map(c => `<Cell ss:StyleID="h"><Data ss:Type="String">${xmlText(c)}</Data></Cell>`).join('')}</Row>${rows.map(r => `<Row>${cols.map(c => cell(c, r)).join('')}</Row>`).join('')}</Table></Worksheet></Workbook>`;
  }

  const api = { buildCsv, buildXls, neutralize, xmlText };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ExportLib = api;
})(typeof window !== 'undefined' ? window : globalThis);
