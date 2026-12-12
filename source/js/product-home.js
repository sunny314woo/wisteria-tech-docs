(() => {
  'use strict';

  const translations = {
    "跳到主要内容": "Skip to main content",
    "功能演示": "Demos",
    "产品更新": "Updates",
    "常见问题": "FAQ",
    "目录不完整": "Incomplete outline",
    "离线 HTML": "Offline HTML",
    "免费版与 PRO": "Free & PRO",
    "全部使用指南": "All guides",
    "OutlineSave 总览指南": "OutlineSave User Guide",
    "从安装到目录跳转，": "Install, navigate,",
    "再到书签与导出。": "bookmark and export.",
    "目录与关键词检索": "Outline & keyword search",
    "理清对话结构，": "See the conversation structure",
    "找回以前的回答。": "and return to earlier answers.",
    "高亮、备注与书签": "Highlights, notes & bookmarks",
    "留下重点与想法，": "Keep key points and ideas",
    "方便下一次回看。": "for your next review.",
    "导出与离线保存": "Export & offline copies",
    "了解导出格式，": "Choose an export format",
    "保存有价值的对话。": "and keep valuable conversations.",
    "购买授权与支持": "Licensing & support",
    "试用、激活说明，": "Trials, activation",
    "以及常见问题排查。": "and troubleshooting.",
    "功能视频": "Feature video",
    "全部 FAQ": "All FAQs",
    "为什么长对话的目录不完整？": "Why is my long-chat outline incomplete?",
    "HTML、PDF 和 Markdown 应该怎么选？": "Should I choose HTML, PDF or Markdown?",
    "试用结束后，还可以继续使用吗？": "Can I keep using it after the trial?",
    "购买后如何激活，或找回授权？": "How can I activate or recover a license?",
    "遇到问题，怎样提交反馈？": "How can I report a problem?",
    "完整更新记录": "All release notes",
    "全部文章": "All articles",
    "联系支持": "Contact support",
    "支持": "Support",
    "全部": "All",
    "页脚导航": "Footer navigation",
    "关闭演示": "Close demo",
    "目录排查指南": "outline troubleshooting guide",
    "导出与保存指南": "export and saving guide",
    "免费版与 PRO 问答": "Free & PRO FAQ",
    "官方支持页面": "support page",
    "长对话的历史内容可能还在分段加载。先确认插件已启用并等待目录获取完成；仍然缺失时，可按": "Older messages may still be loading in stages. Check that the extension is active and wait for the outline to complete. If items are still missing, follow the ",
    "继续检查。": " for further checks.",
    "交互式离线回看可选 HTML；固定版式阅读和打印可选 PDF；继续编辑或进入笔记工作流可选 Markdown。查看": "Choose HTML for interactive offline reading, PDF for fixed-layout reading and printing, or Markdown for editing. See the ",
    "了解使用方式。": " to learn more.",
    "可以继续使用免费版。不同功能的可用范围与额度，请以当前插件内的说明为准；已有许可证按购买时承诺的权益执行。详细说明见": "Yes, you can continue on the Free plan. See the extension for current allowances. Existing licenses retain their purchased rights. Read the ",
    "。": ".",
    "请检查购买时使用的邮箱，按照授权邮件完成激活。找不到邮件或激活异常时，可以通过": "Check the email address used at purchase and follow the activation email. If it is missing or activation fails, contact us through the ",
    "联系我们。请不要公开分享激活码。": ". Keep activation codes private.",
    "可以从插件弹窗进入 BUG 反馈，或访问": "Open BUG feedback from the extension popup, or visit the ",
    "。说明使用的网站、插件版本与复现步骤；如需附截图，请先检查其中的私人内容。": ". Include the website, extension version and steps to reproduce. Check screenshots for private content before sending.",
    "OutlineSave 使用指南": "OutlineSave User Guide",
    "Chrome 和 Edge 插件，为 ChatGPT 长对话加上两级目录。从这里开始：安装、打开目录、跳回旧回答、书签与导出。": "OutlineSave is a Chrome and Edge extension that adds a two-level outline to long ChatGPT conversations. Start here to install it, open the outline, jump back to earlier answers, bookmark and export.",
    "阅读中文指南": "Read the Chinese guide",
    "安装到 Chrome": "Add to Chrome",
    "安装到 Edge": "Add to Edge",
    "按任务找教程": "Find a guide by task",
    "常见问题与产品更新": "FAQ and product updates",
    "产品故事": "Product story",
    "我为什么做 OutlineSave": "Why I built OutlineSave",
    "我是 Anna。一次搜出一百多个结果的 Ctrl+F、一段查不到的游戏充值记录，还有一批搬不走的笔记，让我想把 AI 聊天留在自己手里。": "I’m Anna. A search with over 100 matches, missing game purchase records and notes I couldn’t move led me to keep my own copy of my AI chats.",
    "离线 HTML 交互演示": "Offline HTML interactive demo",
    "OutlineSave 实际导出样例": "A real OutlineSave export",
    "阅读导出教程": "Read the export guide"
  };

  const englishPaths = {
    '/Outline/outline/getting-started/': '/Product-Docs/en/how-to-organize-long-chatgpt-conversations-with-outlinesave/',
    '/Outline/outline/long-conversation-outline/': '/Product-Docs/en/how-to-add-an-outline-sidebar-to-chatgpt-for-faster-navigation/',
    '/Outline/outline/bookmarks-and-highlights/': '/Product-Docs/en/05-how-to-bookmark-important-chatgpt-answers/',
    '/Outline/outline/offline-html-export/': '/Product-Docs/en/how-to-save-chatgpt-as-searchable-offline-html/',
    '/Product-Docs/zh/chatgpt-long-conversation-outline-incomplete-or-missing/': '/Product-Docs/en/faq-chatgpt-outline-incomplete-long-conversation/',
    '/faq/#free-pro': '/faq/#free-pro-en',
    '/Changelog/changelog/outline-changelog/': '/Changelog/en/outline-changelog/',
    '/产品文档/zh/why-heavy-ai-users-need-local-first-archive-workflow/': '/Product-Docs/en/why-heavy-ai-users-need-local-first-conversation-archive-workflow/'
  };

  const links = [...document.querySelectorAll('main a:not([hreflang]), .demo-instruction a')]
    .map(link => [link, link.getAttribute('href')])
    .filter(([, href]) => Object.hasOwn(englishPaths, href));
  const logLabels = [...document.querySelectorAll('.release-item [data-en]')]
    .map(element => [element, element.textContent]);
  const originalText = new Map();
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest('script, .site-header, #site-search-dialog') &&
        Object.hasOwn(translations, node.nodeValue.trim())) originalText.set(node, node.nodeValue);
  }
  const originalLabels = [...document.querySelectorAll('main[aria-label], main [aria-label], .site-footer [aria-label], #demo-dialog [aria-label]')]
    .map(element => [element, element.getAttribute('aria-label')])
    .filter(([, label]) => Object.hasOwn(translations, label));

  function applyLanguage(language) {
    const english = language === 'en';
    document.documentElement.lang = language;
    const actions = document.querySelector('.guide-actions');
    const primaryGuide = actions.querySelector(english ? '[hreflang="en"]' : '[hreflang="zh-CN"]');
    actions.prepend(primaryGuide);
    for (const [element, label] of logLabels) {
      element.textContent = english ? element.dataset.en : label;
    }
    originalText.forEach((text, node) => {
      const key = text.trim();
      node.nodeValue = english ? text.replace(key, translations[key]) : text;
    });
    for (const [element, label] of originalLabels) {
      element.setAttribute('aria-label', english ? translations[label] : label);
    }
    for (const [link, href] of links) {
      link.setAttribute('href', english ? englishPaths[href] : href);
    }
    window.WisteriaSite.setLanguage(language);
  }

  const languageButton = document.querySelector('.home-language');
  languageButton.addEventListener('click', () => {
    applyLanguage(document.documentElement.lang === 'en' ? 'zh-CN' : 'en');
  });
  let savedLanguage;
  try { savedLanguage = localStorage.getItem('wisteria-ui-language'); } catch (_) {}
  applyLanguage(savedLanguage === 'en' || savedLanguage === 'zh-CN'
    ? savedLanguage
    : (navigator.language.startsWith('zh') ? 'zh-CN' : 'en'));

  const demoLink = document.getElementById('demos');
  const demoDialog = document.getElementById('demo-dialog');
  const demoContent = document.getElementById('demo-content');

  if (typeof demoDialog.showModal === 'function') {
    const navLink = document.querySelector('[data-nav="demos"]');
    function openDemo(event) {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const frame = document.createElement('iframe');
      frame.title = document.getElementById('demo-title').textContent;
      frame.setAttribute('sandbox', 'allow-scripts');
      frame.src = demoLink.href;
      demoContent.replaceChildren(frame);
      demoDialog.showModal();
    }
    demoLink.addEventListener('click', openDemo);
    navLink.addEventListener('click', openDemo);
    demoDialog.addEventListener('close', () => demoContent.replaceChildren());
  }
})();
