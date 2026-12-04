// 找货大师 · 结果整理核心（无 DOM / Electron 依赖）：相似商品合并、价格区间归一。
// 浏览器里以全局 ResultsLib 使用，Node 里 require 即可，便于单测。
(function (root) {
  'use strict';
  const GROUP_COMPARE_CAP = 600; // 只对前 N 条做两两相似度比较以控制耗时；超出部分照常保留，不能丢

  function grams(t) {
    t = (t || '').toLowerCase().replace(/[\s【】\[\]()（）,，。.!！、/|+\-_:：]/g, '');
    const g = new Set();
    for (let i = 0; i < t.length - 1; i++) g.add(t.slice(i, i + 2));
    return g;
  }
  function sim(a, b) {
    let n = 0;
    for (const x of a) if (b.has(x)) n++;
    return n / (a.size + b.size - n || 1);
  }

  // 标题字二元组 Jaccard ≥ 0.5 归为一组；组内以最低标价代表，最高价只统计有标价的商品（面议不算价）。
  function groupItems(items) {
    const groups = [];
    const rest = [];
    items.forEach((it, idx) => {
      if (idx >= GROUP_COMPARE_CAP) { rest.push(it); return; }
      const g = grams(it.title);
      let hit = null;
      for (const gr of groups) if (sim(g, gr.g) >= 0.5) { hit = gr; break; }
      if (hit) hit.items.push(it); else groups.push({ g, items: [it] });
    });
    const out = groups.map(gr => {
      const priced = gr.items.filter(i => i.price != null).sort((a, b) => a.price - b.price);
      const head = priced.length ? priced[0] : gr.items[0];
      return {
        ...head,
        groupSize: gr.items.length,
        groupMax: priced.length ? priced[priced.length - 1].price : null,
        groupPlats: [...new Set(gr.items.map(i => i.platform))]
      };
    });
    // 超出比较上限的商品各自成组，保持原顺序追加
    for (const it of rest) out.push({ ...it, groupSize: 1, groupMax: it.price, groupPlats: [it.platform] });
    return out;
  }

  // 用户把最低价/最高价填反时自动对调；空或非法值视为未设置。返回 {min,max}（NaN 表示未设置）。
  function priceRange(minRaw, maxRaw) {
    let min = parseFloat(minRaw), max = parseFloat(maxRaw);
    if (!isNaN(min) && !isNaN(max) && min > max) [min, max] = [max, min];
    return { min, max };
  }

  // 收藏/对比用的商品身份：有详情链接就以链接（去掉 #锚点）为准；
  // 没有链接的商品只靠标题会让同平台同名的不同店铺/不同价商品互相覆盖，所以补上店铺和标价。
  function itemKey(it) {
    const link = String(it.link || '').replace(/#.*$/, '');
    if (link) return it.platform + '|' + link;
    return [it.platform, it.title || '', it.shop || '', it.price == null ? '' : it.price].join('|');
  }

  const api = { grams, sim, groupItems, priceRange, itemKey, GROUP_COMPARE_CAP };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ResultsLib = api;
})(typeof window !== 'undefined' ? window : globalThis);
