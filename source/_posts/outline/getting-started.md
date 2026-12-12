---
title: "OutlineSave 怎么用？ChatGPT 长对话目录、导航与导出"
date: 2026-05-18 10:00:00
updated: 2026-12-11 23:14:00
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

**快速开始**：打开已有的 AI 对话（如 ChatGPT），找到右侧浮动工具栏。

**支持平台**：ChatGPT · Gemini · Claude · DeepSeek。

<span id="getting-started" aria-hidden="true"></span>
<span id="安装与开始使用" aria-hidden="true"></span>

## 1. 怎么打开目录？

**小圆点**：鼠标移上去；若先出现浮窗，再点**目录图标**。**已有浮窗**：直接点目录图标。

**两者都没有**：地址栏旁点 OutlineSave（没固定就点拼图），开启「浮动工具栏」。挡住网页时，点浮窗最后一个按钮折叠，也可用同一开关隐藏或恢复。开启后仍看不到，可以刷新聊天页。

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 24px;margin:1.1rem 0"><figure style="margin:1.05rem auto;text-align:center;width:min(100%,55px);margin:0 0 0 0;flex:none"><a href="/images/outlinesave-guide/toolbar-dots.webp" style="border:0"><img src="/images/outlinesave-guide/toolbar-dots.webp" width="104" height="692" loading="lazy" decoding="async" alt="聊天页带小圆点的 OutlineSave 浮动工具栏，包含目录、上一条、下一条、搜索、下载与折叠" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a></figure><div style="flex:0 1 310px;min-width:0"><strong>从上到下看工具栏</strong><ul style="list-style:none;margin:.5rem 0;padding-left:0"><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h11M9 12h11M9 19h11M4 5h.01M4 12h.01M4 19h.01"/></svg><strong>目录</strong>：打开两级目录。</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V4m-7 7 7-7 7 7"/></svg><strong>上一条（K）</strong>：跳到上一条提问。</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7"/></svg><strong>下一条（J）</strong>：跳到下一条提问。</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 6 5 5"/></svg><strong>搜索</strong>：找提问或回答标题。</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></svg><strong>导出</strong>：选择下载格式。</li><li style="margin:.22em 0"><strong>最后一个按钮</strong>：折叠成小圆点。</li></ul></div></div>

<span id="toolbar-modes" aria-hidden="true"></span>

## 2. 怎么切换灵活模式和固定模式？

用目录顶部的**图钉**切换：

- **固定**：鼠标移开仍显示；点 **×** 或按 **Esc** 关闭。
- **灵活**：鼠标离开约 2 秒收起，移回小圆点或浮窗即可展开。

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 24px;margin:1.1rem 0"><figure style="margin:1.05rem auto;text-align:center;width:min(100%,390px);margin:0;flex:0 1 390px"><a href="/images/outlinesave-guide/outline-real.webp" style="border:0"><img src="/images/outlinesave-guide/outline-real.webp" width="540" height="290" loading="lazy" decoding="async" alt="目录顶部紫色图钉与关闭按钮" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a></figure><p style="flex:0 1 230px;margin:0"><strong>紫色图钉</strong>表示固定。</p></div>

<span id="outline-loading" aria-hidden="true"></span>

<span id="3-目录什么时候算加载完？新提问会加进去吗？" aria-hidden="true"></span>

## 3. ChatGPT 目录不全怎么办？怎么知道目录已经补齐？

**加载提示消失，且没有「继续加载」或失败提示，才算补齐。**

- **深色**：正文已加载。**灰色**：已找到条目，跳转时还要加载正文。
- **新问题**会追加到末尾，回答标题随正文生成出现。没看到时先退出书签筛选。

ChatGPT 自带目录不见了？看[排查指南](/Product-Docs/zh/chatgpt-long-conversation-outline-incomplete-or-missing/)。

<span id="outline-jump" aria-hidden="true"></span>
<span id="目录与跳转" aria-hidden="true"></span>

<span id="4-怎么跳到旧问题或回答里的某一节？" aria-hidden="true"></span>

## 4. ChatGPT 长对话怎么导航，怎么跳回旧回答？

- **跳到旧问题**：点一级目录里的提问。
- **跳到回答某节**：点该条的**小三角**，再点二级标题。顶部 **＋** 展开全部。
- **跳到很远的内容**：先等目录补齐；点完显示「定位中」就等它完成。

<span id="outline-search" aria-hidden="true"></span>

## 5. 怎么在目录里搜索关键词？

点目录顶部的**放大镜**，搜索当前对话的**提问或回答标题**，点结果跳转。不搜索全文。远处内容还没加载时，等「定位中」结束再操作。

<span id="annotations" aria-hidden="true"></span>
<span id="高亮与备注" aria-hidden="true"></span>

