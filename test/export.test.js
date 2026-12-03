'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { buildCsv, buildXls } = require('../src/export-lib');

const cols = ['标题', '价格', '链接'];

test('CSV：第三方标题以公式字符开头时被中和，正常内容与引号转义不变', () => {
  const csv = buildCsv([
    { 标题: '=HYPERLINK("http://evil","点我")', 价格: 12.5, 链接: 'https://a.example/x' },
    { 标题: '+cmd|calc', 价格: '', 链接: '' },
    { 标题: '@SUM(A1)', 价格: 9, 链接: '' },
    { 标题: '正常 "引号" 标题', 价格: 3, 链接: '' }
  ], cols);
  const lines = csv.slice(1).split('\r\n');
  assert.strictEqual(lines[0], '"标题","价格","链接"');
  assert.strictEqual(lines[1], `"'=HYPERLINK(""http://evil"",""点我"")","12.5","https://a.example/x"`);
  assert.ok(lines[2].startsWith(`"'+cmd|calc"`));
  assert.ok(lines[3].startsWith(`"'@SUM(A1)"`));
  assert.ok(lines[4].startsWith('"正常 ""引号"" 标题"'));
});

test('XLS：控制字符被剥离、特殊字符转义、公式被中和、价格保持 Number', () => {
  const xml = buildXls([{ 标题: '杯子\u0000\u0008\u001f<b>&', 价格: 19.9, 链接: '-2+3' }, { 标题: '面议品', 价格: '', 链接: '' }], cols);
  assert.ok(!/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(xml));
  assert.ok(xml.includes('杯子&lt;b&gt;&amp;'));
  assert.ok(xml.includes('<Data ss:Type="Number">19.9</Data>'));
  assert.ok(xml.includes("<Data ss:Type=\"String\">'-2+3</Data>"));
  assert.ok(xml.includes('<Data ss:Type="String"></Data>'));
});

test('保留制表符/换行不被误删，且 XLS 可被 XML 解析前置检查通过', () => {
  const xml = buildXls([{ 标题: '甲\n乙\t丙', 价格: 1, 链接: '' }], cols);
  assert.ok(xml.includes('甲\n乙\t丙'));
  assert.strictEqual((xml.match(/<Row>/g) || []).length, 2);
});
