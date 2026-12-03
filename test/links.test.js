'use strict';
const test = require('node:test');
const assert = require('node:assert');
const lib = require('../src/extract-lib');

test('数字 id 平台不拼接脏 id 链接', () => {
  for (const bad of ['abc', 'undefined', '123456&x=1', '12 34', '../x']) {
    assert.strictEqual(lib.productUrlFrom('item.jd.com', null, bad), '', bad);
    assert.strictEqual(lib.productUrlFrom('detail.1688.com', null, bad), '', bad);
    assert.strictEqual(lib.productUrlFrom('s.taobao.com', null, bad), '', bad);
  }
});

test('干净数字 id 仍生成各平台详情页', () => {
  assert.strictEqual(lib.productUrlFrom('search.jd.com', null, '100012345678'), 'https://item.jd.com/100012345678.html');
  assert.strictEqual(lib.productUrlFrom('s.taobao.com', null, ' 654321987 '), 'https://item.taobao.com/item.htm?id=654321987');
  assert.strictEqual(lib.productUrlFrom('so.m.jd.com', null, '1000123'), 'https://item.m.jd.com/product/1000123.html');
});

test('苏宁需店铺码与商品码都是纯数字', () => {
  assert.strictEqual(lib.productUrlFrom('www.suning.com', { salesCode: '0070092728', productId: '000000012' }, '9'), 'https://product.suning.com/0070092728/000000012.html');
  assert.strictEqual(lib.productUrlFrom('www.suning.com', { salesCode: '0070092728', productId: 'x/y' }, '9'), '');
  assert.strictEqual(lib.productUrlFrom('www.suning.com', { salesCode: 'a b', productId: '1' }, '9'), '');
});

test('17 网 slug id 允许字母数字，拒绝路径字符', () => {
  assert.strictEqual(lib.productUrlFrom('www.17zwd.com', null, 'ab12'), 'https://www.17zwd.com/item/ab12');
  assert.strictEqual(lib.productUrlFrom('www.17zwd.com', null, 'a/../b'), '');
});