## 6. 怎么划线、高亮和写备注？

在地址栏的 OutlineSave 菜单开启「选中文字时显示工具」，再选中正文。

- **划线、高亮**：点对应按钮后选颜色。
- **写备注**：点紫色对话框图标，输入后按 **Enter** 保存。

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 26px;margin:1.1rem 0"><figure style="margin:0;text-align:center;flex:0 0 115px"><img src="/images/outlinesave-guide/note-button.webp" alt="选区工具栏里的紫色对话框备注按钮，仅裁出此按钮" width="70" height="59" loading="lazy" style="width:70px;height:auto;margin:auto"><figcaption style="font-size:.92em;margin-top:.35rem">① 点备注按钮</figcaption></figure><figure style="margin:0;text-align:center;flex:0 1 286px"><a href="/images/outlinesave-guide/note.webp" style="border:0"><img src="/images/outlinesave-guide/note.webp" alt="备注输入框，底部显示 Enter saves" width="286" height="170" loading="lazy" style="max-width:100%;height:auto;margin:auto"></a><figcaption style="font-size:.92em;margin-top:.35rem">② 输入后按 Enter 保存</figcaption></figure></div>

<span id="copy-formulas" aria-hidden="true"></span>

## 7. 怎么复制数学公式或 Markdown？

开启「选中文字时显示工具」。选中文字点 **MD**；选中整条公式点 **TeX**，复制 LaTeX。只有识别到公式才显示 TeX。

<figure style="margin:1.05rem auto;text-align:center;width:min(100%,470px);"><a href="/images/outlinesave-guide/copy-buttons.webp" style="border:0"><img src="/images/outlinesave-guide/copy-buttons.webp" width="136" height="55" loading="lazy" decoding="async" alt="选区小工具条右侧的 MD 与 TeX 按钮" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">MD 和 TeX 按钮。</figcaption></figure>

<span id="add-bookmarks" aria-hidden="true"></span>
<span id="书签与筛选" aria-hidden="true"></span>

## 8. 怎么给提问或回答标题加书签？

**一级**：点提问右侧的书签。**二级**：展开回答标题，点该标题右侧的星标。

第一次点是紫色（未分类）；再点可选**红、黄、绿**或移除。

<figure style="margin:1.05rem auto;text-align:center;width:min(100%,320px);"><a href="/images/outlinesave-guide/bookmarks.webp" style="border:0"><img src="/images/outlinesave-guide/bookmarks.webp" width="505" height="142" loading="lazy" decoding="async" alt="目录条目右侧的彩色书签与颜色选择菜单" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">书签颜色菜单。</figcaption></figure>

<span id="bookmark-filter" aria-hidden="true"></span>

## 9. 怎么按书签颜色筛选？怎么恢复全部对话？

点目录顶部的**书签图标**。选「全部书签」、某个颜色或「未分类」；再点一次当前筛选项，即恢复全部对话，不会删除书签。

<p style="margin:1rem 0 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg><strong>顶部的书签筛选图标</strong></p>

<span id="export" aria-hidden="true"></span>
<span id="导出与离线阅读" aria-hidden="true"></span>

## 10. 怎么导出？能只保存书签选中的部分吗？

点浮窗或目录顶部的**下载图标**，选择格式：

| 格式 | 用途 |
| --- | --- |
| HTML | 离线阅读，保留可点击目录、搜索和标注 |
| PDF | 固定版式，适合阅读、打印和分享 |
| Markdown | 继续编辑，不带交互目录 |
| JSON | 保存结构化数据，不带交互目录 |

全部导出选「完整对话」。只导出重点：先筛选**书签**，再选 **HTML 或 PDF 的书签范围**。二级标题命中也会保留整轮问答。长对话导出时别关页面。

<figure style="margin:1.05rem auto;text-align:center;width:min(100%,290px);"><a href="/images/outlinesave-guide/export-menu.webp" style="border:0"><img src="/images/outlinesave-guide/export-menu.webp" width="436" height="478" loading="lazy" decoding="async" alt="目录顶部的真实下载菜单：Markdown、JSON、PDF、HTML 和 Google Drive" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">下载菜单。</figcaption></figure>

