---
title: "How to Read LLMiser's ZIP Index and Manifest"
slug: "llmiser-zip-index-manifest"
description: "Read the LLMiser ZIP manifest and project index: how outputs map to files, when Skipped and failed appears, safe inventory sharing and reconciling missing paths."
excerpt: "A converted ZIP returns three kinds of output, and the index and manifest show what reached the Markdown. Learn how to trace entries, reconcile gaps and review metadata before sharing."
date: "2026-12-04"
author: "DevBehindYou"
category: "GUIDE"
tags: ["LLMiser", "ZIP to Markdown", "Project index", "Manifest", "Codebase"]
primaryKeyword: "LLMiser ZIP manifest"
secondaryKeywords: ["project index", "ZIP conversion results"]
banner: "/blog/llmiser-zip-index-manifest/banner.svg"
bannerAlt: "LLMiser banner reading Every file, accounted for. A ZIP on a paper card fans out into three outputs: combined Markdown, PROJECT_INDEX.md and manifest.json, with the index showing converted and skipped counts."
featured: false
draft: false
---

**TL;DR:** When LLMiser converts a ZIP, it returns combined Markdown, a project index and a manifest. The index lists every file with its status and the reason anything was skipped. The manifest holds the same inventory as data. Read them to confirm what reached the Markdown, and what didn't, before you use it.

A ZIP conversion gives you one long Markdown document, and that's the part most people read. The two smaller files are where the useful truth lives: they say what was converted, what was left out and why.

This guide explains how to read the **LLMiser ZIP manifest** and project index, using a synthetic archive built to trip every rule. It had duplicates, a nested ZIP, images, a symbolic link, an unsafe path and a credentials file. We converted it with LLMiser's own archive and text recognition code.

## 1. Identify the returned artifacts

A converted ZIP produces three kinds of output: combined Markdown, PROJECT_INDEX.md and manifest.json. The reader shows the combined text, while "Original output files" lists every generated file for download.

