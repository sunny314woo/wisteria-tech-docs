---
title: "OutlineSave 怎么用？ChatGPT 长对话目录、导航与导出"
date: 2026-05-18 10:00:00
updated: 2026-12-11 23:01:00
description: "ChatGPT 长对话目录不全、找不到旧回答？用 OutlineSave 在 Chrome 或 Edge 打开两级目录，搜索提问和回答标题并跳转，还能加书签、划线和导出 HTML、PDF、Markdown 或 JSON。"
keywords:
  - OutlineSave 怎么用
  - OutlineSave 教程
  - ChatGPT 目录
  - ChatGPT 书签
  - ChatGPT 高亮
  - ChatGPT 导出
  - ChatGPT Outline
permalink: Outline/outline/getting-started/
categories:
  - 产品指南
tags:
  - OutlineSave
  - ChatGPT Outline
  - 目录导航
  - 对话导出
lang: zh-CN
pin: 100
translation_key: outline-guide
author_display: Anna
author_role: OutlineSave 开发者
share_image: /images/outlinesave-guide/outline-navigation-share.jpg
share_image_alt: "ChatGPT 长对话中用 OutlineSave 两级目录定位旧回答"
---

**OutlineSave 是一款 Chrome 和 Edge 插件。** 它帮你快速找回 ChatGPT 长对话里的旧问题和回答，并把对话更完整地保存到本地。

<figure data-guide-demo style="margin:1rem auto;text-align:center;width:min(100%,700px)"><video id="guide-jump-demo" muted playsinline tabindex="0" role="button" preload="none" width="1424" height="854" poster="/images/outlinesave-guide/jump.webp" style="display:block;max-width:100%;height:auto;border-radius:8px" aria-label="OutlineSave 展开两级目录并跳到旧回答"><source src="/images/outlinesave-guide/jump.mp4" type="video/mp4"></video><a href="/images/outlinesave-guide/jump.mp4" data-guide-video-fallback hidden>打开视频</a><noscript><a href="/images/outlinesave-guide/jump.mp4">打开视频</a></noscript></figure>

