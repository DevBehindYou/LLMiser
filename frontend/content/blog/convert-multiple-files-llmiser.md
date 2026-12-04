---
title: "How to Convert Multiple Files With LLMiser"
slug: "convert-multiple-files-llmiser"
description: "LLMiser batch conversion step by step: check limits, add up to 20 files, convert and inspect results, and recover rejected, failed or download-error rows."
excerpt: "A batch queue holds up to 20 files, and each admitted item converts on its own. Here's how to run the happy path first and handle pre-admission skips, failed jobs or download retries."
date: "2026-12-04"
author: "DevBehindYou"
category: "GUIDE"
tags: ["LLMiser", "Batch conversion", "Markdown", "Document conversion", "Workflow"]
primaryKeyword: "LLMiser batch conversion"
secondaryKeywords: ["convert multiple files to Markdown", "batch document conversion"]
banner: "/blog/convert-multiple-files-llmiser/banner.svg"
bannerAlt: "LLMiser banner reading One batch, many outcomes. A queue of six files on a paper card, five marked done and one marked with an error and a retry link."
featured: false
draft: false
---

**TL;DR:** LLMiser queues up to 20 files per batch. Pick valid files, add them, run Convert all and inspect each result. When batch admission succeeds (including rolling quota checks when active), every admitted file converts as its own job, so one file failure doesn't stop the rest. Replace pre-admission skips, click retry on failed conversions or click Retry download on output fetch errors.

Converting the clean files first takes seconds. Knowing why the UI splits admission checks from per-file job retries prevents redoing work you already finished.

This guide explains **LLMiser batch conversion** from repository code (`HEAD`) and local checks. We tested the queue planner directly (`planAddFiles` on 27 entries) and ran LLMiser's local converters on six synthetic files individually. `HEAD` React and viewmodel code supplied the concurrency, Storage and job-state details.

## 1. Choose supported files and check limits

Pick valid files within the limits (`20` files max, `15 MB` per document or ZIP, `10 MB` per image), add them, select a desktop profile and press Convert all. Every admitted item becomes its own Markdown result.

Separately from the 20-file queue cap, the service also supports an optional rolling 24-hour allowance (`20` top-level files per window in server config, disabled on live checks on 4 December 2026). When that rolling allowance is active, a remaining counter displays above the workspace and batch admission checks apply before files run.

Supported documents are PDF, DOCX, PPTX, XLSX, XLS, EPUB, HTML, CSV, TSV, JSON, XML, TXT and Markdown. Images can be PNG, JPG, WebP, TIFF, BMP or GIF. A ZIP of a project or folder is one file in the queue and becomes one combined result.

Older Office formats like .doc and .ppt aren't supported. Save them as .docx or .pptx first. Empty files are rejected too, and so are files whose content doesn't match their extension, though that last check happens on the server.

