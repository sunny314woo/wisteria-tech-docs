---
title: "OutlineSave changelog · 3.13.81 and 3.13.80"
date: 2026-05-18 10:14:00
updated: 2026-12-11 17:06:00
description: "Read about the Chrome rollback in 3.13.81, long-chat outline tests, PDF export changes in 3.13.80 and earlier releases."
keywords:
  - OutlineSave
  - Release notes
  - ChatGPT PDF
permalink: Changelog/en/outline-changelog/
categories:
  - Product Updates
tags:
  - PDF Export
  - OutlineSave
  - Product Updates
lang: en
pin: 90
translation_key: outline-changelog
---

## 3.13.81 (December 11, 2026, Chrome)

> **December 11, 2026 update:** Chrome is temporarily back on the **3.13.60** code. The version shown in the store and browser is **3.13.81**. Chrome updates it automatically; no reinstall is needed. Edge is unchanged.

### Long-conversation outline test: 3.13.60 vs. 3.13.80

We timed how long it took each build to load the complete outline in the same 443-entry ChatGPT conversation:

| Test | 3.13.60 | 3.13.80 |
| --- | ---: | ---: |
| Earlier comparison | About 35–37 s | About 41 s |

This was one comparison, not an average. I removed a follow-up run because the test environment was not properly isolated. I rolled back because sometimes the first few entries would appear and then nothing would change for a while. It looked like the extension had stopped.

The latest changes to PDF export, how the fixed sidebar makes room for the conversation, and the right-side floating toolbar are paused, not removed as features. I’ll bring those changes back in the next release after checking that outlines load and jumps work reliably across conversation lengths.

## 3.13.80 (December 8, 2026, Chrome)

This release focused on PDF export from ChatGPT.

- **Click PDF to start exporting.** Open **PDF options** when you want to change the text size or table of contents. OutlineSave remembers those settings for next time.
- **Save the file directly.** PDF saving follows your browser settings. If you grant download access, you can see the saved path or copy the folder path. Cancelling the save does not use a free export.
- **Switch to browser printing if a font is missing.** The prompt now takes you straight to that option. Adding PDF sidebar bookmarks is optional when using the print workflow.

Check your installed version on your browser's extensions page. To save only selected turns, [filter bookmarks before exporting](/Product-Docs/en/chatgpt-colored-bookmarks-filter-export/).

## 3.11.0 (November 12, 2026)

- Free users share three HTML or PDF exports each week. The allowance resets on Monday.
- Free navigation covers the first 100 outline entries in each chat. PRO and active PRO trials unlock the full outline.
- Improved navigation stability and the account panel.

[Read the full 3.11.0 announcement](/Updates/en/outline/3-11-0/)

## 3.10.1 (November 7, 2026)

- Added local PDF export with a cover, a two-level table of contents, bookmarks and page numbers.
- Improved long-chat navigation and export reliability, including fixes for code, formulas and annotations.

## 3.7.3 (September 22, 2026)

- Kept partial results visible while loading long conversations and added retries for slow pages.
- Added a feedback form with optional screenshots and anonymous counts for installs, uninstalls, HTML exports and payment dialog opens.

## 3.7.2 (September 20, 2026)

- Added feedback and help links and improved loading messages and navigation to older replies.

## 1.0.0 (May 18, 2026)

- Introduced outlines for ChatGPT and Gemini, bookmarks, highlights and Markdown export.
