'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { escapeHTML } = require('hexo-util');
const version = '20261226-language-search';
const labels = {
  home: ['文档首页', 'Docs home'],
  guides: ['使用指南', 'Guides'],
  demos: ['功能演示', 'Demos'],
  updates: ['产品更新', 'Updates'],
  faq: ['常见问题', 'FAQ'],
  articles: ['文章', 'Articles']
};

function mainUrl(slug, lang) {
  const en = lang === 'en';
  if (slug === 'home') return en ? 'https://wisteriasoftware.uk/' : 'https://wisteriasoftware.uk/zh-Hans/';
  if (slug === 'englishflow') return 'https://wisteriasoftware.uk/englishflow/';
  if (slug === 'blue-bunny-play') return en ? 'https://wisteriasoftware.uk/blue-bunny-play/' : 'https://wisteriasoftware.uk/blue-bunny-play/zh-Hans/';
  if (slug === 'demo') return en ? 'https://wisteriasoftware.uk/demo' : 'https://wisteriasoftware.uk/democn';
  if (slug === 'outline-pro') return en ? 'https://wisteriasoftware.uk/outline-pro#pricing' : 'https://wisteriasoftware.uk/zh-Hans/outline-pro#pricing';
  if (slug === 'support-contact') return en ? 'https://wisteriasoftware.uk/support#contact' : 'https://wisteriasoftware.uk/zh-Hans/support#contact';
  return en ? 'https://wisteriasoftware.uk/' + slug : 'https://wisteriasoftware.uk/zh-Hans/' + slug;
}

function header(hexo, active = '', lang = 'zh-CN') {
  const en = lang === 'en';
  const L = (zh, enText) => (en ? enText : zh);
  const sub = (key, href) => {
    const [zh, enText] = labels[key];
    const current = active === key ? ' aria-current="page"' : '';
    return '<a class="nav-subtab" href="' + href + '" data-nav="' + key + '"' + current + '>' + L(zh, enText) + '</a>';
  };
  return [
    '<header class="site-header" data-shell-lang="' + (en ? 'en' : 'zh-CN') + '">',
    '  <div class="wrap header-row-primary">',
    '    <a class="brand" href="' + mainUrl('home', lang) + '" data-site-link="home" aria-label="' + L('Wisteria Software 首页', 'Wisteria Software home') + '">',
    '      <img src="/images/wisteria-header-mark.svg" width="28" height="30" alt="">',
    '      <span class="brand-name">Wisteria Software</span>',
    '    </a>',
    '    <nav class="nav-product-tabs" id="site-nav" aria-label="' + L('产品导航', 'Products') + '">',
    '      <a class="nav-tab is-active" href="' + mainUrl('outlinesave', lang) + '" data-site-link="outlinesave">OutlineSave</a>',
    '      <a class="nav-tab" href="' + mainUrl('inbox', lang) + '" data-site-link="inbox" data-zh="Inbox AI 资料库" data-en="Inbox AI Library">' + L('Inbox AI 资料库', 'Inbox AI Library') + '</a>',
    '      <a class="nav-tab" href="' + mainUrl('inbox-capture', lang) + '" data-site-link="inbox-capture">Inbox Capture</a>',
    '      <a class="nav-tab" href="' + mainUrl('englishflow', lang) + '" data-site-link="englishflow">EnglishFlow</a>',
    '      <a class="nav-tab" href="' + mainUrl('blue-bunny-play', lang) + '" data-site-link="blue-bunny-play" data-zh="蓝兔影音" data-en="Blue Bunny Play">' + L('蓝兔影音', 'Blue Bunny Play') + '</a>',
    '      <a class="nav-tab" href="' + mainUrl('support', lang) + '" data-site-link="support" data-zh="支持" data-en="Support">' + L('支持', 'Support') + '</a>',
    '    </nav>',
    '    <div class="header-tools">',
    '      <button class="header-search" type="button" data-open-search aria-label="' + L('搜索文档', 'Search documentation') + '"><svg class="reading-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><span>' + L('搜索', 'Search') + '</span><kbd>⌘ K</kbd></button>',
    '      <button class="home-language" type="button" aria-label="' + L('切换语言', 'Switch language') + '">EN/中</button>',
    '      <button class="home-theme" type="button" aria-label="' + L('切换明暗模式', 'Toggle color theme') + '">' + L('外观', 'Theme') + '</button>',
    '    </div>',
    '  </div>',
    '  <div class="header-row-sub">',
    '    <nav class="wrap nav-subtabs" aria-label="' + L('文档导航', 'Documentation') + '">',
    '      ' + sub('home', '/'),
    '      ' + sub('guides', '/help/'),
    '      ' + sub('demos', '/#demos'),
    '      ' + sub('updates', '/updates/'),
    '      ' + sub('faq', '/faq/'),
    '      ' + sub('articles', '/articles/'),
    '      <a class="nav-subtab" href="' + mainUrl('outline-pro', lang) + '" data-site-link="outline-pro" data-zh="价格" data-en="Pricing">' + L('价格', 'Pricing') + '</a>',
    '    </nav>',
    '  </div>',
    '</header>'
  ].join('\n');
}

