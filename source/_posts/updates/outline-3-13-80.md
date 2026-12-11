---
title: "OutlineSave 3.13.80：点 PDF 直接导出"
date: 2026-12-08 18:10:00
updated: 2026-12-11 17:06:00
permalink: Updates/outline/3-13-80/
description: "OutlineSave Chrome 3.13.81 回退说明：恢复 3.13.60 的代码，查看 443 条 ChatGPT 长对话目录实测及 3.13.80 的 PDF 导出改进。"
keywords:
  - OutlineSave 3.13.80
  - ChatGPT PDF
  - PDF 导出选项
  - OutlineSave
categories:
  - 产品动态
tags:
  - OutlineSave
  - PDF 导出
  - 产品动态
lang: zh-CN
article_type: 产品更新
pin: 90
translation_key: outline-3-13-80
---

> **2026 年 12 月 11 日更新：** Chrome 已暂时恢复 **3.13.60** 的代码，商店和浏览器里显示的新版本号是 **3.13.81**。Chrome 会自动更新，无需卸载重装。Edge 不受影响。

## 长对话目录实测：3.13.60 与 3.13.80

用同一段 443 条的 ChatGPT 长对话，对照补齐整个目录所用的时间：

| 测试 | 3.13.60 | 3.13.80 |
| --- | ---: | ---: |
| 较早一组实测 | 约 35–37 秒 | 约 41 秒 |
| 后续同机对照 | 48.2 秒 | 39.7 秒 |

两组谁更快并不一致，不是平均值，也不能说 3.13.80 每次都慢 5 秒。我决定先退回，是因为新版有时先出来几条，然后很久都没有变化，实际用起来像卡住了。

PDF 导出、固定侧栏避让正文和右侧小浮窗的最新改动也随这次回退暂时撤下，原有功能仍可用。下一版会把这些改进补回，并先确认不同长度的对话加载和跳转够稳。

## 3.13.80 当时改了什么

这一版主要改了 ChatGPT 的 PDF 下载流程。

- **点 PDF 就开始导出。** 不必每次先过一遍设置。要改字号或目录，先打开 **PDF 选项**；之后导出会沿用保存的设置。
- **保存文件更直接。** 按浏览器设置保存 PDF；需要看文件保存在哪里时，可在授权后查看完整路径或复制所在文件夹路径。取消保存不会扣免费导出次数。
- **遇到缺字，切换浏览器打印。** 提示更短，直接给出打印入口；走打印流程时，添加 PDF 侧栏书签是可选的。

在浏览器扩展页可查看已安装版本。只想保存标记的问答，可以[先筛选书签再导出 PDF](/Product-Docs/zh/chatgpt-colored-bookmarks-filter-export/)。

[Chrome 应用商店](https://chromewebstore.google.com/detail/chatgpt-outline/opbngifmlnoahbhjhgmngkggedlofddj) · [English](/Updates/en/outline/3-13-80/) · [历史更新](/Changelog/changelog/outline-changelog/)
