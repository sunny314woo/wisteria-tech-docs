'use strict';

const fs = require('node:fs');
const { escapeHTML } = require('hexo-util');
const path = require('node:path');
const { plainText, articleData } = require('../lib/site-content');
const { header, searchDialog, version } = require('../lib/site-shell');

hexo.extend.generator.register('product-information-home', function(locals) {
  const posts = locals.posts.sort('-updated').toArray();
  const search = posts.map(articleData);
  for (const item of search) {
    if (item.translationKey === 'anna-local-first-ai-chat-archive') {
      item.aliases = item.lang === 'en'
        ? ['product story', 'why i built outlinesave']
        : ['产品故事', '产品理念', '我是谁', '为什么做这个产品', '印象笔记'];
    }
    if (item.translationKey === 'outline-changelog') {
      item.aliases = item.lang === 'en' ? ['changelog', 'release notes'] : ['更新日志', '产品更新'];
    }
    if (item.translationKey !== 'outline-guide') continue;
    item.aliases = item.lang === 'en'
      ? ['guide', 'user guide', 'overview guide', 'outlinesave guide', 'outlinesave user guide']
      : ['指南', '总览指南', '使用指南', '入门指南', 'outlinesave 使用指南', 'outlinesave 总览指南'];
  }
  const utilities = [
    { path: 'faq/', title: 'OutlineSave 常见问题与支持', en: 'OutlineSave FAQ & support', type: '常见问题' },
    { path: 'updates/', title: '产品更新与版本记录', en: 'Product updates and release notes', type: '产品更新' },
    { path: 'help/', title: '全部使用指南', en: 'All product guides', type: '教程' }
  ];
  utilities.forEach(utility => {
    const page = locals.pages.toArray().find(item => item.path.replace(/^\/+/, '') === utility.path + 'index.html');
    if (!page) return;
    ['zh-CN', 'en'].forEach(lang => search.push({
      title: lang === 'en' ? utility.en : utility.title,
      summary: plainText(page.description || utility.title),
      href: '/' + utility.path, type: utility.type, group: '', lang,
      keywords: utility.title + ' ' + utility.en,
      body: plainText(page.content), date: page.date.format('YYYY-MM-DD')
    }));
  });
  const template = fs.readFileSync(path.join(this.source_dir, '_data/homepage.html'), 'utf8');
  const changelog = search.filter(item => item.translationKey === 'outline-changelog');
  const zh = changelog.find(item => item.lang === 'zh-CN');
  const en = changelog.find(item => item.lang === 'en');
  const html = template
    .replace('__LOG_TITLE_ZH__', escapeHTML(zh.title))
    .replace('__LOG_TITLE_EN__', escapeHTML(en.title))
    .replace('__LOG_SUMMARY_ZH__', escapeHTML(zh.summary))
    .replace('__LOG_SUMMARY_EN__', escapeHTML(en.summary))
    .replace('__SITE_HEADER__', header(this,'home'))
    .replace('__SITE_SEARCH__', searchDialog(this))
    .replaceAll('__ASSET_VERSION__', version);
  return [
    { path: 'index.html', data: html },
    { path: 'home-search.json', data: JSON.stringify(search) }
  ];
});

// Keep article-page search compatible with NexT while excluding JSON-LD scripts
// before tag stripping. Otherwise the metadata becomes visible result snippets.
hexo.extend.filter.register('after_generate', function() {
  const database = this.locals.get('posts').map(post => ({
    title: post.title,
    url: encodeURI('/' + post.path.replace(/^\/+/, '')),
    content: plainText(post.content),
    categories: post.categories.map(item => item.name),
    tags: post.tags.map(item => item.name)
  }));
  this.route.set('search.json', JSON.stringify(database));
});