![A six-step flow: choose supported files, add them by picker or drag-and-drop, pick a profile and press Convert all, read each file's status, review and download results, handle failures by retry or remove.](/blog/convert-multiple-files-llmiser/batch-flow.svg "The batch workflow, step by step. Illustration.")

## 2. Add files through the picker or drag-and-drop

Drop files onto the converter or choose them with the file picker. LLMiser checks each file as it joins the queue, adds the ones that pass and tells you how many it skipped and why.

We tested the queue code with 27 files at once. It added 20. It rejected four: a .doc file, an empty text file, a 16 MB PDF and an 11 MB photo. It skipped one file whose name was already in the queue, and two more because the queue was full.

![What the queue code did with 27 selected files: 20 added, four rejected with their reasons (unsupported .doc, empty file, PDF over 15 MB, image over 10 MB), one duplicate name skipped, two over the 20-file limit.](/blog/convert-multiple-files-llmiser/queue-intake.svg "Local run of LLMiser's queue code with 27 file entries, 8 November 2026. No files were uploaded.")

The notice summarized it in one line: four files skipped as unsupported or too large, one already in the queue, two over the limit. It didn't name the four files or say that one was simply empty. Compare the queue with your selection whenever a notice appears.

## 3. Choose a profile and start conversion

On desktop, once files are in the queue, choose an output profile and press Convert all. Mobile uses Standard without a selector. As the queue runs, LLMiser converts two files at a time in order.

The four profiles are Standard, Clean, Compact and RAG-ready. Standard keeps a source note under the title, Clean removes it and extra blank lines, Compact strips blank lines and triple hyphens, and RAG-ready adds a chunk marker before each `##` heading.

Set your profile before pressing Convert all. In `HEAD` `useConverterViewModel`, `convertAll` awaits `reserveItems(queue)` before workers begin. When rolling quotas are active, an admission error stops the batch upfront and locks the chosen profile, whereas unmetered workers read the active profile when starting (`CONCURRENCY = 2`).

## 4. Read each file's outcome

Watch each row, not the batch as a whole. Every file ends as done or failed on its own, and a failed row keeps its error message so you can see what went wrong.

Once admitted to workers, every file ends as done or failed independently, keeping its inline status and error message in its row.

To isolate per-file format behavior locally, we ran our six synthetic files individually through LLMiser's converters. `refund-policy.docx`, `q3-review.pptx`, `quoted.csv`, `invoice-clean.png` and `invoice-tool-sharing.zip` converted cleanly, while text renamed `mislabeled-report.pdf` failed with `"File content does not match the .pdf extension"`. Those outputs are verified locally, while `CONCURRENCY = 2` workers, Storage uploads and polling come from `HEAD` code reading rather than a browser run.

![A table of the six-file batch: refund-policy.docx done, q3-review.pptx done, quoted.csv done, invoice-clean.png done through text recognition, invoice-tool-sharing.zip done as one combined result, mislabeled-report.pdf failed because its content didn't match the extension.](/blog/convert-multiple-files-llmiser/batch-outcomes.svg "Local converter runs on six synthetic files (executed individually), 8 November 2026.")

Different files take different routes. Documents are read directly, images go through text recognition and ZIPs are unpacked into one combined result with a project index. A long scan can take noticeably longer than a short text file in the same batch.

## 5. Review and download results

Open each result before you use it. Every converted file becomes its own Markdown document in the reader, so you can check, edit and export them one at a time or together.

Select a file in the list to show its result. Copy and the .md download act on the result you're viewing, while the .zip download packs every result in the batch. A ZIP you uploaded comes back as one combined document for the whole project.

Editing, previews and the difference between the converted original and your edits have their own details. For this guide, the rule is simple: read each result before it goes into a prompt, because a file can convert successfully and still need fixes.

## 6. Handle failures without assuming all succeeded

Count the done rows before you move on. A batch that finished isn't a batch that succeeded, and LLMiser lets you retry or remove a failed file without converting the others again.

Count the done rows before moving on. Match the recovery step to where the failure happened.

- **Rejected at selection or batch admission:** Replace unsupported formats (such as `.doc`), split files above `15 MB` (`10 MB` for images), drop duplicate filenames or remove queue overflow past `20` items (or wait for rolling quota headroom when enabled).
- **Admitted job failed conversion:** Read the inline error text in the failed row, fix the cause (for instance an extension mismatch) and click `retry` to rerun that single file.
- **Converted on the server, download failed:** Click `Retry download` on the row to fetch the completed output without reconverting the file.

![A decision diagram. Start: the batch has finished. Question: is every file marked done? Yes: review each result. No: read the failed row's message. Then fix and retry, or remove the file.](/blog/convert-multiple-files-llmiser/failure-decision.svg "Treat each failed row on its own. Illustration.")

If a file can't be fixed, remove it so the batch's results match what you actually have. Uploaded files are kept for 48 hours by default, as the [privacy policy](/privacy) explains, so convert what you need and keep your own copies.

For a quick overview of what LLMiser does and doesn't do, see the [use cases page](/usecase).

## Frequently Asked Questions

### How many files can I convert at once with LLMiser?

Up to 20 files per batch. Documents and ZIP files can be up to 15 MB each, and images up to 10 MB. Files over the limits, empty files and unsupported formats are skipped when you add them.

### Can one failed file stop other files in the batch?

Before workers start, a batch-level admission error (`reserveItems(queue)` when rolling guest quotas reject the batch) stops that Convert all attempt. Once files are admitted to workers, each converts independently, so an individual failure like an extension mismatch doesn't break already-running siblings.

### Can I use different profiles for different files?

Sometimes. You can convert one subset, switch the desktop profile and convert the remaining items. Within an unmetered run, changing partway affects files not yet started, while quota-enabled batches lock the profile chosen at Convert all. Mobile uses Standard.

### Why were some of my files not added?

They were unsupported, empty, too large (`> 15 MB` document/ZIP or `> 10 MB` image), already in the queue by name or past the 20-file queue cap. The summary notice prints counts rather than listing every skipped filename, so compare the queue list against your selection.

### Do I get one Markdown file per document?

Yes. Each queued item produces its own result in the reader. A ZIP counts as one queued item and returns one combined Markdown result alongside its index and manifest, while `.zip` export packs all results in your current batch.

### What is the difference between `retry` and `Retry download`?

`retry` re-uploads and reconverts an admitted file whose conversion failed, leaving `done` siblings alone. `Retry download` only re-fetches output for a job that already completed on the server before the browser download timed out or failed.

Ready to try it? [Open the converter](/) and test a small clean batch first.
