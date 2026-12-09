---
title: "How to copy LaTeX formulas or selected Markdown from ChatGPT"
date: 2026-12-09 16:26:00
updated: 2026-12-09 16:26:00
description: "Use the TeX button for one ChatGPT formula or MD for selected paragraphs. See the toolbar and compare the copied result with a simple example."
keywords:
  - copy LaTeX from ChatGPT
  - copy selected Markdown ChatGPT
  - ChatGPT equation source
  - copy part of a ChatGPT answer
permalink: Product-Docs/en/copy-chatgpt-latex-markdown-selection/
article_type: 教程
translation_key: copy-chatgpt-latex-markdown-selection
categories:
  - Product Guides
tags:
  - ChatGPT
  - OutlineSave
  - Markdown
lang: en
---

For one equation, select part of the equation and click **TeX**. To copy a few paragraphs with the math included, select the passage and click **MD** instead. Both are on the OutlineSave toolbar that appears when you select text on the ChatGPT website.

![The OutlineSave selection toolbar with MD and TeX buttons on the right](/images/outlinesave-workflows/selection-tools.png)

## Copy one formula with TeX

1. Keep the selection inside **one rendered equation**. Leave the surrounding prose out.
2. Click **TeX** and paste into your editor. It copies LaTeX source without the surrounding math delimiters. Add those if the destination needs them.
3. Try it with a simple integral. The result should look like LaTeX, not a string of visual glyphs:

```latex
\int_0^1 x^2\,dx=\frac{1}{3}
```

## Copy a passage with MD

Select the passage inside one answer, then click **MD**. Paste into your Markdown editor and check that text formatting and supported math are still editable. For example:

```markdown
**Check the integral**

- Antiderivative: $x^3/3$
- Evaluating between 0 and 1 gives $1/3$.
```

## What if TeX doesn't show up?

Keep the selection inside a single equation. If the page does not expose usable LaTeX, the extension can't reliably recover the source just from the rendered glyphs. For unsupported content such as a selection containing a table, try a smaller passage or use **TXT** when offered. Copying doesn't add a highlight; select the passage again if you want to annotate it.

Need a file for an entire conversation instead? Use the [ChatGPT Markdown export guide](/Product-Docs/en/how-to-export-chatgpt-to-markdown-with-outlinesave/).

## Related guide

[Highlight, underline, and add notes to an answer](/Product-Docs/en/highlight-underline-add-notes-chatgpt/) · [简体中文](/Product-Docs/zh/copy-chatgpt-latex-markdown-selection/)

[Add to Chrome](https://chromewebstore.google.com/detail/chatgpt-outline/opbngifmlnoahbhjhgmngkggedlofddj) · [Add to Edge](https://microsoftedge.microsoft.com/addons/detail/dnnblbfpllomikclkagegpjlobjjbihe)

*Written by the OutlineSave team. Screenshots show the extension in ChatGPT; labels can vary by version or language.*