<style>.guide-install{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:9px 12px;margin:1rem 0 1.4rem}.prose a.guide-store{display:inline-flex;align-items:center;gap:9px;min-height:49px;padding:9px 16px;border:1px solid #d6cbe7;border-radius:10px;background:#fff;color:#39284e;font-weight:700;text-decoration:none}.prose a.guide-store:hover{background:#f6f0ff;color:#39284e}.prose .guide-store img{display:block;flex:none;width:24px;height:24px;margin:0;box-shadow:none}.prose [data-guide-demo] video:focus-visible{outline:2px solid #7848c0;outline-offset:3px}@media(max-width:520px){.prose a.guide-store{padding:8px 10px;font-size:1rem}}</style>
<div class="guide-install"><a class="guide-store" href="https://chromewebstore.google.com/detail/chatgpt-outline/opbngifmlnoahbhjhgmngkggedlofddj"><img src="/images/outlinesave-guide/browser-chrome.svg" alt="" width="24" height="24"><span>安装到 Chrome</span></a><a class="guide-store" href="https://microsoftedge.microsoft.com/addons/detail/dnnblbfpllomikclkagegpjlobjjbihe"><img src="/images/outlinesave-guide/browser-edge.svg" alt="" width="24" height="24"><span>安装到 Edge</span></a></div>

<script defer src="/images/outlinesave-guide/guide-demo.js"></script>

**快速开始：**打开一个已有的 AI 聊天对话（例如 ChatGPT），在页面右侧找到 OutlineSave 的浮动工具栏。

**支持平台：**ChatGPT · Gemini · Claude · DeepSeek。

<span id="getting-started" aria-hidden="true"></span>
<span id="安装与开始使用" aria-hidden="true"></span>

## 1. 怎么打开目录？

在聊天页边缘找到 OutlineSave 的小圆点或浮动工具栏。

- **看到小圆点**：把鼠标移到圆点上，不用拖动。灵活模式下会展开；如果先出现快捷按钮，点其中的**目录图标**打开目录。
- **已经看到浮动工具栏**：点**目录图标**。固定模式下要点，不用等悬停。
- **小圆点和工具栏都没有**：点击浏览器地址栏旁的 OutlineSave 扩展图标。没固定图标就先点地址栏旁的拼图图标，再选 OutlineSave。确认**浮动工具栏**已打开，再回到已有对话；必要时刷新聊天页。

聊天页边缘的浮窗可展开目录、跳到上一条或下一条。如果盖住了网页自己的侧栏（例如 DeepSeek），点击浮窗最后一个按钮把它折叠成小圆点；想完全隐藏，在地址栏的 OutlineSave 菜单里关闭**浮动工具栏**。要恢复时，回到同一处重新打开。

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 24px;margin:1.1rem 0"><figure style="margin:1.05rem auto;text-align:center;width:min(100%,55px);margin:0 0 0 0;flex:none"><a href="/images/outlinesave-guide/toolbar-dots.webp" style="border:0"><img src="/images/outlinesave-guide/toolbar-dots.webp" width="104" height="692" loading="lazy" decoding="async" alt="聊天页带小圆点的 OutlineSave 浮动工具栏，包含目录、上一条、下一条、搜索、下载与折叠" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a></figure><div style="flex:0 1 310px;min-width:0"><strong>从上到下看工具栏</strong><ul style="list-style:none;margin:.5rem 0;padding-left:0"><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h11M9 12h11M9 19h11M4 5h.01M4 12h.01M4 19h.01"/></svg><strong>目录</strong>：打开两级目录。</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V4m-7 7 7-7 7 7"/></svg><strong>上一条（K）</strong>：跳到上一条提问。</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7"/></svg><strong>下一条（J）</strong>：跳到下一条提问。</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 6 5 5"/></svg><strong>搜索</strong>：找提问或回答标题。</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></svg><strong>导出</strong>：选择下载格式。</li><li style="margin:.22em 0"><strong>最后一个按钮</strong>：折叠成小圆点。</li></ul></div></div>

<span id="toolbar-modes" aria-hidden="true"></span>

## 2. 怎么切换灵活模式和固定模式？

打开目录，点顶部的**图钉**：钉住是固定模式，取消钉住是灵活模式。

- **固定模式**：鼠标移开不收起，点关闭或按 **Esc** 关闭侧栏。
- **灵活模式**：鼠标离开目录和控制区后，大约 2 秒收起。移回当前设置一侧的小圆点或浮窗控制区，就可以再次展开。

图钉只控制侧栏是否常驻，不是书签，也不会清空目录。

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 24px;margin:1.1rem 0"><figure style="margin:1.05rem auto;text-align:center;width:min(100%,390px);margin:0;flex:0 1 390px"><a href="/images/outlinesave-guide/outline-real.webp" style="border:0"><img src="/images/outlinesave-guide/outline-real.webp" width="540" height="290" loading="lazy" decoding="async" alt="目录顶部紫色图钉与关闭按钮" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a></figure><p style="flex:0 1 230px;margin:0">看目录顶部：<strong>紫色图钉</strong>表示固定，旁边的 <strong>×</strong> 关闭侧栏。</p></div>

<span id="outline-loading" aria-hidden="true"></span>

<span id="3-目录什么时候算加载完？新提问会加进去吗？" aria-hidden="true"></span>

## 3. ChatGPT 目录不全怎么办？怎么知道目录已经补齐？

**看到前几条，不代表目录已经补齐。** 等「正在加载目录」的提示消失，并确认没有「继续加载」或失败提示。不用为了检查目录而手动滚到正文最顶。

- **深色条目**：对应正文已经加载。**灰色条目**：目录已经找到这一条，但正文还没加载，跳转时可能需要等一下。
- **新问题**：会追加到目录末尾；回答里的二级标题会在正文生成后补上。如果看不到新条目，先退出书签筛选。

如果缺的是 **ChatGPT 自带的右侧目录**，参见[目录不显示或不完整的排查指南](/Product-Docs/zh/chatgpt-long-conversation-outline-incomplete-or-missing/)。

<span id="outline-jump" aria-hidden="true"></span>
<span id="目录与跳转" aria-hidden="true"></span>

<span id="4-怎么跳到旧问题或回答里的某一节？" aria-hidden="true"></span>

## 4. ChatGPT 长对话怎么导航，怎么跳回旧回答？

- **跳到问题**：点一级目录里的提问，它对应这轮问答。
- **跳到回答中的某一节**：点该条旁边的**小三角**，展开后点二级标题。顶部的**加号**可展开各条的二级标题；没有可识别标题的回答不会凭空生成分节。
- **跳到很远的旧内容**：条目提示暂未就绪时，先等目录补齐再点。点了以后看到「定位中」，表示还在找正文，等它完成再点下一条。

<span id="outline-search" aria-hidden="true"></span>

## 5. 怎么在目录里搜索关键词？

点目录顶部的**放大镜**，输入关键词，再点结果跳转。

**能搜什么？** 当前对话里的提问和回答标题，不是全文。远处的正文还没加载时，等待插件完成定位即可，不用自己切换到 ChatGPT 搜索。

<span id="annotations" aria-hidden="true"></span>
<span id="高亮与备注" aria-hidden="true"></span>

## 6. 怎么划线、高亮和写备注？

**先打开选区工具。** 点浏览器地址栏旁的 OutlineSave 图标，开启「选中文字时显示工具」，再回到聊天正文选中文字。

- **下划线或高亮**：点相应按钮，再选颜色。
- **写备注**：点紫色对话框图标，输入备注，按 **Enter** 保存。

如果选中文字后没有出现工具条，先检查开关，再选一段普通正文试一次。

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 26px;margin:1.1rem 0"><figure style="margin:0;text-align:center;flex:0 0 115px"><img src="/images/outlinesave-guide/note-button.webp" alt="选区工具栏里的紫色对话框备注按钮，仅裁出此按钮" width="70" height="59" loading="lazy" style="width:70px;height:auto;margin:auto"><figcaption style="font-size:.92em;margin-top:.35rem">① 点备注按钮</figcaption></figure><figure style="margin:0;text-align:center;flex:0 1 286px"><a href="/images/outlinesave-guide/note.webp" style="border:0"><img src="/images/outlinesave-guide/note.webp" alt="备注输入框，底部显示 Enter saves" width="286" height="170" loading="lazy" style="max-width:100%;height:auto;margin:auto"></a><figcaption style="font-size:.92em;margin-top:.35rem">② 输入后按 Enter 保存</figcaption></figure></div>

<span id="copy-formulas" aria-hidden="true"></span>

## 7. 怎么复制数学公式或 Markdown？

打开「选中文字时显示工具」后：

- **复制数学公式**：选中整条公式，点 **TeX**，复制的是 LaTeX。
- **复制 Markdown**：选中所需内容，点 **MD**。

没看到 TeX？把整条公式选进去再试一次。识别到公式时才会出现 TeX。

<figure style="margin:1.05rem auto;text-align:center;width:min(100%,470px);"><a href="/images/outlinesave-guide/copy-buttons.webp" style="border:0"><img src="/images/outlinesave-guide/copy-buttons.webp" width="136" height="55" loading="lazy" decoding="async" alt="选区小工具条右侧的 MD 与 TeX 按钮" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">MD 复制 Markdown，TeX 复制已识别的公式。</figcaption></figure>

<span id="add-bookmarks" aria-hidden="true"></span>
<span id="书签与筛选" aria-hidden="true"></span>

## 8. 怎么给提问或回答标题加书签？

- **一级书签**：点提问一行最右侧的**书签图标**，标记这一轮问答。
- **二级书签**：用小三角展开回答标题，点某个标题末尾的**星标**，标记这一节。不必先加一级书签。

第一次点击会标成紫色，表示**未分类**。再次点同一个已标记图标，可选**红、黄、绿**分类，也可移除标记。

<figure style="margin:1.05rem auto;text-align:center;width:min(100%,320px);"><a href="/images/outlinesave-guide/bookmarks.webp" style="border:0"><img src="/images/outlinesave-guide/bookmarks.webp" width="505" height="142" loading="lazy" decoding="async" alt="目录条目右侧的彩色书签与颜色选择菜单" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">问题末尾点书签，回答标题末尾点星标。</figcaption></figure>

<span id="bookmark-filter" aria-hidden="true"></span>

## 9. 怎么按书签颜色筛选？怎么恢复全部对话？

点目录顶部的**书签图标**，打开筛选面板。

- **空心书签「全部书签」**：看所有已标记的条目，不区分颜色。
- **红、黄、绿**：只看对应颜色。
- **未分类**：只看加过书签、但没分配颜色的条目。
- **再点一次当前选中的筛选项**：退出筛选，恢复显示全部对话，包括没加书签的内容。不会删除任何书签。

「全部书签」不等于「全部对话」；要看完整目录，请退出筛选。

<p style="margin:1rem 0 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg><strong>标记或筛选</strong>：在条目上点是标记，在目录顶部点是筛选。</p>

<span id="export" aria-hidden="true"></span>
<span id="导出与离线阅读" aria-hidden="true"></span>

## 10. 怎么导出？能只保存书签选中的部分吗？

点**聊天页快捷浮窗**或**目录顶部**的**下载图标**，选择格式：

| 格式 | 适合什么 |
| --- | --- |
| HTML | 离线回看。用浏览器打开，可点目录、搜索和查看标注。 |
| PDF | 固定版式，适合阅读、打印或分享。 |
| Markdown | 在笔记软件或编辑器里继续编辑，不带交互目录。 |
| JSON | 保存结构化数据，不带交互目录。 |

保存全部内容，选**完整对话**。只保存重点，先在目录里选**全部书签**或某种颜色，再到下载菜单选 **HTML 或 PDF 的书签范围**。不是打开筛选之后随便点一种导出就会只留书签。二级标题筛中的内容会按整轮问答保留上下文，不是只剪下该节。导出长聊时保持页面打开，等浏览器开始下载。

<figure style="margin:1.05rem auto;text-align:center;width:min(100%,290px);"><a href="/images/outlinesave-guide/export-menu.webp" style="border:0"><img src="/images/outlinesave-guide/export-menu.webp" width="436" height="478" loading="lazy" decoding="async" alt="目录顶部的真实下载菜单：Markdown、JSON、PDF、HTML 和 Google Drive" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">先点下载图标，再选格式或保存位置。</figcaption></figure>

[打开中文离线 HTML 样例 ↗](https://wisteriasoftware.uk/democn)

<span id="backup-restore" aria-hidden="true"></span>

## 11. 怎么备份和恢复书签、高亮？

点击地址栏旁的 OutlineSave 图标，进入**备份与恢复**。

- **本地备份**：选择备份到本机，保存备份文件。换机、换浏览器或重装扩展前，先确认文件已下载。
- **Google Drive 备份**：授权连接你自己的 Google Drive 后，可以立即备份，也可以开启自动备份。备份文件放在你自己的 Google Drive，不会存到 OutlineSave 的服务器。没有 Google Drive，也可手动下载本地备份文件；本地备份不提供自动定时。
- **恢复**：回到同一入口，选本地备份文件；或连接原来的 Google Drive，选一份云端备份手动恢复。对冲突项默认保留本地版本。

这里备份的是 **ChatGPT 标注**：书签、颜色、高亮、下划线和备注；**不含聊天正文和激活码**。要把对话存到自己的 Google Drive，请在下载菜单里另选 Google Drive（如该入口可用）。这是导出对话，不是标注自动备份。

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 24px;margin:1.1rem 0;align-items:flex-start"><figure style="margin:1.05rem auto;text-align:center;width:min(100%,285px);flex:1 1 230px;margin:0"><a href="/images/outlinesave-guide/backup-local.webp" style="border:0"><img src="/images/outlinesave-guide/backup-local.webp" width="628" height="1053" loading="lazy" decoding="async" alt="备份与恢复中的本地备份下载、导入与自动备份开关" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">本地备份与自动备份入口</figcaption></figure><figure style="margin:1.05rem auto;text-align:center;width:min(100%,285px);flex:1 1 230px;margin:0"><a href="/images/outlinesave-guide/backup-restore.webp" style="border:0"><img src="/images/outlinesave-guide/backup-restore.webp" width="642" height="1147" loading="lazy" decoding="async" alt="Google Drive 云端备份列表，每份备份旁有 Restore 按钮" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">选一份云端备份手动恢复</figcaption></figure></div>

<span id="activation" aria-hidden="true"></span>

## 12. 怎么激活 Pro？

1. 到结账时用的邮箱找 OutlineSave 发来的激活码；没看到就查垃圾邮件。
2. 点浏览器地址栏旁的 OutlineSave 图标，再点顶部的**激活**。
3. 原样粘贴激活码，提交后确认显示 **Pro**。

**换电脑、浏览器或重装：**用原来的码重新激活，不用重新购买。同一台电脑上的 Chrome 和 Edge 算两次浏览器安装；名额用满时，最久未使用的安装会自动释放。不必手动解绑。请勿在公开评论里贴激活码。

<span id="version" aria-hidden="true"></span>

## 13. 怎么看插件版本和授权状态？

**看版本和授权状态。** 点浏览器地址栏旁的 OutlineSave 图标。弹窗顶栏里，产品名下面是版本号，右边的标签显示授权状态。

<figure style="margin:.6rem auto;text-align:center;width:min(100%,475px);"><a href="/images/outlinesave-guide/popup-version-strip.webp" style="border:0"><img src="/images/outlinesave-guide/popup-version-strip.webp" alt="OutlineSave 弹窗顶栏，左侧显示 v3.13.81，右侧显示 Pro 1-Year" width="668" height="94" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;line-height:1.45;margin-top:.4rem">浏览器弹窗顶栏：左侧是版本号，右侧是授权状态。</figcaption></figure>

**看授权详情。** 回到聊天页，展开目录，点顶部最左边的头像。弹出的账户卡会显示授权类型，有效期也在这里看（如适用）。

<div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:12px 22px;margin:1rem 0"><figure style="margin:.6rem auto;text-align:center;width:min(100%,360px);margin:0;flex:0 1 360px;"><a href="/images/outlinesave-guide/outline-avatar-strip.webp" style="border:0"><img src="/images/outlinesave-guide/outline-avatar-strip.webp" alt="OutlineSave 目录工具栏，头像在最左边" width="540" height="99" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;line-height:1.45;margin-top:.4rem">点目录顶部最左边的头像。</figcaption></figure><figure style="margin:.6rem auto;text-align:center;width:min(100%,300px);margin:0;flex:0 1 300px;"><a href="/images/outlinesave-guide/opened-account-card.webp" style="border:0"><img src="/images/outlinesave-guide/opened-account-card.webp" alt="展开后的 OutlineSave 账户权益卡，显示终身授权和权益" width="360" height="270" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;line-height:1.45;margin-top:.4rem">头像展开后的账户权益卡，此图为终身授权示例。</figcaption></figure></div>

<span id="feedback" aria-hidden="true"></span>
<span id="问题反馈" aria-hidden="true"></span>

## 14. 遇到问题或想提建议，怎么反馈？

1. 点浏览器地址栏旁的 OutlineSave 图标，再点底部的**反馈（Feedback）**。
2. 写清在哪个平台、点了什么、出现了什么。需要时可以附截图，先遮住隐私和激活码。
3. 想收到邮件回复，就填写邮箱。开发者通常约一个工作日内回复。

反馈会带上插件版本，不会自动附上聊天正文或截图。也可以直接发邮件给开发者：[support@wisteriasoftware.uk](mailto:support@wisteriasoftware.uk)。

<span id="manage-subscription" aria-hidden="true"></span>

## 15. 怎么查看有效期和管理订阅？

打开聊天页内的目录，点左上角的**头像**，在账户状态卡看：

- **授权类型与有效期**：有有效期的授权会显示到期时间。
- **管理订阅**：订阅用户点卡片上的「管理订阅」。终身买断不是订阅，不会有这个入口。

<span id="恢复工具栏" aria-hidden="true"></span>
<span id="隐私说明" aria-hidden="true"></span>

## 隐私与相关指南

普通目录、标注和本地导出不会把聊天正文发到 OutlineSave 的服务器。选择 Google Drive 时，只连接你授权的账号。更多说明见 [OutlineSave 隐私政策](https://wisteriasoftware.uk/privacy.html)。

<span id="常见问题" aria-hidden="true"></span>
<span id="下一步" aria-hidden="true"></span>

- [低打扰使用指南](/Product-Docs/zh/chatgpt-hide-toolbar-sidebar-low-distraction/)：隐藏工具栏、快捷键与侧栏尺寸。
- [OutlineSave 产品页](https://wisteriasoftware.uk/zh-Hans/outlinesave)：功能演示和安装入口。

*OutlineSave 由 Wisteria Software 开发。*
