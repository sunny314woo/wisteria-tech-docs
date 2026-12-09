---
title: "怎么复制 ChatGPT 的 LaTeX 公式或一小段 Markdown？"
date: 2026-12-09 16:26:00
updated: 2026-12-09 16:26:00
description: "从 ChatGPT 网页只复制一条 LaTeX 公式，或把选中的文字、列表和公式复制为 Markdown；附 MD、TeX 按钮截图与核对示例。"
keywords:
  - ChatGPT 复制 LaTeX 公式
  - ChatGPT 复制 Markdown
  - ChatGPT 公式源码
  - ChatGPT 复制部分回答
permalink: Product-Docs/zh/copy-chatgpt-latex-markdown-selection/
article_type: 教程
translation_key: copy-chatgpt-latex-markdown-selection
categories:
  - 产品指南
tags:
  - ChatGPT
  - OutlineSave
  - Markdown
lang: zh-CN
---

只要一个公式，就在公式内选中文字，点 **TeX**。想连同旁边的解释一起复制，就选中那段内容，点 **MD**。这两个按钮在 ChatGPT 网页里选中文字后出现，不用打开完整聊天的下载菜单。

![OutlineSave 选区工具栏右侧的 MD 和 TeX 按钮](/images/outlinesave-workflows/selection-tools.png)

## 只复制一个公式：点 TeX

1. 在 ChatGPT 的回答中，把选区留在**同一个公式内**，不要顺手把解释也选进去。
2. 点工具栏的 **TeX**，再粘贴到编辑器里核对。复制的是 LaTeX 源码，不是截图。若编辑器需要 `$…$` 或 `$$…$$`，按目标编辑器的规则加上。
3. 可以拿定积分做个对照：你要看到的是类似下面的写法，而不是从网页复制出来的一串视觉字符。

```latex
\int_0^1 x^2\,dx=\frac{1}{3}
```

## 复制解释、列表和公式：点 MD

在同一条回答里选中需要的几句或几个段落，点 **MD**。可以用下面这样的内容检查粘贴结果：标题、列表和行内公式仍是 Markdown 文本，而不是一张图片。

```markdown
**核对积分**

- 原函数：$x^3/3$
- 在 0 和 1 之间取值，得到 $1/3$。
```

## 没有 TeX 按钮或拷出来不对？

先把选区缩到单个公式里。公式没有可读取的源码时，插件不能凭外观生成可靠的 LaTeX。遇到不支持的选区，例如包含表格的混合内容，可以缩小范围，或者在工具栏提供 **TXT** 时先复制纯文本。复制不会新增高亮；想继续标注同一段，重新选中即可。

如果想要的是一个完整的 `.md` 文件，走[整段 ChatGPT 对话的 Markdown 导出](/Outline/outline/markdown-export/)，别逐段复制。

## 接着做

[给 ChatGPT 回答加高亮、划线和备注](/Product-Docs/zh/highlight-underline-add-notes-chatgpt/) · [English](/Product-Docs/en/copy-chatgpt-latex-markdown-selection/)

[添加到 Chrome](https://chromewebstore.google.com/detail/chatgpt-outline/opbngifmlnoahbhjhgmngkggedlofddj) · [添加到 Edge](https://microsoftedge.microsoft.com/addons/detail/dnnblbfpllomikclkagegpjlobjjbihe)

*由 OutlineSave 开发方整理。截图为 ChatGPT 网页上的实际扩展界面；按钮文案可能随版本或语言变化。*
