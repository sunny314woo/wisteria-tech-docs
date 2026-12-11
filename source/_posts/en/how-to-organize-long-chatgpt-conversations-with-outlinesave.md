---
title: "How to Organize Long ChatGPT Conversations with OutlineSave"
date: 2026-09-17 18:05:00
updated: 2026-12-11 23:01:00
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

**OutlineSave is a Chrome and Edge extension for long ChatGPT conversations.** Use it to find earlier prompts and answers, then save a copy of the conversation to your device.

<figure data-guide-demo style="margin:1rem auto;text-align:center;width:min(100%,700px)"><video id="guide-jump-demo" muted playsinline tabindex="0" role="button" preload="none" width="1424" height="854" poster="/images/outlinesave-guide/jump.webp" style="display:block;max-width:100%;height:auto;border-radius:8px" aria-label="Using the two-level OutlineSave outline to jump to an earlier ChatGPT reply"><source src="/images/outlinesave-guide/jump.mp4" type="video/mp4"></video><a href="/images/outlinesave-guide/jump.mp4" data-guide-video-fallback hidden>Open the video</a><noscript><a href="/images/outlinesave-guide/jump.mp4">Open video</a></noscript></figure>

<style>.guide-install{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:9px 12px;margin:1rem 0 1.4rem}.prose a.guide-store{display:inline-flex;align-items:center;gap:9px;min-height:49px;padding:9px 16px;border:1px solid #d6cbe7;border-radius:10px;background:#fff;color:#39284e;font-weight:700;text-decoration:none}.prose a.guide-store:hover{background:#f6f0ff;color:#39284e}.prose .guide-store img{display:block;flex:none;width:24px;height:24px;margin:0;box-shadow:none}.prose [data-guide-demo] video:focus-visible{outline:2px solid #7848c0;outline-offset:3px}@media(max-width:520px){.prose a.guide-store{padding:8px 10px;font-size:1rem}}</style>
<div class="guide-install"><a class="guide-store" href="https://chromewebstore.google.com/detail/chatgpt-outline/opbngifmlnoahbhjhgmngkggedlofddj"><img src="/images/outlinesave-guide/browser-chrome.svg" alt="" width="24" height="24"><span>Add to Chrome</span></a><a class="guide-store" href="https://microsoftedge.microsoft.com/addons/detail/dnnblbfpllomikclkagegpjlobjjbihe"><img src="/images/outlinesave-guide/browser-edge.svg" alt="" width="24" height="24"><span>Add to Edge</span></a></div>

<script defer src="/images/outlinesave-guide/guide-demo.js"></script>

**Quick start**: Open an existing AI chat, such as a ChatGPT conversation, and look for the floating toolbar on the right.

**Supported platforms:** ChatGPT · Gemini · Claude · DeepSeek.

<span id="getting-started" aria-hidden="true"></span>
<span id="FAQ" aria-hidden="true"></span>
<span id="1-Open-an-existing-ChatGPT-conversation" aria-hidden="true"></span>
<span id="7-If-the-OutlineSave-toolbar-disappears-check-its-current-state" aria-hidden="true"></span>

## 1. How do I open the outline?

Find the OutlineSave dot or floating toolbar along the edge of the chat page.

- **If you see the dot:** Hover over it; you don’t need to drag. In Flexible mode, the outline opens on hover. If the quick buttons appear first, click the **outline icon**.
- **If you see the floating toolbar:** Click the **outline icon**. In Fixed mode, hover alone won’t open the sidebar.
- **If you see neither:** Click the OutlineSave icon next to your browser’s address bar. If it isn’t pinned, open the browser’s puzzle-piece menu and select OutlineSave. Make sure **Floating toolbar** is on, then return to the chat. Refresh the chat if needed.

The floating toolbar opens the outline and lets you jump to the previous or next prompt. If it covers a site’s own sidebar, as it may on DeepSeek, click the last button to collapse it to a dot. To hide it entirely, turn off **Floating toolbar** in the extension menu next to the address bar. Turn it back on from the same menu.

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 24px;margin:1.1rem 0"><figure style="margin:1.05rem auto;text-align:center;width:min(100%,55px);margin:0 0 0 0;flex:none"><a href="/images/outlinesave-guide/toolbar-dots.webp" style="border:0"><img src="/images/outlinesave-guide/toolbar-dots.webp" width="104" height="692" loading="lazy" decoding="async" alt="The OutlineSave edge dot and floating toolbar, with buttons for Outline, Previous, Next, Search, Export and Collapse" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a></figure><div style="flex:0 1 310px;min-width:0"><strong>Toolbar buttons, top to bottom</strong><ul style="list-style:none;margin:.5rem 0;padding-left:0"><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5h11M9 12h11M9 19h11M4 5h.01M4 12h.01M4 19h.01"/></svg><strong>Outline</strong>: Open the two-level outline.</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21V4m-7 7 7-7 7 7"/></svg><strong>Previous (K)</strong>: Jump to the previous prompt.</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7"/></svg><strong>Next (J)</strong>: Jump to the next prompt.</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 6 5 5"/></svg><strong>Search</strong>: Find prompts or headings in answers.</li><li style="margin:.22em 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/></svg><strong>Export</strong>: Choose a download format.</li><li style="margin:.22em 0"><strong>Last button</strong>: Collapse the toolbar to a dot.</li></ul></div></div>

<span id="toolbar-modes" aria-hidden="true"></span>

## 2. How do I switch between Flexible and Fixed modes?

Open the outline and click the **pin** at the top. Pinned means Fixed; unpinned means Flexible.

- **Fixed:** The sidebar stays open when you move away. Click the close button or press **Esc** to close it.
- **Flexible:** Move away from the outline and its control area, and the sidebar closes after about two seconds. Hover over the dot or the toolbar area on the side where it’s docked to open it again.

The pin controls whether the sidebar stays open. It doesn’t add bookmarks or clear the outline.

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 24px;margin:1.1rem 0"><figure style="margin:1.05rem auto;text-align:center;width:min(100%,390px);margin:0;flex:0 1 390px"><a href="/images/outlinesave-guide/outline-real.webp" style="border:0"><img src="/images/outlinesave-guide/outline-real.webp" width="540" height="290" loading="lazy" decoding="async" alt="The purple pin and close button at the top of the outline" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a></figure><p style="flex:0 1 230px;margin:0">At the top of the outline, a <strong>purple pin</strong> means Fixed mode is on. Click <strong>×</strong> to close the sidebar.</p></div>

<span id="outline-loading" aria-hidden="true"></span>
<span id="2-Turn-the-conversation-into-a-navigable-outline" aria-hidden="true"></span>
<span id="What-happens-in-very-long-ChatGPT-conversations" aria-hidden="true"></span>
<span id="Does-OutlineSave-work-if-ChatGPT-changes-its-interface" aria-hidden="true"></span>

## 3. Why is my ChatGPT outline incomplete? How can I tell when it’s ready?

**Seeing the first few entries doesn’t mean the outline is complete.** Wait for the loading message to disappear and check that there’s no **Continue loading** button or error. There’s no need to scroll to the top of the chat to check.

- **Dark entries:** The matching text is already loaded. **Gray entries:** The extension has found the entry but the text hasn’t loaded yet, so jumping there can take a moment.
- **New prompts:** They appear at the bottom of the outline. Headings from the answer are added once the response is generated. If new entries don’t appear, first turn off the bookmark filter.

If it’s **ChatGPT’s own sidebar** that’s missing or incomplete, see [what to do when the ChatGPT outline is incomplete](/Product-Docs/en/faq-chatgpt-outline-incomplete-long-conversation/).

<span id="outline-jump" aria-hidden="true"></span>
<span id="What-is-the-best-way-to-find-an-old-answer-in-a-long-ChatGPT-conversation" aria-hidden="true"></span>
<span id="A-good-first-workflow-to-try" aria-hidden="true"></span>

## 4. How do I navigate a long ChatGPT chat and jump back to an answer?

- **Jump to a prompt:** Click it in the first level of the outline to return to that exchange.
- **Jump to a section of an answer:** Click the small **triangle** next to the entry, then select a heading. Use the **plus button** at the top to expand headings across entries. Answers without recognizable headings won’t have a second level.
- **Jump much farther back:** If the entry isn’t ready, wait for the outline to finish loading. If you see a status message while jumping, let the extension find the original text before selecting another entry.

<span id="outline-search" aria-hidden="true"></span>
<span id="5-Search-and-filter-before-scrolling" aria-hidden="true"></span>

## 5. How do I search the outline for a keyword?

Click the **magnifying glass** at the top of the outline, type a keyword and select a result to jump there.

**What does it search?** Prompts and headings from answers in the current conversation, not the full message text. If an older result isn’t loaded yet, let the extension finish locating it. You don’t need to switch to ChatGPT’s search yourself.

<span id="annotations" aria-hidden="true"></span>
<span id="4-Highlight-underline-and-add-notes-to-important-text" aria-hidden="true"></span>

## 6. How do I underline, highlight or add a note?

**Turn on the selection toolbar first.** Click the OutlineSave icon next to the browser’s address bar and switch on **Selection toolbar**. Then return to the chat and select some text.

- **Underline or highlight:** Click the button for the style you want, then pick a color.
- **Add a note:** Click the purple speech-bubble icon, type your note, and press **Enter** to save it.

If the toolbar doesn’t appear, check that the switch is on and try selecting ordinary text in the message.

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 26px;margin:1.1rem 0"><figure style="margin:0;text-align:center;flex:0 0 115px"><img src="/images/outlinesave-guide/note-button.webp" alt="The purple speech-bubble note button in the selection toolbar" width="70" height="59" loading="lazy" style="width:70px;height:auto;margin:auto"><figcaption style="font-size:.92em;margin-top:.35rem">1. Click the note button</figcaption></figure><figure style="margin:0;text-align:center;flex:0 1 286px"><a href="/images/outlinesave-guide/note.webp" style="border:0"><img src="/images/outlinesave-guide/note.webp" alt="The note field, with “Enter saves” shown below" width="286" height="170" loading="lazy" style="max-width:100%;height:auto;margin:auto"></a><figcaption style="font-size:.92em;margin-top:.35rem">2. Type your note and press Enter</figcaption></figure></div>

<span id="copy-formulas" aria-hidden="true"></span>

## 7. How do I copy a math formula or Markdown?

With **Selection toolbar** on:

- **Copy a formula:** Select the whole formula, then click **TeX** to copy it as LaTeX.
- **Copy Markdown:** Select what you want to copy, then click **MD**.

If **TeX** doesn’t appear, try selecting the complete formula. The button only shows when the extension recognizes a formula.

<figure style="margin:1.05rem auto;text-align:center;width:min(100%,470px);"><a href="/images/outlinesave-guide/copy-buttons.webp" style="border:0"><img src="/images/outlinesave-guide/copy-buttons.webp" width="136" height="55" loading="lazy" decoding="async" alt="The MD and TeX buttons on the selection toolbar" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">MD copies Markdown; TeX copies recognized formulas.</figcaption></figure>

<span id="add-bookmarks" aria-hidden="true"></span>
<span id="3-Use-the-outline-as-a-map-and-bookmarks-as-your-memory" aria-hidden="true"></span>
<span id="Is-OutlineSave-only-useful-for-very-long-chats" aria-hidden="true"></span>

## 8. How do I bookmark a prompt or a heading in an answer?

- **Bookmark an exchange:** Click the **bookmark icon** on the far right of the prompt.
- **Bookmark a section:** Click the triangle to show the answer’s headings, then click the **star** next to the heading you want. You don’t need to bookmark the whole exchange first.

The first click marks the entry in purple, meaning it hasn’t been assigned a color. Click the marked icon again to choose red, yellow or green, or to remove the bookmark.

<figure style="margin:1.05rem auto;text-align:center;width:min(100%,320px);"><a href="/images/outlinesave-guide/bookmarks.webp" style="border:0"><img src="/images/outlinesave-guide/bookmarks.webp" width="505" height="142" loading="lazy" decoding="async" alt="The colored bookmarks and color picker next to outline entries" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">Click the bookmark beside a prompt or the star beside a heading in an answer.</figcaption></figure>

<span id="bookmark-filter" aria-hidden="true"></span>

## 9. How do I filter bookmarks by color or show the whole conversation again?

Click the **bookmark icon at the top** of the outline to open the filter.

- **All bookmarks** (the hollow icon): Show every bookmarked entry, regardless of color.
- **Red, yellow or green:** Show only bookmarks of that color.
- **Uncategorized:** Show bookmarks that haven’t been assigned a color.
- **Click the current filter again:** Turn filtering off and show all entries, including unbookmarked ones. This doesn’t delete your bookmarks.

**All bookmarks** and the **full outline** aren’t the same. Turn off the filter to see the full outline.

<p style="margin:1rem 0 0"><svg width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-.16em;margin-right:.35rem" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4z"/></svg><strong>Bookmark or filter</strong>: Use the icon next to an entry to bookmark it. Use the top icon to filter.</p>

<span id="export" aria-hidden="true"></span>
<span id="6-Export-ChatGPT-to-Markdown-or-searchable-offline-HTML" aria-hidden="true"></span>
<span id="Choose-Markdown-when-you-want-to-edit-or-reuse-the-text" aria-hidden="true"></span>
<span id="Choose-offline-HTML-when-you-want-a-browsable-knowledge-page" aria-hidden="true"></span>
<span id="Can-I-export-only-bookmarked-ChatGPT-answers" aria-hidden="true"></span>
<span id="Can-I-save-a-ChatGPT-conversation-for-offline-use" aria-hidden="true"></span>

## 10. How do I export a ChatGPT chat? Can I export just the bookmarked parts?

Click the **download icon** on the floating toolbar or at the top of the outline, then choose a format:

| Format | When to use it |
| --- | --- |
| HTML | Open it in a browser for offline reading, with a clickable outline, search and annotations. |
| PDF | Keep a fixed layout for reading, printing or sharing. |
| Markdown | Edit the text in a notes app or editor. No interactive outline. |
| JSON | Keep structured data. No interactive outline. |

Choose **Full conversation** to save everything. To save just the parts you marked, select **All bookmarks** or a color, then explicitly choose the bookmark scope when exporting to **HTML or PDF**. A filter alone doesn’t change every export. If you bookmarked a heading in an answer, the export keeps the whole exchange for context.

For a long chat, keep the page open until the download starts.

<figure style="margin:1.05rem auto;text-align:center;width:min(100%,290px);"><a href="/images/outlinesave-guide/export-menu.webp" style="border:0"><img src="/images/outlinesave-guide/export-menu.webp" width="436" height="478" loading="lazy" decoding="async" alt="The outline download menu showing Markdown, JSON, PDF, HTML and Google Drive" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">Click the download icon, then choose a format or a destination.</figcaption></figure>

[Open a sample offline HTML export ↗](https://wisteriasoftware.uk/demo)

<span id="backup-restore" aria-hidden="true"></span>

## 11. How do I back up and restore bookmarks or highlights?

Click the OutlineSave icon next to the browser’s address bar and open **Backup & restore**.

- **Local backup:** Download a backup file to your device. Before changing computers or browsers, or reinstalling the extension, make sure the file has downloaded.
- **Google Drive backup:** Authorize the extension to use your own Google Drive, then click **Back up now** or turn on **Automatic backup**. Files are saved to your Drive, not to an OutlineSave server. If you don’t use Google Drive, you can still download backup files manually. Local backups can’t be scheduled.
- **Restore:** Return to **Backup & restore** and pick a local backup file, or connect the same Google Drive account and restore a cloud backup manually. If there’s a conflict, the local version is kept by default.

Backups contain **ChatGPT annotations**: bookmarks, colors, highlights, underlines and notes. They **don’t include the chat itself or your activation code**. To save a conversation to your Drive, select **Google Drive** from the download menu if that option is available. That’s a chat export, not an automatic annotation backup.

<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:16px 24px;margin:1.1rem 0;align-items:flex-start"><figure style="margin:1.05rem auto;text-align:center;width:min(100%,285px);flex:1 1 230px;margin:0"><a href="/images/outlinesave-guide/backup-local.webp" style="border:0"><img src="/images/outlinesave-guide/backup-local.webp" width="628" height="1053" loading="lazy" decoding="async" alt="Backup &amp; restore, showing local download and import options and the automatic backup switch" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">Local backup and automatic backup options</figcaption></figure><figure style="margin:1.05rem auto;text-align:center;width:min(100%,285px);flex:1 1 230px;margin:0"><a href="/images/outlinesave-guide/backup-restore.webp" style="border:0"><img src="/images/outlinesave-guide/backup-restore.webp" width="642" height="1147" loading="lazy" decoding="async" alt="Google Drive backup files, each with a Restore button" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;text-align:center;line-height:1.45;margin-top:.45rem">Select a cloud backup to restore it manually</figcaption></figure></div>

<span id="activation" aria-hidden="true"></span>

## 12. How do I activate Pro?

1. Find the activation code in the email OutlineSave sent to the address you used at checkout. Check spam if you don’t see it.
2. Click the OutlineSave icon next to the address bar, then choose the activation option at the top.
3. Paste the code as shown in the email, submit it and check that **Pro** appears.

**Changing computers or browsers, or reinstalling?** Use the same code again. You don’t need to repurchase. Chrome and Edge count as separate browser installations, even on the same computer. If all slots are taken, the least recently used installation is released automatically. No manual removal is needed. Don’t post activation codes in public comments.

<span id="version" aria-hidden="true"></span>

## 13. How do I check my extension version and license status?

**Check the version and license status.** Click the OutlineSave icon next to the browser’s address bar. The version is under the product name; the license badge is on the right.

<figure style="margin:.6rem auto;text-align:center;width:min(100%,475px);"><a href="/images/outlinesave-guide/popup-version-strip.webp" style="border:0"><img src="/images/outlinesave-guide/popup-version-strip.webp" alt="OutlineSave pop-up header showing v3.13.81 and Pro 1-Year" width="668" height="94" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;line-height:1.45;margin-top:.4rem">Browser pop-up header: version on the left and license status on the right.</figcaption></figure>

**See your license details.** Open the outline in a chat and click the avatar at the far left of the outline toolbar. The card shows the license type and, where applicable, when it expires.

<div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:center;gap:12px 22px;margin:1rem 0"><figure style="margin:.6rem auto;text-align:center;width:min(100%,360px);margin:0;flex:0 1 360px;"><a href="/images/outlinesave-guide/outline-avatar-strip.webp" style="border:0"><img src="/images/outlinesave-guide/outline-avatar-strip.webp" alt="OutlineSave toolbar with the avatar icon at the far left" width="540" height="99" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;line-height:1.45;margin-top:.4rem">Click the avatar at the far left of the outline toolbar.</figcaption></figure><figure style="margin:.6rem auto;text-align:center;width:min(100%,300px);margin:0;flex:0 1 300px;"><a href="/images/outlinesave-guide/opened-account-card.webp" style="border:0"><img src="/images/outlinesave-guide/opened-account-card.webp" alt="Open OutlineSave account card showing a lifetime license and its benefits" width="360" height="270" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px"></a><figcaption style="font-size:.92em;line-height:1.45;margin-top:.4rem">Opened account card, shown here with a lifetime license and the Chinese interface.</figcaption></figure></div>

<span id="feedback" aria-hidden="true"></span>

## 14. How do I report a problem or suggest a feature?

1. Click the OutlineSave icon next to the browser’s address bar, then click **Feedback** at the bottom.
2. Tell us which platform you were on, what you clicked and what happened. If you send a screenshot, hide private details and your activation code first.
3. Include your email address if you’d like a reply. The developer usually responds within about one business day.

The feedback form includes your extension version. It doesn’t automatically attach your chat or a screenshot. You can also email [support@wisteriasoftware.uk](mailto:support@wisteriasoftware.uk).

<span id="manage-subscription" aria-hidden="true"></span>

## 15. How do I check my license expiry date or manage my subscription?

Open the in-page outline and click the **profile icon** at the top left. The account card shows:

- **License type and expiration:** If your license expires, the card shows the expiry date.
- **Manage subscription:** Click it if you have a subscription. A lifetime purchase isn’t a subscription, so it doesn’t show this option.

<span id="privacy" aria-hidden="true"></span>
<span id="8-Does-OutlineSave-upload-my-ChatGPT-conversations" aria-hidden="true"></span>

## Privacy and related guides

Using the outline, annotations or local exports doesn’t send your chat text to OutlineSave’s servers. If you choose Google Drive, the extension connects only to the account you authorize. See the [OutlineSave privacy notice](https://wisteriasoftware.uk/privacy.html) for details.

- [Hide the toolbar and reduce on-page clutter](/Product-Docs/en/chatgpt-hide-toolbar-sidebar-low-distraction/): Toolbar, keyboard shortcuts and sidebar size.
- [OutlineSave product page](https://wisteriasoftware.uk/outlinesave): Features, demos and installation links.

*OutlineSave is developed by Wisteria Software.*