Under "Original output files," a single-part conversion writes `<archive-name>.md`, `PROJECT_INDEX.md` and `manifest.json`. Archives above 4 MB split the combined text into numbered files like `<archive-name>-part-001.md`. While the physical file count grows, the three output kinds stay the same. [PROJECT_INDEX.md](https://github.com/DevBehindYou/LLMiser/blob/3e54562/backendZ/app/archive.py) formats that inventory for humans, and the manifest exports it as JSON with no file contents.

![Three cards. Combined Markdown: every converted file under a heading with its path, split into parts above 4 MB. PROJECT_INDEX.md: summary counts, a folder tree, a results table and a skipped-and-failed table. manifest.json: the same inventory as data, with no file contents.](/blog/llmiser-zip-index-manifest/three-outputs.svg "What a converted ZIP returns. Based on LLMiser's archive code.")

The original output files are the conversion as it came from the service. If you edit the Markdown in the reader, use the .md or .zip export to save your edits, since the originals don't include them.

## 2. Read paths in the project index

Use full paths, not file names, to trace entries in PROJECT_INDEX.md. Clean archives emit three sections (`Summary`, `Tree`, `Results`), while archives with omitted items add `Skipped and failed` as a fourth.

In `Results` (`Path`, `Type`, `Status`, `Engine`), both `docs-bundle/docs/config.txt` and `docs-bundle/src/config.txt` show `Converted`. Nested `archive/old.zip/notes.txt` keeps the outer ZIP in its `Path`. When every entry converts, as in our three-file clean archive check (`out-clean`), `PROJECT_INDEX.md` ends after `Results`. When skipped or failed rows exist, as in `docs-bundle.zip`, `Skipped and failed` (`Path`, `Reason`) lists `(unsafe) ../escape.txt` and `readme.md (duplicate)` with their `Reason`.

![An excerpt of the project index for the test archive. Summary: 16 files found, 9 converted, 2 images read with text recognition, 7 skipped, 0 failed. Results rows show docs and src config files converted, an unsafe path and a duplicate readme skipped.](/blog/llmiser-zip-index-manifest/index-excerpt.svg "Excerpt of PROJECT_INDEX.md from a local run of LLMiser's archive code, 8 November 2026.")

## 3. Inspect actual manifest fields

The manifest holds `job_id`, `source`, `limits` and one entry record per path under `nodes`. Like the index, it omits file contents while still recording project names, paths and identifiers.

Trace one converted file and one skipped duplicate side by side using those exact keys.

| Entry `path` | `node_type` | `classification` | `status` | `engine` | `skip_reason` |
| --- | --- | --- | --- | --- | --- |
| `docs-bundle/docs/config.txt` | `TEXT_FILE` | `DIRECT_TEXT` | `DONE` | `direct` | `null` |
| `docs-bundle/readme.md (duplicate)` | `ARCHIVE_ENTRY` | `UNSUPPORTED` | `SKIPPED` | `null` | `duplicate path` |

Top-level metadata uses `source` (`filename`, `bytes`, `entries`) and `limits` (`max_entries`, `max_uncompressed_bytes`, `max_entry_bytes`, `max_depth`, `max_ocr_images`), plus `depth`, `size`, `language` and `node_id` on each node record. Here is a sanitized excerpt from `docs-bundle.zip`:

```json
{
  "job_id": null,
  "source": { "filename": "docs-bundle.zip", "bytes": 44380, "entries": 16 },
  "nodes": [
    {
      "path": "docs-bundle/docs/config.txt",
      "depth": 0,
      "size": 41,
      "node_type": "TEXT_FILE",
      "classification": "DIRECT_TEXT",
      "status": "DONE",
      "engine": "direct",
      "skip_reason": null,
      "language": null,
      "node_id": "2c846b8e-..."
    }
  ]
}
```

![A manifest record for docs/config.txt with its fields: path, depth 0, size 41, node type TEXT_FILE, classification DIRECT_TEXT, status DONE, engine direct, skip reason null, language null and a node ID. Below, the skip reason field for the duplicate readme reads duplicate path.](/blog/llmiser-zip-index-manifest/manifest-record.svg "Fields from manifest.json, local run on a synthetic archive, 8 November 2026.")

Status is `DONE`, `SKIPPED` or `FAILED`, and `skip_reason` matches the wording in the index. While the manifest omits file contents, review filenames, paths and identifiers before sharing it. Paths and job IDs can still expose project names.

## 4. Account for expected and omitted files

Check that the numbers add up and that every file you expected is in the results. The summary's converted, skipped and failed counts should total the files found, and the skipped table names the reason for every gap.

Our archive held 14 entries, but the index found 16, because it also counted the two files inside the nested ZIP. Nine were converted, seven skipped and none failed, which adds up to 16. The skipped table gave a reason for each of the seven.

Those reasons were an unsafe path, a credentials file, a nested ZIP too deep, a binary file, a dependency folder, a duplicate path and a symbolic link. All seven were intentional exclusions. Removing that kind of content before you upload, on a separate sharing copy, is safer than relying on these rules.

## 5. Investigate partial results

A file can count as converted and still bring little or nothing useful. Check images, duplicates and nested archives individually, because the summary counts them in ways that are easy to misread.

The summary counted our blank photo inside the two recognized-image entries, even though its combined Markdown section returned only `_No text detected in this image._`. Compare the exact summary block written in `PROJECT_INDEX.md`.

```markdown
- Files found: 16
- Converted: 9
- Text recognized in images: 2
- Skipped: 7
- Failed: 0
```

Seeing `2` recognized images in the summary looked better than the extracted result.

The duplicate is the other trap. `readme.md` was skipped because `README.md` already existed, and the check ignores letter case. Its content was different, an older readme, and none of it reached the Markdown. On case-sensitive systems these are two real files, so rename one before zipping if both matter.

![A decision diagram. Start: a file you expected is missing from the Markdown. Question: is it in the skipped table? Yes: read the reason, then rename, move or unzip it if you need it. No: check the tree for its path and the results for a failed status.](/blog/llmiser-zip-index-manifest/missing-file-decision.svg "Every missing file is either skipped with a reason or failed with a status. Illustration.")

Nested archives open only one level deep. Our `old.zip` was opened, but the `deeper.zip` inside it was skipped as "nested archive too deep." Unzip deeper archives before uploading if their contents matter.

## 6. Select context for the next task

Use the index to choose what to send next, not to send everything. Pick the paths your question needs, copy those sections of the combined Markdown and leave the rest out.

Each converted file starts with a level-two heading naming its backticked path right before its extracted body, which makes sections easy to locate and trim in the reader.

```markdown
## `docs-bundle/docs/config.txt`

Set retries to 5 for the batch importer.
```

A question about the batch importer needs `docs/config.txt` and maybe `src/config.txt`, not the whole bundle.

Keep the index nearby when you share part of a result. If someone asks whether a file was included, the index answers in one line. For what LLMiser does and doesn't change during conversion, see the [use cases page](/usecase).

## Frequently Asked Questions

### What is PROJECT_INDEX.md in an LLMiser ZIP result?

It's a readable report of the conversion: summary counts (`Files found`, `Converted`, `Text recognized in images`, `Skipped`, `Failed`), a folder tree and a `Results` table (`Engine`: `Direct`, `Converter`, `OCR`, `Archive`). When skipped or failed entries exist, it adds a fourth `Skipped and failed` table with reasons. It omits file contents.

### Does the manifest include my file contents?

No. manifest.json omits file contents, listing only paths, sizes, types, classifications, statuses, engines, skip reasons, languages and IDs, plus `source` and `limits`. Review filenames, paths and identifiers before sharing the manifest, since paths and project names can still expose sensitive details.

### Why does the index count more files than my ZIP had?

Files inside a nested ZIP are counted as entries too. In our test, 14 top-level entries plus two files inside a nested ZIP made 16. LLMiser opens nested ZIPs one level deep.

### Why was one of my files marked as a duplicate?

Two paths that differ only in letter case, like README.md and readme.md, count as the same path. Only the first is converted. Rename one before zipping if both files matter.

### Are images in a ZIP converted?

Yes. Images go through text recognition, up to 50 per archive. Check each image's section in the Markdown. An image with no readable text still counts as converted and shows "No text detected in this image."

### Where do I download the index and manifest?

In the reader, open "Original output files" under the result. Single-part archives list `<archive-name>.md`, `PROJECT_INDEX.md` and `manifest.json`, while multi-part archives split the Markdown into numbered `-part-001.md` files. Server copies are deleted after 48 hours by default.

Ready to see your own project's inventory? [Convert a ZIP with LLMiser](/) and open the index first.
