---
title: "How to Organize Long ChatGPT Conversations with OutlineSave"
date: 2026-09-17 18:05:00
updated: 2026-12-11 23:14:00
description: "Use OutlineSave in Chrome or Edge to navigate long ChatGPT chats, find old answers, bookmark and highlight key passages, and export to HTML, PDF, Markdown or JSON."
keywords:
  - organize ChatGPT conversations
  - organize long ChatGPT conversations
  - ChatGPT outline extension
  - ChatGPT bookmarks
  - search long ChatGPT conversation
  - ChatGPT highlights and notes
  - export ChatGPT conversation
  - save ChatGPT offline
  - OutlineSave
permalink: Product-Docs/en/how-to-organize-long-chatgpt-conversations-with-outlinesave/
categories:
  - Product Guides
tags:
  - OutlineSave
  - ChatGPT Outline
  - ChatGPT Organization
  - Bookmarks
  - ChatGPT Export
lang: en
pin: 100
translation_key: outline-guide
author_display: Anna
author_role: OutlineSave developer
share_image: /images/outlinesave-guide/outline-navigation-share.jpg
share_image_alt: "The OutlineSave two-level outline alongside a long ChatGPT conversation"
---

<span id="How-do-you-organize-a-long-ChatGPT-conversation-without-endless-scrolling" aria-hidden="true"></span>
<span id="What-is-OutlineSave-actually-for" aria-hidden="true"></span>

**OutlineSave is a Chrome and Edge extension for long ChatGPT conversations.** Find old prompts and answers, or save the chat locally.

<figure data-guide-demo style="margin:1rem auto;text-align:center;width:min(100%,700px)"><video id="guide-jump-demo" muted playsinline tabindex="0" role="button" preload="none" width="1424" height="854" poster="/images/outlinesave-guide/jump.webp" style="display:block;max-width:100%;height:auto;border-radius:8px" aria-label="Using the two-level OutlineSave outline to jump to an earlier ChatGPT reply"><source src="/images/outlinesave-guide/jump.mp4" type="video/mp4"></video><a href="/images/outlinesave-guide/jump.mp4" data-guide-video-fallback hidden>Open the video</a><noscript><a href="/images/outlinesave-guide/jump.mp4">Open video</a></noscript></figure>

