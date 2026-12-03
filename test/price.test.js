'use strict';
const test = require('node:test');
const assert = require('node:assert');
const lib = require('../src/extract-lib');

test('四位及以上无千分位价格不被截断成前三位', () => {
  assert.strictEqual(lib.parsePrice('¥1299'), 1299);
  assert.strictEqual(lib.parsePrice('¥1299.50'), 1299.5);
  assert.strictEqual(lib.parsePrice('￥12800起'), 12800);
  assert.strictEqual(lib.parsePrice('3999元'), 3999);
  assert.strictEqual(lib.parsePrice('$1200'), 8520);
  assert.strictEqual(lib.parsePrice('1299', { loose: true }), 1299);
});

test('千分位价格与区间价仍按原语义解析', () => {
  assert.strictEqual(lib.parsePrice('¥1,299.00'), 1299);
  assert.strictEqual(lib.parsePrice('¥12,345,678'), 12345678);
  assert.strictEqual(lib.parsePrice('¥12.5-18'), 12.5);
  assert.strictEqual(lib.parsePrice('券后¥9.9 原价¥29'), 9.9);
});

test('JSON 卡片里的字符串高价同样完整', () => {
  const items = lib.walkJson({ list: [{ title: '工业吸尘器大功率', price: '¥2680', itemId: '1234567890' }] }, 'item.jd.com', 5);
  assert.strictEqual(items.length, 1);
  assert.strictEqual(items[0].price, 2680);
});
