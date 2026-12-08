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

I built OutlineSave because I kept running into the same problem while coding with ChatGPT. I’d start a chat to discuss an approach, use the same thread to debug it, and come back later looking for the answer that explained why the old approach failed. I knew which chat it was in. I just couldn’t find the answer without scrolling back through everything.

## Is the chat missing, or just its table of contents?

If you can open the chat and read the replies, but the table of contents on the right is gone, try reopening the chat or opening another long conversation. That will tell you whether you see the same behavior in both. OpenAI Support has described the web table of contents as a way to jump between sections in longer conversations, and [readers in that same forum thread reported they could no longer see it](https://community.openai.com/t/feature-request-in-chat-navigation-sidebar-for-long-conversations/1410060). I haven’t found a reliable way to turn it back on when it doesn’t appear. Readers of my Chinese guide also ran into this in long chats, including after they’d tried scrolling to the top. I don’t know whether their pages were all behaving the same way.

If you can’t find the *chat itself*, use [ChatGPT’s sidebar search](https://help.openai.com/en/articles/10056348-finding-your-chats-projects-and-files-in-chatgpt). If the chat is open and the text you need is already on the page, try your browser’s Find first. In a long chat, an older reply may not be loaded yet, so no match in Find doesn’t necessarily mean the text is gone.

## How I find an old answer without scrolling through the chat

Someone on the OpenAI forum asked for a list of the questions inside one conversation. [That’s the use case I built OutlineSave for](https://community.openai.com/t/conversation-question-navigator/1424904/2). I wanted to see what I’d asked and click back to where we discussed it.

1. Open the chat on desktop Chrome with [OutlineSave installed](https://chromewebstore.google.com/detail/opbngifmlnoahbhjhgmngkggedlofddj), then click **Outline** in the extension’s toolbar.
2. Type a word you remember from the question or the answer heading, such as an error code or a function name. Some chats have no useful heading for a particular reply; start from the question in that case.
3. Click a result. If you jump far back, the outline can show the entry before ChatGPT has loaded the reply itself. Give the page a moment to catch up.

![OutlineSave filters a long ChatGPT conversation by keyword and shows the matching prompt](/images/homepage/outline-search.webp)

*Here I’ve searched for “OutlineSave.” The panel shows a matching prompt and a short excerpt, so I can tell what I’m clicking before I leave my place.*

<video controls playsinline preload="none" width="960" style="max-width:100%;height:auto" poster="/images/outlinesave-guide/chatgpt-outline-jump.jpg" aria-label="Silent screen recording: click the outline to jump to earlier parts of a ChatGPT chat"><source src="/images/outlinesave-guide/chatgpt-outline-jump.mp4" type="video/mp4"></video>

*In the short recording I click two entries in the sidebar and land on two different parts of the chat.*

## If it’s a chat I’ll want to read again

When I’m keeping a single chat for later, I usually [save it as HTML](/Product-Docs/en/how-to-save-chatgpt-as-searchable-offline-html/). I wanted a file I could open in a browser, click through by heading, and search again without reopening ChatGPT. If I’m sending someone a copy to read or print, I’d use PDF instead. You can try the [searchable HTML example](https://wisteriasoftware.uk/demo) without installing anything.
