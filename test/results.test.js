'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { groupItems, priceRange, GROUP_COMPARE_CAP } = require('../src/results-lib');

const mk = (title, price, platform = 'a') => ({ title, price, platform });

test('合并时代表项是最低价，最高价忽略面议商品', () => {
  const g = groupItems([
    mk('不锈钢保温杯大容量男女通用', null, 'a'),
    mk('不锈钢保温杯大容量男女通用款', 39, 'b'),
    mk('不锈钢保温杯大容量男女通用型', 59, 'c')
  ]);
  assert.strictEqual(g.length, 1);
  assert.strictEqual(g[0].price, 39);
  assert.strictEqual(g[0].groupMax, 59);
  assert.strictEqual(g[0].groupSize, 3);
  assert.deepStrictEqual(g[0].groupPlats, ['a', 'b', 'c']);
});

test('整组都是面议时不虚构价格', () => {
  const g = groupItems([mk('工厂定制五金配件批发', null), mk('工厂定制五金配件批发价', null)]);
  assert.strictEqual(g.length, 1);
  assert.strictEqual(g[0].price, null);
  assert.strictEqual(g[0].groupMax, null);
});

test('超过比较上限的商品不会被静默丢弃', () => {
  const items = [];
  for (let i = 0; i < GROUP_COMPARE_CAP + 25; i++) items.push(mk('独特商品' + String.fromCharCode(0x4e00 + i * 7) + String.fromCharCode(0x4e00 + i * 11) + i, i + 1));
  const g = groupItems(items);
  assert.strictEqual(g.length, items.length);
  const prices = g.map(x => x.price).sort((a, b) => a - b);
  assert.strictEqual(prices[prices.length - 1], items.length);
});

test('价格区间填反时自动对调，空值视为未设置', () => {
  assert.deepStrictEqual(priceRange('100', '10'), { min: 10, max: 100 });
  assert.deepStrictEqual(priceRange('10', '100'), { min: 10, max: 100 });
  const r = priceRange('', '50');
  assert.ok(isNaN(r.min)); assert.strictEqual(r.max, 50);
});