function footer(lang = 'zh-CN') {
  const en = lang === 'en';
  const L = (zh, enText) => (en ? enText : zh);
  return [
    '<footer class="wisteria-footer" aria-label="' + L('页脚导航', 'Footer') + '">',
    '  <div class="wrap wisteria-footer-inner">',
    '    <div class="wisteria-footer-brand">',
    '      <a class="wisteria-footer-wordmark" href="' + mainUrl('home', lang) + '" data-site-link="home">Wisteria Software</a>',
    '      <p class="wisteria-footer-company">© 2026 Wisteria Software Ltd. · <span data-zh="公司编号：16965144" data-en="Company No. 16965144">' + L('公司编号：16965144', 'Company No. 16965144') + '</span> · <a href="mailto:support@wisteriasoftware.uk">support@wisteriasoftware.uk</a></p>',
    '      <div class="wisteria-footer-social">',
    '        <a class="wisteria-footer-x" href="https://x.com/jerry654cat" target="_blank" rel="noopener noreferrer" aria-label="Anna · X"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg><span>Anna</span></a>',
    '      </div>',
    '    </div>',
    '    <div class="wisteria-footer-groups">',
    '      <div class="wisteria-footer-group">',
    '        <h2 data-zh="产品" data-en="Products">' + L('产品', 'Products') + '</h2>',
    '        <a href="' + mainUrl('outlinesave', lang) + '" data-site-link="outlinesave">OutlineSave</a>',
    '        <a href="' + mainUrl('inbox', lang) + '" data-site-link="inbox" data-zh="Inbox AI 资料库" data-en="Inbox AI Library">' + L('Inbox AI 资料库', 'Inbox AI Library') + '</a>',
    '        <a href="' + mainUrl('inbox-capture', lang) + '" data-site-link="inbox-capture">Inbox Capture</a>',
    '        <a href="' + mainUrl('englishflow', lang) + '" data-site-link="englishflow">EnglishFlow</a>',
    '        <a href="' + mainUrl('blue-bunny-play', lang) + '" data-site-link="blue-bunny-play" data-zh="蓝兔影音" data-en="Blue Bunny Play">' + L('蓝兔影音', 'Blue Bunny Play') + '</a>',
    '      </div>',
    '      <div class="wisteria-footer-group">',
    '        <h2 data-zh="文档与支持" data-en="Docs &amp; Support">' + L('文档与支持', 'Docs &amp; Support') + '</h2>',
    '        <a href="/help/" data-zh="使用指南" data-en="Guides">' + L('使用指南', 'Guides') + '</a>',
    '        <a href="/updates/" data-zh="产品更新" data-en="Updates">' + L('产品更新', 'Updates') + '</a>',
    '        <a href="/articles/" data-zh="全部文章" data-en="All articles">' + L('全部文章', 'All articles') + '</a>',
    '        <a href="' + mainUrl('support-contact', lang) + '" data-site-link="support-contact" data-zh="联系支持" data-en="Contact Support">' + L('联系支持', 'Contact Support') + '</a>',
    '      </div>',
    '      <div class="wisteria-footer-group">',
    '        <h2 data-zh="法律与条款" data-en="Legal &amp; Policies">' + L('法律与条款', 'Legal &amp; Policies') + '</h2>',
    '        <a href="' + mainUrl('privacy', lang) + '" data-site-link="privacy" data-zh="隐私政策" data-en="Privacy Policy">' + L('隐私政策', 'Privacy Policy') + '</a>',
    '        <a href="' + mainUrl('terms', lang) + '" data-site-link="terms" data-zh="服务条款" data-en="Terms of Service">' + L('服务条款', 'Terms of Service') + '</a>',
    '        <a href="' + mainUrl('refund', lang) + '" data-site-link="refund" data-zh="退款政策" data-en="Refund Policy">' + L('退款政策', 'Refund Policy') + '</a>',
    '        <a href="https://github.com/sunny314woo" target="_blank" rel="noopener noreferrer">GitHub</a>',
    '      </div>',
    '    </div>',
    '  </div>',
    '</footer>'
  ].join('\n');
}

