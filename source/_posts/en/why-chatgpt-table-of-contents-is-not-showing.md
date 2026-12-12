---
title: "ChatGPT Table of Contents Not Showing? What to Try"
date: 2026-09-17 18:55:00
updated: 2026-12-09 07:03:00
description: "Is ChatGPT’s table of contents missing? Find out whether you’re missing the chat or just its outline, and see how to find an older reply in the same conversation."
keywords:
  - ChatGPT table of contents missing
  - ChatGPT outline not showing
  - ChatGPT native outline
  - ChatGPT long conversation navigation
  - find old ChatGPT answers
permalink: Product-Docs/en/why-chatgpt-table-of-contents-is-not-showing/
categories:
  - Product Docs
tags:
  - ChatGPT
  - ChatGPT Outline
  - Long Conversations
  - Troubleshooting
  - OutlineSave
lang: en
---

If your chat opens but the table of contents on the right is missing, reopen it once or compare it with another long chat. That can help you tell whether the problem is limited to one chat. I haven’t found a reliable way to restore the built-in outline when it stays missing. In desktop Chrome or Edge, OutlineSave can add a separate sidebar for that conversation.

## Why the outline can disappear in a long chat

OpenAI’s June 8, 2026 release notes describe a table of contents for web chats with more than five replies. On August 21, OpenAI announced that long web chats would load messages in smaller sections. When OpenAI Support responded to a report about the missing outline in October, they said the loading change might be relevant. They didn’t say it was the cause or confirm a fix.

In my own tests, I sometimes saw only part of the outline. Scrolling to the top helped in some chats early on. Readers also reported that adding `?message=` to the URL and refreshing brought it back. When I tried again after a later update, neither worked in the chats I tested. I wouldn’t spend time scrolling through hundreds of messages just to try that again.

The page is always changing as you scroll. Older replies can load in, while replies farther away may no longer be rendered. The chat history hasn’t been deleted. It just isn’t all on the page at the same time, which is one reason browser Find can miss a reply you remember.

## How I find an old answer without scrolling through the chat

If you can’t find the chat itself, use Search in ChatGPT’s left sidebar. If you're already in the chat, try your browser’s Find for text that’s loaded. I built OutlineSave for the cases where I know which chat I need but still can’t find the discussion, like when I come back to a coding thread looking for why I dropped the first approach.

<div class="outlinesave-install" role="group" aria-label="Install OutlineSave"><a data-browser-store="chrome" href="https://chromewebstore.google.com/detail/chatgpt-outline/opbngifmlnoahbhjhgmngkggedlofddj" target="_blank" rel="noopener"><img src="/images/browser-stores/browser-chrome.svg" width="24" height="24" alt=""><span>Add OutlineSave to Chrome</span></a><a data-browser-store="edge" href="https://microsoftedge.microsoft.com/addons/detail/dnnblbfpllomikclkagegpjlobjjbihe" target="_blank" rel="noopener"><img src="/images/browser-stores/browser-edge.svg" width="24" height="24" alt=""><span>Add OutlineSave to Edge</span></a></div>

1. After installing OutlineSave, open the chat and click **Outline** in the extension’s toolbar.
2. Type a word you remember from the question or the answer heading, such as an error code or a function name. Some chats have no useful heading for a particular reply; start from the question in that case.
3. Click a matching entry. OutlineSave builds and caches the list of questions and answer headings in batches, so you can click an entry as soon as it’s listed. For a distant reply, the page may still have to load the older message before it can jump there. If you see a locating message, wait for the reply to appear.

For a step-by-step walkthrough of the outline, bookmarks and export, see the [OutlineSave guide](/Product-Docs/en/how-to-organize-long-chatgpt-conversations-with-outlinesave/).

![OutlineSave filters a long ChatGPT conversation by keyword and shows the matching prompt](/images/homepage/outline-search.webp)

*Here I’ve searched for “OutlineSave.” The panel shows a matching prompt and a short excerpt, so I can tell what I’m clicking before I leave my place.*

<video controls playsinline preload="none" width="960" style="max-width:100%;height:auto" poster="/images/outlinesave-guide/chatgpt-outline-jump-clean.jpg" aria-label="Silent screen recording: click the outline to jump to earlier parts of a ChatGPT chat"><source src="/images/outlinesave-guide/chatgpt-outline-jump-clean.mp4" type="video/mp4"></video>


## If it’s a chat I’ll want to read again

When I’m keeping a single chat for later, I usually [save it as HTML](/Product-Docs/en/how-to-save-chatgpt-as-searchable-offline-html/). I wanted a file I could open in a browser, click through by heading, and search again without reopening ChatGPT. If I’m sending someone a copy to read or print, I’d use PDF instead. You can try the [searchable HTML example](https://wisteriasoftware.uk/demo) without installing anything.
