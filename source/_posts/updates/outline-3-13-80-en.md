---
title: "OutlineSave 3.13.80: export a PDF in one click"
date: 2026-12-08 18:10:00
updated: 2026-12-11 17:06:00
permalink: Updates/en/outline/3-13-80/
description: "OutlineSave Chrome 3.13.81 rolls back to the 3.13.60 code. See outline tests on a 443-entry ChatGPT conversation and the PDF changes from 3.13.80."
keywords:
  - OutlineSave 3.13.80
  - ChatGPT PDF
  - PDF export options
  - OutlineSave
categories:
  - Product Updates
tags:
  - OutlineSave
  - PDF Export
  - Product Updates
lang: en
article_type: 产品更新
pin: 90
translation_key: outline-3-13-80
---

> **December 11, 2026 update:** Chrome is temporarily back on the **3.13.60** code. The version shown in the store and browser is **3.13.81**. Chrome updates it automatically; no reinstall is needed. Edge is unchanged.

## Long-conversation outline test: 3.13.60 vs. 3.13.80

We timed how long it took each build to load the complete outline in the same 443-entry ChatGPT conversation:

| Test | 3.13.60 | 3.13.80 |
| --- | ---: | ---: |
| Earlier comparison | About 35–37 s | About 41 s |
| Follow-up on the same Mac | 48.2 s | 39.7 s |

The two comparisons went in different directions. These aren't averages, and 3.13.80 wasn't consistently five seconds slower. I rolled back because sometimes the first few entries would appear and then nothing would change for a while. It looked like the extension had stopped.

The latest changes to PDF export, how the fixed sidebar makes room for the conversation, and the right-side floating toolbar are paused, not removed as features. I’ll bring those changes back in the next release after checking that outlines load and jumps work reliably across conversation lengths.

## What originally shipped in 3.13.80

This release focused on PDF export from ChatGPT.

- **Click PDF to start exporting.** Open **PDF options** when you want to change the text size or table of contents. OutlineSave remembers those settings for next time.
- **Save the file directly.** PDF saving follows your browser settings. If you grant download access, you can see the saved path or copy the folder path. Cancelling the save does not use a free export.
- **Switch to browser printing if a font is missing.** The prompt now takes you straight to that option. Adding PDF sidebar bookmarks is optional when using the print workflow.

Check your installed version on your browser's extensions page. To save only selected turns, [filter bookmarks before exporting](/Product-Docs/en/chatgpt-colored-bookmarks-filter-export/).

[Chrome Web Store](https://chromewebstore.google.com/detail/chatgpt-outline/opbngifmlnoahbhjhgmngkggedlofddj) · [简体中文](/Updates/outline/3-13-80/) · [Previous releases](/Changelog/changelog/outline-changelog/)