[打开中文离线 HTML 样例 ↗](https://wisteriasoftware.uk/democn)

<span id="backup-restore" aria-hidden="true"></span>

## 11. 怎么备份和恢复书签、高亮？

地址栏点 OutlineSave → **备份与恢复**。

- **本地**：下载备份文件，恢复时选该文件。
- **Google Drive**：授权后可立即或自动备份；恢复时手动选云端文件。有冲突时默认保留本地标注。

备份只含 **ChatGPT 的书签和标注**，不含对话正文或激活码。要把对话另存到云端，请在下载菜单里选 Google Drive（如可用）。

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 24px;margin:1.1rem 0;align-items:flex-start"><figure style="margin:1.05rem auto;text-align:center;width:min(100%,285px);flex:1 1 230px;margin:0"><a href="/images/outlinesave-guide/backup-local.webp" style="border:0"><img src="/images/outlinesave-guide/backup-local.webp" width="628" height="1053" loading="lazy" decoding="async" alt="备份与恢复中的本地备份下载、导入与自动备份开关" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">本地与自动备份</figcaption></figure><figure style="margin:1.05rem auto;text-align:center;width:min(100%,285px);flex:1 1 230px;margin:0"><a href="/images/outlinesave-guide/backup-restore.webp" style="border:0"><img src="/images/outlinesave-guide/backup-restore.webp" width="642" height="1147" loading="lazy" decoding="async" alt="Google Drive 云端备份列表，每份备份旁有 Restore 按钮" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">云端手动恢复</figcaption></figure></div>

<span id="activation" aria-hidden="true"></span>

## 12. 怎么激活 Pro？

付款确认后，在支付成功页或购买时填写的邮箱中复制激活码。地址栏点 OutlineSave → **激活**，粘贴后确认显示 **Pro**。

换浏览器、换机或重装可用原码；名额用满会自动释放最久未使用的安装。同一电脑的不同浏览器分开计。

<span id="version" aria-hidden="true"></span>

## 13. 怎么看插件版本和授权状态？

**版本和授权**：点地址栏旁的 OutlineSave 图标，查看弹窗顶栏。

<figure style="margin:.6rem auto;text-align:center;width:min(100%,475px);"><a href="/images/outlinesave-guide/popup-version-strip.webp" style="border:0"><img src="/images/outlinesave-guide/popup-version-strip.webp" alt="OutlineSave 弹窗顶栏，左侧显示 v3.13.81，右侧显示 Pro 1-Year" width="668" height="94" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;line-height:1.45;margin-top:.4rem">左：版本号；右：授权状态。</figcaption></figure>

**授权详情**：点弹窗顶栏的 **OutlineSave 产品名**或**授权状态标签**。也可点聊天页目录左上角的**头像**，查看相同的账户详情。

<div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:12px 22px;margin:1rem 0"><figure style="margin:.6rem auto;text-align:center;width:min(100%,360px);margin:0;flex:0 1 360px;"><a href="/images/outlinesave-guide/outline-avatar-strip.webp" style="border:0"><img src="/images/outlinesave-guide/outline-avatar-strip.webp" alt="OutlineSave 目录工具栏，头像在最左边" width="540" height="99" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;line-height:1.45;margin-top:.4rem">目录左上角的头像。</figcaption></figure><figure style="margin:.6rem auto;text-align:center;width:min(100%,300px);margin:0;flex:0 1 300px;"><a href="/images/outlinesave-guide/opened-account-card.webp" style="border:0"><img src="/images/outlinesave-guide/opened-account-card.webp" alt="展开后的 OutlineSave 账户权益卡，显示终身授权和权益" width="360" height="270" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;line-height:1.45;margin-top:.4rem">账户卡（终身授权示例）。</figcaption></figure></div>

<span id="feedback" aria-hidden="true"></span>
<span id="问题反馈" aria-hidden="true"></span>

## 14. 遇到问题或想提建议，怎么反馈？

1. 点击浏览器工具栏里的 OutlineSave 图标，选择「反馈」即可提交问题或建议。
2. 请说明下载渠道（Chrome 应用商店或 Edge 加载项）、当前插件版本号和具体问题。
3. 方便的话，请附上截图。需要回复时，请填写邮箱。

也可以写信给 [support@wisteriasoftware.uk](mailto:support@wisteriasoftware.uk)。别附上完整激活码。

<span id="manage-subscription" aria-hidden="true"></span>

## 15. 怎么查看有效期和管理订阅？

在目录左上点**头像**。账户卡会显示授权类型和有效期；订阅用户可点「管理订阅」。终身买断没有这个入口。

<span id="恢复工具栏" aria-hidden="true"></span>
<span id="隐私说明" aria-hidden="true"></span>

## 隐私与相关指南

本地整理和导出不会把聊天正文发到 OutlineSave 服务器。详见 [OutlineSave 隐私政策](https://wisteriasoftware.uk/privacy.html)。

<span id="常见问题" aria-hidden="true"></span>
<span id="下一步" aria-hidden="true"></span>

- [低打扰使用指南](/Product-Docs/zh/chatgpt-hide-toolbar-sidebar-low-distraction/)：隐藏工具栏、快捷键与侧栏尺寸。
- [OutlineSave 产品页](https://wisteriasoftware.uk/zh-Hans/outlinesave)：功能演示和安装入口。

*OutlineSave 由 Wisteria Software 开发。*