function head(hexo, title, route, description = '', lang = 'zh-CN', shareImage = '', shareImageAlt = '', alternates = [], instantToc = false, jsonLd = null) {
  const canonical = String(hexo.config.url).replace(/\/$/, '') + '/' + route.replace(/^\//, '').replace(/index\.html$/, '');
  const image = shareImage && /^\/images\/[a-z0-9/_\-.]+$/i.test(shareImage) ? new URL(shareImage, hexo.config.url).href : '';
  const shareTags = image ? '<meta property="og:image" content="' + escapeHTML(image) + '"><meta property="og:image:alt" content="' + escapeHTML(shareImageAlt) + '"><meta name="twitter:card" content="summary_large_image">' : '';
  const hreflang = alternates.map(item => '<link rel="alternate" hreflang="' + escapeHTML(item.lang) + '" href="' + escapeHTML(new URL(item.href, hexo.config.url).href) + '">').join('');
  const tocStyle = instantToc ? '<style>html{scroll-behavior:auto!important}</style>' : '';
  const ldScript = jsonLd ? '<script type="application/ld+json">' + JSON.stringify(jsonLd).replace(/</g, '\\u003c') + '</script>' : '';
  return '<!doctype html><html lang="' + lang + '" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>' + escapeHTML(title) + ' | Wisteria Docs</title><meta name="description" content="' + escapeHTML(description) + '"><link rel="canonical" href="' + escapeHTML(canonical) + '"><meta property="og:type" content="article"><meta property="og:title" content="' + escapeHTML(title) + '"><meta property="og:url" content="' + escapeHTML(canonical) + '"><meta property="og:description" content="' + escapeHTML(description) + '">' + shareTags + hreflang + '<link rel="icon" href="/favicon.ico?v=20261212" sizes="any"><link rel="icon" href="/images/favicon.svg?v=20261212" type="image/svg+xml"><link rel="alternate" type="application/atom+xml" href="/atom.xml" title="Wisteria Docs"><link rel="sitemap" href="/sitemap.xml"><script>try{const theme=localStorage.getItem(\'wisteria-ui-theme\');document.documentElement.dataset.theme=theme||(matchMedia(\'(prefers-color-scheme:dark)\').matches?\'dark\':\'light\')}catch(_){}</script><link rel="stylesheet" href="/css/product-home.css?v=' + version + '"><link rel="stylesheet" href="/css/article-center.css?v=' + version + '"><link rel="stylesheet" href="/css/article-reading.css?v=' + version + '"><link rel="stylesheet" href="/css/site-shell.css?v=' + version + '">' + tocStyle + ldScript + '</head>';
}

function searchDialog(hexo) { return fs.readFileSync(path.join(hexo.source_dir, '_data/site-search.html'), 'utf8'); }

function icon(name) {
  const paths = {
    back: '<path d="m14 6-6 6 6 6M8 12h13"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    copy: '<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    zoom: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6M7 10h6M10 7v6"/>',
    up: '<path d="m6 12 6-6 6 6M12 6v15"/>'
  };
  return '<svg class="reading-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
}

const pinIcon = '<svg class="pin-icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"><path d="M8 3h8l-1 6 4 4v2H5v-2l4-4-1-6Z"/><path d="M12 15v7"/></svg>';
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');
module.exports = { header, footer, head, labels, version, pinIcon, json, searchDialog, icon, mainUrl };