<style>.guide-install{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:9px 12px;margin:1rem 0 1.4rem}.prose a.guide-store{display:inline-flex;align-items:center;gap:9px;min-height:49px;padding:9px 16px;border:1px solid #d6cbe7;border-radius:10px;background:#fff;color:#39284e;font-weight:700;text-decoration:none}.prose a.guide-store:hover{background:#f6f0ff;color:#39284e}.prose .guide-store img{display:block;flex:none;width:24px;height:24px;margin:0;box-shadow:none}.prose [data-guide-demo] video:focus-visible{outline:2px solid #7848c0;outline-offset:3px}@media(max-width:520px){.prose a.guide-store{padding:8px 10px;font-size:1rem}}</style>
<div class="guide-install"><a class="guide-store" href="https://chromewebstore.google.com/detail/chatgpt-outline/opbngifmlnoahbhjhgmngkggedlofddj"><img src="/images/outlinesave-guide/browser-chrome.svg" alt="" width="24" height="24"><span>Add to Chrome</span></a><a class="guide-store" href="https://microsoftedge.microsoft.com/addons/detail/dnnblbfpllomikclkagegpjlobjjbihe"><img src="/images/outlinesave-guide/browser-edge.svg" alt="" width="24" height="24"><span>Add to Edge</span></a></div>

<script defer src="/images/outlinesave-guide/guide-demo.js"></script>

**Quick start:** Open an existing AI chat and look for the floating toolbar on the right.

**Supported platforms:** ChatGPT · Gemini · Claude · DeepSeek.

<span id="getting-started" aria-hidden="true"></span>
<span id="FAQ" aria-hidden="true"></span>
<span id="1-Open-an-existing-ChatGPT-conversation" aria-hidden="true"></span>
<span id="7-If-the-OutlineSave-toolbar-disappears-check-its-current-state" aria-hidden="true"></span>

## 1. How do I open the outline?

- **Dot:** Hover in Flexible mode. If quick buttons appear first, click **Outline**.
- **Toolbar:** Click **Outline**. In Fixed mode, hovering doesn’t open it.
- **Neither:** Open OutlineSave beside the address bar or from the browser’s puzzle-piece menu. Turn on **Floating toolbar**, then refresh the chat if needed.

If it covers a site’s sidebar, click the last button to collapse it to a dot. To hide or restore it entirely, use **Floating toolbar** in the extension menu.

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 24px;margin:1.1rem 0"><figure style="margin:1.05rem auto;text-align:center;width:min(100%,55px);margin:0 0 0 0;flex:none"><a href="/images/outlinesave-guide/toolbar-dots.webp" style="border:0"><img src="/images/outlinesave-guide/toolbar-dots.webp" width="104" height="692" loading="lazy" decoding="async" alt="The OutlineSave edge dot and floating toolbar, with buttons for Outline, Previous, Next, Search, Export and Collapse" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a></figure><div style="flex:0 1 310px;min-width:0"><strong>Toolbar buttons, top to bottom</strong><ul style="list-style:none;margin:.5rem 0;padding-left:0"><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h11M9 12h11M9 19h11M4 5h.01M4 12h.01M4 19h.01"/></svg><strong>Outline</strong>: Open the two-level outline.</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V4m-7 7 7-7 7 7"/></svg><strong>Previous (K)</strong>: Jump to the previous prompt.</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7"/></svg><strong>Next (J)</strong>: Jump to the next prompt.</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 6 5 5"/></svg><strong>Search</strong>: Find prompts or headings in answers.</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></svg><strong>Export</strong>: Choose a download format.</li><li style="margin:.22em 0"><strong>Last button</strong>: Collapse the toolbar to a dot.</li></ul></div></div>

<span id="toolbar-modes" aria-hidden="true"></span>

## 2. How do I switch between Flexible and Fixed modes?

Click the **pin** at the top of the outline to switch modes:

- **Fixed (pinned):** Stays open. Click **×** or press **Esc** to close.
- **Flexible (unpinned):** Closes about two seconds after you move away. Hover over the dot or toolbar area to reopen.

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 24px;margin:1.1rem 0"><figure style="margin:1.05rem auto;text-align:center;width:min(100%,390px);margin:0;flex:0 1 390px"><a href="/images/outlinesave-guide/outline-real.webp" style="border:0"><img src="/images/outlinesave-guide/outline-real.webp" width="540" height="290" loading="lazy" decoding="async" alt="The purple pin and close button at the top of the outline" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a></figure><p style="flex:0 1 230px;margin:0">At the top of the outline, a <strong>purple pin</strong> means Fixed mode is on. Click <strong>×</strong> to close the sidebar.</p></div>

<span id="outline-loading" aria-hidden="true"></span>
<span id="2-Turn-the-conversation-into-a-navigable-outline" aria-hidden="true"></span>
<span id="What-happens-in-very-long-ChatGPT-conversations" aria-hidden="true"></span>
<span id="Does-OutlineSave-work-if-ChatGPT-changes-its-interface" aria-hidden="true"></span>

## 3. Why is my ChatGPT outline incomplete? How can I tell when it’s ready?

The outline is ready when the loading message disappears and there’s no **Continue loading** button or error. You don’t need to scroll to the top.

- **Dark entries:** Text is loaded. **Gray entries:** The entry is known, but jumping there can take a moment.
- **New prompts:** Appear at the bottom. Headings follow once the answer is generated. If new entries are missing, turn off the bookmark filter.

If **ChatGPT’s own sidebar** is missing, see [what to do when the ChatGPT outline is incomplete](/Product-Docs/en/faq-chatgpt-outline-incomplete-long-conversation/).

<span id="outline-jump" aria-hidden="true"></span>
<span id="What-is-the-best-way-to-find-an-old-answer-in-a-long-ChatGPT-conversation" aria-hidden="true"></span>
<span id="A-good-first-workflow-to-try" aria-hidden="true"></span>

## 4. How do I navigate a long ChatGPT chat and jump back to an answer?

- **Prompt:** Click a first-level entry to return to its exchange.
- **Answer heading:** Click the **triangle** beside a prompt, then select a heading. The **plus** button expands all entries with headings.
- **Older answer:** If an entry isn’t ready, let the outline finish loading. Wait for the jump to finish before selecting another entry.

<span id="outline-search" aria-hidden="true"></span>
<span id="5-Search-and-filter-before-scrolling" aria-hidden="true"></span>

## 5. How do I search the outline for a keyword?

Click the **magnifying glass** at the top, enter a keyword and select a result. Search matches prompts and answer headings in the current chat, not full message text. Give older matches time to load.

<span id="annotations" aria-hidden="true"></span>
<span id="4-Highlight-underline-and-add-notes-to-important-text" aria-hidden="true"></span>

## 6. How do I underline, highlight or add a note?

Turn on **Selection toolbar** in the OutlineSave extension menu, then select text in the chat.

- **Underline or highlight:** Choose a style and color.
- **Add a note:** Click the purple speech bubble, type and press **Enter** to save.

No toolbar? Check the switch and try selecting ordinary message text.

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 26px;margin:1.1rem 0"><figure style="margin:0;text-align:center;flex:0 0 115px"><img src="/images/outlinesave-guide/note-button.webp" alt="The purple speech-bubble note button in the selection toolbar" width="70" height="59" loading="lazy" style="width:70px;height:auto;margin:auto"><figcaption style="font-size:.92em;margin-top:.35rem">1. Click the note button</figcaption></figure><figure style="margin:0;text-align:center;flex:0 1 286px"><a href="/images/outlinesave-guide/note.webp" style="border:0"><img src="/images/outlinesave-guide/note.webp" alt="The note field, with “Enter saves” shown below" width="286" height="170" loading="lazy" style="max-width:100%;height:auto;margin:auto"></a><figcaption style="font-size:.92em;margin-top:.35rem">2. Type your note and press Enter</figcaption></figure></div>

<span id="copy-formulas" aria-hidden="true"></span>

## 7. How do I copy a math formula or Markdown?

With **Selection toolbar** on, select a complete formula and click **TeX** for LaTeX. **TeX** appears only for recognized formulas. To copy text as Markdown, select it and click **MD**.

<figure style="margin:1.05rem auto;text-align:center;width:min(100%,470px);"><a href="/images/outlinesave-guide/copy-buttons.webp" style="border:0"><img src="/images/outlinesave-guide/copy-buttons.webp" width="136" height="55" loading="lazy" decoding="async" alt="The MD and TeX buttons on the selection toolbar" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">MD copies Markdown; TeX copies recognized formulas.</figcaption></figure>

<span id="add-bookmarks" aria-hidden="true"></span>
<span id="3-Use-the-outline-as-a-map-and-bookmarks-as-your-memory" aria-hidden="true"></span>
<span id="Is-OutlineSave-only-useful-for-very-long-chats" aria-hidden="true"></span>

## 8. How do I bookmark a prompt or a heading in an answer?

- **Exchange:** Click the **bookmark** at the far right of the prompt.
- **Section:** Expand the answer with the triangle, then click the **star** beside a heading.

Purple means no color is assigned. Click the icon again to choose red, yellow or green, or to remove the bookmark.

<figure style="margin:1.05rem auto;text-align:center;width:min(100%,320px);"><a href="/images/outlinesave-guide/bookmarks.webp" style="border:0"><img src="/images/outlinesave-guide/bookmarks.webp" width="505" height="142" loading="lazy" decoding="async" alt="The colored bookmarks and color picker next to outline entries" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">Click the bookmark beside a prompt or the star beside a heading in an answer.</figcaption></figure>

<span id="bookmark-filter" aria-hidden="true"></span>

## 9. How do I filter bookmarks by color or show the whole conversation again?

Click the **bookmark icon at the top** of the outline.

- **All bookmarks** (hollow icon): Every bookmarked entry.
- **Red, yellow or green:** Bookmarks of that color.
- **Uncategorized:** Bookmarks without a color.

Click the active filter again to show the full outline. Your bookmarks stay saved.

<p style="margin:1rem 0 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg><strong>Bookmark or filter</strong>: Use the icon next to an entry to bookmark it. Use the top icon to filter.</p>

<span id="export" aria-hidden="true"></span>
<span id="6-Export-ChatGPT-to-Markdown-or-searchable-offline-HTML" aria-hidden="true"></span>
<span id="Choose-Markdown-when-you-want-to-edit-or-reuse-the-text" aria-hidden="true"></span>
<span id="Choose-offline-HTML-when-you-want-a-browsable-knowledge-page" aria-hidden="true"></span>
<span id="Can-I-export-only-bookmarked-ChatGPT-answers" aria-hidden="true"></span>
<span id="Can-I-save-a-ChatGPT-conversation-for-offline-use" aria-hidden="true"></span>

## 10. How do I export a ChatGPT chat? Can I export just the bookmarked parts?

Click **Download** on the floating toolbar or at the top of the outline.

| Format | When to use it |
| --- | --- |
| HTML | Read offline with a clickable outline, search and annotations. |
| PDF | Read, print or share a fixed layout. |
| Markdown | Edit in a notes app. No interactive outline. |
| JSON | Save structured data. No interactive outline. |

Choose **Full conversation** to save everything. To export bookmarks only, select **All bookmarks** or a color, then choose the bookmark scope in **HTML or PDF**. A filter alone does not change the export. A bookmarked heading exports its whole exchange for context.

Keep the chat open until the download starts.

<figure style="margin:1.05rem auto;text-align:center;width:min(100%,290px);"><a href="/images/outlinesave-guide/export-menu.webp" style="border:0"><img src="/images/outlinesave-guide/export-menu.webp" width="436" height="478" loading="lazy" decoding="async" alt="The outline download menu showing Markdown, JSON, PDF, HTML and Google Drive" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">Click the download icon, then choose a format or a destination.</figcaption></figure>

[Open a sample offline HTML export ↗](https://wisteriasoftware.uk/demo)

<span id="backup-restore" aria-hidden="true"></span>

## 11. How do I back up and restore bookmarks or highlights?

Open **Backup & restore** from the OutlineSave extension menu.

- **Local:** Download a backup file before switching browsers, changing devices or reinstalling. Local backups are manual.
- **Google Drive:** Authorize your Drive, then click **Back up now** or enable **Automatic backup**. Files stay in your Drive.
- **Restore:** Pick a local file or a backup from the same Drive account. Local data wins conflicts by default.

Backups save **ChatGPT annotations** (bookmarks, colors, highlights, underlines and notes), not chats or activation codes. To save a chat to Drive, choose **Google Drive** in Download if available.

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 24px;margin:1.1rem 0;align-items:flex-start"><figure style="margin:1.05rem auto;text-align:center;width:min(100%,285px);flex:1 1 230px;margin:0"><a href="/images/outlinesave-guide/backup-local.webp" style="border:0"><img src="/images/outlinesave-guide/backup-local.webp" width="628" height="1053" loading="lazy" decoding="async" alt="Backup &amp; restore, showing local download and import options and the automatic backup switch" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">Local backup and automatic backup options</figcaption></figure><figure style="margin:1.05rem auto;text-align:center;width:min(100%,285px);flex:1 1 230px;margin:0"><a href="/images/outlinesave-guide/backup-restore.webp" style="border:0"><img src="/images/outlinesave-guide/backup-restore.webp" width="642" height="1147" loading="lazy" decoding="async" alt="Google Drive backup files, each with a Restore button" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">Select a cloud backup to restore it manually</figcaption></figure></div>

<span id="activation" aria-hidden="true"></span>

## 12. How do I activate Pro?

1. Once payment is confirmed, copy the activation code from the payment confirmation page or the email sent to your checkout address. Check spam if needed.
2. Open the OutlineSave extension menu and choose the activation option at the top.
3. Paste the code, submit, and check that **Pro** appears.

Reuse the code when you reinstall or change devices or browsers. No new purchase needed. Chrome and Edge count as separate installations, even on one computer. If all slots are used, the least recently used installation is released automatically. Keep your code private.

<span id="version" aria-hidden="true"></span>

## 13. How do I check my extension version and license status?

**Version and status:** Click the OutlineSave icon by the address bar. The version is below the name; the license badge is on the right.

<figure style="margin:.6rem auto;text-align:center;width:min(100%,475px);"><a href="/images/outlinesave-guide/popup-version-strip.webp" style="border:0"><img src="/images/outlinesave-guide/popup-version-strip.webp" alt="OutlineSave pop-up header showing v3.13.81 and Pro 1-Year" width="668" height="94" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;line-height:1.45;margin-top:.4rem">Browser pop-up header: version on the left and license status on the right.</figcaption></figure>

**License details:** Click the **OutlineSave name** or **license badge** at the top of the pop-up. The **avatar** at the top left of the chat outline opens the same account details.

<div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:12px 22px;margin:1rem 0"><figure style="margin:.6rem auto;text-align:center;width:min(100%,360px);margin:0;flex:0 1 360px;"><a href="/images/outlinesave-guide/outline-avatar-strip.webp" style="border:0"><img src="/images/outlinesave-guide/outline-avatar-strip.webp" alt="OutlineSave toolbar with the avatar icon at the far left" width="540" height="99" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;line-height:1.45;margin-top:.4rem">Click the avatar at the far left of the outline toolbar.</figcaption></figure><figure style="margin:.6rem auto;text-align:center;width:min(100%,300px);margin:0;flex:0 1 300px;"><a href="/images/outlinesave-guide/opened-account-card.webp" style="border:0"><img src="/images/outlinesave-guide/opened-account-card.webp" alt="Open OutlineSave account card showing a lifetime license and its benefits" width="360" height="270" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;line-height:1.45;margin-top:.4rem">Opened account card, shown here with a lifetime license and the Chinese interface.</figcaption></figure></div>

<span id="feedback" aria-hidden="true"></span>

## 14. How do I report a problem or suggest a feature?

1. Click the OutlineSave icon in your browser toolbar and choose **Feedback** to report a problem or suggest a feature.
2. Tell us where you installed it (Chrome Web Store or Microsoft Edge Add-ons), your extension version and what happened.
3. Add a screenshot if you can. Leave your email if you’d like a reply.

The form includes your extension version. It doesn’t attach chats or screenshots automatically. You can also email [support@wisteriasoftware.uk](mailto:support@wisteriasoftware.uk).

<span id="manage-subscription" aria-hidden="true"></span>

## 15. How do I check my license expiry date or manage my subscription?

Click the **profile icon** at the top left of the outline. The card shows your license type and any expiry date. **Manage subscription** appears only for subscriptions, not lifetime purchases.

<span id="privacy" aria-hidden="true"></span>
<span id="8-Does-OutlineSave-upload-my-ChatGPT-conversations" aria-hidden="true"></span>

## Privacy and related guides

Outline, annotation and local export features don’t send chats to OutlineSave’s servers. Google Drive connects only to the account you authorize. See the [OutlineSave privacy notice](https://wisteriasoftware.uk/privacy.html).

- [Hide the toolbar and reduce on-page clutter](/Product-Docs/en/chatgpt-hide-toolbar-sidebar-low-distraction/)
- [OutlineSave product page](https://wisteriasoftware.uk/outlinesave)

*OutlineSave is developed by Wisteria Software.*
