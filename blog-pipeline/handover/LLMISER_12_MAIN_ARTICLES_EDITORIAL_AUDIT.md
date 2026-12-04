# Editorial audit of LLMiser’s 12 main articles

**December 4, 2026 · Private revision handoff for the AI writing agent**

## Editorial decision

Keep all twelve titles and manuscripts. The strongest material shows a reader exactly where a plausible result goes wrong: an invoice loses its quantity column, a Word revision looks approved, and a ZIP index counts an image that yielded no text. These examples give readers a reason to choose these guides over a generic file-preparation checklist.

Make a targeted correction pass before promotion. Start with M10’s assurance that an inventory is safe to share, M08’s claim that Clean preserves code, M06’s instruction to count delimiters, and M01’s explanation of Git archives. Then fix the evidence language in M07 and the conclusion in M12. Each of those passages can give a reader the wrong answer even though the Markdown validates.

## Scope and confidence

I audited the revised working files in `LLMiser-main-articles-review/blog-pipeline/Blogs/`, including the uncommitted revisions. The editorial worktree is based on `252861a`. The application checkout inspected was `3e54562`. This distinction matters when reproducing claims. The writer’s pasted session log provided leads. Its reported reruns are attributed to that review.

- **Independently checked:** All 12 selected titles and slugs match. The app’s parser and validators accepted the frontmatter and figure references. All drafts are private. Each has one banner and four body illustrations. All 60 SVGs passed the app’s structural SVG checks. Stored private-check reports show zero errors on all 12. Structural checks do not establish small-screen legibility or factual accuracy.
- **Independently reproduced:** The Clean-profile whitespace change inside a code fence, RAG-ready’s distinction between H2 and H3, the difference between parsed CSV field counts and physical comma counts, and a ZIP-heading formatting issue in the blog dialog. I inspected the archive index generator, batch reservation flow, original-download UI, article metadata builder, fixture records, and selected primary sources.
- **Limits:** This review did not rerun every Office/OCR conversion, visually inspect every figure in both themes, or run a live six-file browser batch. Engagement and search observations are editorial assessments. Drafts have no public reader behavior, rankings, or AI-citation performance to measure. Keyword volume and difficulty remain unmeasured.

| ID | Revised manuscript | App word count¹ | First edit |
|---|---|---:|---|
| M01 | [7 Things to Remove Before Sharing a Codebase With AI](../../../LLMiser-main-articles-review/blog-pipeline/Blogs/prepare-codebase-for-ai/draft.md) | 1987 | Correct Git scope |
| M02 | [9 OCR Checks Before You Send Scanned Text to AI](../../../LLMiser-main-articles-review/blog-pipeline/Blogs/ocr-checks-before-ai/draft.md) | 1978 | Clarify date decision |
| M03 | [7 Excel Details to Check Before Sharing Data With AI](../../../LLMiser-main-articles-review/blog-pipeline/Blogs/excel-data-checks-for-ai/draft.md) | 1744 | Correct recovery advice |
| M04 | [6 Ways to Prepare Word Documents for AI](../../../LLMiser-main-articles-review/blog-pipeline/Blogs/prepare-word-documents-for-ai/draft.md) | 1576 | Tighten hierarchy guidance |
| M05 | [8 Checks When Converting PowerPoint to Markdown](../../../LLMiser-main-articles-review/blog-pipeline/Blogs/powerpoint-to-markdown-checks/draft.md) | 1691 | Carry the caveat into the example |
| M06 | [7 Ways to Prepare Cleaner CSV Data for AI](../../../LLMiser-main-articles-review/blog-pipeline/Blogs/prepare-csv-data-for-ai/draft.md) | 1679 | Correct CSV validation |
| M07 | [How to Convert Multiple Files With LLMiser](../../../LLMiser-main-articles-review/blog-pipeline/Blogs/convert-multiple-files-llmiser/draft.md) | 1458 | Qualify the batch test |
| M08 | [LLMiser Profiles: Standard, Clean, Compact, RAG-ready](../../../LLMiser-main-articles-review/blog-pipeline/Blogs/llmiser-processing-profiles/draft.md) | 1382 | Correct profile guarantees |
| M09 | [How to Edit and Export Markdown With LLMiser](../../../LLMiser-main-articles-review/blog-pipeline/Blogs/edit-export-markdown-llmiser/draft.md) | 1359 | Clarify which downloads include edits |
| M10 | [How to Read LLMiser's ZIP Index and Manifest](../../../LLMiser-main-articles-review/blog-pipeline/Blogs/llmiser-zip-index-manifest/draft.md) | 1499 | Correct privacy and index claims |
| M11 | [Prompt Injection: Can a Document Hijack Your AI?](../../../LLMiser-main-articles-review/blog-pipeline/Blogs/document-prompt-injection/draft.md) | 1524 | Narrow the security conclusion |
| M12 | [Why Two Versions of a Document Can Confuse AI](../../../LLMiser-main-articles-review/blog-pipeline/Blogs/conflicting-document-versions-ai/draft.md) | 1446 | Correct the diagnostic inference |

¹ From the saved private checker. The app’s counting function includes some Markdown image and link text. Use the counts to understand relative length. M01 and M02 have little room for additions without cuts. Links above resolve from this report to the sibling review worktree. If reviewing on another machine, locate each slug in that worktree’s `blog-pipeline/Blogs/` directory. Line numbers below refer to the December 4 working files.

## Article-specific findings and instructions

### M01 · Codebase preparation

**Reader value.** The invoice-rounding task gives a developer a reason to keep the caller, helper, test, and lockfile. The renamed configuration file that survives filename filtering is stronger evidence than a general warning about secrets.

**Correction.** At line 30, “anything that was ever committed to that tree comes along” can make readers think a Git archive includes history. Explain that the chosen revision supplies a snapshot. A file removed before that revision does not reappear because it exists in older history. A tracked secret still present at the selected revision can be included, and export attributes can exclude paths. At line 62, “keep that one folder” is incomplete advice for a patched vendored dependency if the converter skips its folder name. Tell the reader to share the relevant patch or selected source separately and verify it appears in the output. [Git archive manual](https://git-scm.com/docs/git-archive)

**Agent acceptance.** Show the reader the difference between files in the sharing archive and files in its converted Markdown. Keep the 484-to-289 comparison explicitly labeled as words in one synthetic project. Approve the natural phrase “prepare a codebase for AI review” in the description. The checker’s exact-phrase warning needs no forced rewrite.

### M02 · OCR quality

**Reader value.** The missing Qty column is the best hook. Move the original and recognized item row from check 8 closer to the opening. Readers can immediately try to spot the missing number. Keep the distinction between checking that text exists and checking that it is right.

**Correction.** Line 80 acknowledges two interpretations of `03/04/2026`, then offers `2026-03-04`. A reader could silently change an April invoice to March. Give both outputs: March 4 → `2026-03-04`, April 3 → `2026-04-03`. If the issuer’s convention is unknown, preserve the source and flag it. Qualify the generalization that a model confidently repeats an error. This fixture tested text recognition, not model behavior.

**Agent acceptance.** For the rotated and degraded examples, keep the English-language setup and local-run qualification next to the result. Distinguish PDF page classification from a full PDF conversion. If citing general advice on skew or scan quality, place the engine documentation there. The invoice output itself is the evidence for the missing column. [Tesseract image-quality guidance](https://tesseract-ocr.github.io/tessdoc/ImproveQuality.html)

### M03 · Excel data

**Reader value.** The three ways an identifier changes are worth keeping. Give the reader a small table with the original identifier, stored cell value/type, displayed value, and extracted text. This explains why an all-numeric text column can behave differently from a mixed column.

**Correction.** Qualify the CSV workaround at line 60. Re-exporting can preserve characters still present in the export. It cannot reconstruct a digit already lost to spreadsheet precision or supply an unknown leading zero. For the 19-digit ID, the reference should be a trusted original identifier or source export. Microsoft documents Excel’s precision behavior. The subsequent extracted value comes from the LLMiser fixture and should be attributed separately. [Microsoft on leading zeros and large numbers](https://support.microsoft.com/en-us/excel/keeping-leading-zeros-and-large-numbers)

**Agent acceptance.** Leave the workbook unchanged and advise editing a sharing copy, especially before removing sheets used by formulas. Keep the cached-result versus missing-cache example. Qualify “every formula cell came out as NaN” to the tested workbook. Use M06 only for the next step of checking a CSV export.

### M04 · Word documents

**Reader value.** Lead with the question a policy owner would ask: “Why did our unapproved 30-day refund window appear as final?” The 14-day/30-day comparison and missing reviewer comment directly answer it.

**Correction.** Line 80 says every section should be a `#` or `##` heading. A document can legitimately need H3 and deeper levels. Ask readers to compare the **order and hierarchy** with the Word outline. At lines 44–46, the fixture demonstrates what happened when separate list styles were mixed. Present using one multilevel list as a repair to test, and confirm the child items and resumed numbering in the next output. [W3C heading hierarchy](https://www.w3.org/WAI/tutorials/page-structure/headings/)

**Agent acceptance.** A reader should know who decides whether a tracked change is approved and where to make the sharing copy. Microsoft’s inspector documentation supports checking for hidden review material. Attribute the specific flattened list and inserted refund wording to the local document. Keep the broad version-precedence discussion with M12.

### M05 · PowerPoint conversion

**Reader value.** This draft earns its place by distinguishing a native chart, a screenshot of a chart, and a hidden slide. Use the same question across all three: “Which September number could I safely quote?”

**Correction.** At lines 60 and 72 the note says September includes 400 test accounts, but the suggested takeaway reports 7.8k without that qualification. A reader following the advice could repeat precisely the error the article uncovers. Use a statement such as “The chart reports 7.8k September signups, including 400 test accounts.” Give an adjusted figure only after verifying the metric definition and units. Say that the *chart type and axis labels* were absent from this output. The numeric sequence still allows a reader to infer a trend.

**Agent acceptance.** Check the chart SVG, caption, slide notes, and sample sentence against the same three values. Verify the “hidden slide” and “speaker notes” claims against the actual PPTX fixture and its output. One short, selectable Markdown excerpt is better evidence here than an unrelated external link.

### M06 · CSV preparation

**Reader value.** Following one order through quoting, encoding, and header checks is more useful than seven unrelated examples. Keep `00123` and the quoted refund note throughout. Cut a repeated walkthrough to make space for the correction below.

**Correction.** Line 82 tells readers to count delimiters per row. A comma inside a quoted field counts as data. A newline inside a quoted field can continue the same record. In an independent check, a three-field CSV had physical-line comma counts of 2, 3, 1, and 1, while a CSV parser returned exactly three fields for each of its three logical records. Replace the instruction with “Parse using the export’s delimiter and quoting rules, then compare the number of fields in each logical record with the header.” Also separate RFC 4180 quoting rules from LLMiser’s choice to flatten embedded newlines in Markdown. [RFC 4180, section 2](https://www.rfc-editor.org/rfc/rfc4180#section-2)

**Agent acceptance.** Include one valid quoted-comma example and one malformed record with the expected field count. Demonstrate sampling complete records rather than cutting raw lines. Confirm the date convention before rewriting the worked record in ISO form. Label the worked-record replay with the converter logic/version used, because the earlier local dependency and production pin differed.

### M07 · Batch conversion

**Reader value.** The 27-file selection demonstrates a real question: why did only 20 files enter the queue? The count of rejected, duplicate, and over-cap entries gives a concrete reconciliation. Move the shortest successful path above the failure discussion.

**Correction.** Lines 58 and 92 read like a mixed desktop batch was observed running in production. The fixture README records a queue-planning test and separate local backend runs. It explicitly excludes the browser queue, concurrency, Storage, and server states. Say exactly which layer was tested. Also qualify the opening claim about one failure leaving other files unaffected. In the app checkout `convertAll` awaits `reserveItems(queue)` before workers start. A batch-level admission error can stop the whole attempt, while an individual file can fail after admission.

**Agent acceptance.** Present three distinct actions: replace a file rejected at selection, retry an admitted file that failed, or retry only the download of an already completed job. Keep the 20-file batch limit separate from the conditional rolling allowance. If the writer wants to retain an end-to-end anecdote, record a real browser run with synthetic files on an approved test deployment. Otherwise the narrower wording is sufficient.

### M08 · Conversion profiles

**Reader value.** The same input across all four profiles is an excellent decision aid. Bring the four-way comparison nearer the top. Label the numeric columns separately as words, estimated tokens, and bytes. Standard’s 98 words are its total in the fixture. The note did not add 98 words.

**Correction.** Lines 44–48 say Clean does not touch code and preserves everything carrying meaning. The Clean rule collapses runs of three or more newline characters across the whole document. I ran the actual finalizer on fenced text with two blank lines between two lines of content. One blank line remained. This matters in literal text and multiline strings. Write “In our field-guide fixture, removing the source line was the only observed difference” and separately state the general rule. RAG-ready’s regex matches a line starting with two hashes **and a space** followed by text. A `###` heading does not match; a matching line inside a fence can. [Current profile implementation](https://github.com/DevBehindYou/LLMiser/blob/3e54562/backendN/app/common/profiles.py) · [CommonMark fenced-code specification](https://spec.commonmark.org/0.31.2/#fenced-code-blocks)

**Agent acceptance.** Add the two-blank-line fence to the fixture and check before/after text. Review the matching FAQ, CTA, alt text, and figure labels for the same guarantee. Preserve the observed Compact table damage and source-note behavior. Record the difference from the site FAQ for the app owner.

### M09 · Editing and exporting Markdown

**Reader value.** A last-second edit that does or does not appear in the downloaded file gives readers an immediate test. The 50,000-character automatic-preview threshold is supported by `MarkdownViewer.js`. Keep it as troubleshooting, below the save instructions.

**Correction.** The TL;DR states “Exports include your latest edits.” Someone opening **Original output files** could reasonably take that to include that panel. The UI explicitly describes those downloads as original server files. Put the distinction in the opening answer. Suggested copy: “Use the reader’s Copy, .md, or batch .zip controls to keep your edits. Original output files and recovered results contain the converted original.”

**Agent acceptance.** Add a short action-to-result comparison including Recent and Retry download. Check the clipboard and downloaded file using the same unmistakable edit. The saved test evidence is at code level. Record a browser run if claiming to have clicked through the UI. Keep the recovery discussion here and link to it from M07 when both articles go live.

### M10 · ZIP index and manifest

**Reader value.** Keep the trace from an included config file to its Markdown section and the case-colliding filename to its skip reason. The blank image counted as converted is an especially useful example of why a successful status deserves inspection.

**Correction.** Line 50 calls the manifest safe to share because it excludes file contents. It can still expose project names, filenames, full archive-relative paths, and a job identifier. Replace with “The manifest omits file contents. Review filenames, paths, and identifiers before sharing the inventory.” Lines 36 and 84 also imply every index has four sections. In `project_index`, **Skipped and failed** is emitted only when there is an entry to list. Describe the clean-archive case explicitly. Separate “three kinds of output” from the physical file count for a multipart result. [Archive index and manifest implementation](https://github.com/DevBehindYou/LLMiser/blob/3e54562/backendZ/app/archive.py)

**Format repair.** Line 46 is a dense field dump. Replace it with two short records or a narrow table. The nested-backtick heading example also splits into stray backticks and several tokens in the dialog’s inline parser. A short fenced snippet avoids this and preserves the literal heading. Inspect both the full article page and the dialog.

**Agent acceptance.** Reconcile a clean archive and the mixed archive. The fixture README lists an `out/manifest.json` and `out/PROJECT_INDEX.md` that were absent from the reviewed M10 fixture folder. Regenerate those private samples or keep small, sanitized, verifiable excerpts with the producing command. Keep exact product labels, including “recognised,” in quoted UI or output.

### M11 · Document prompt injection

**Reader value.** The important result is that instruction-like text survived extraction. The paper and OWASP support the trust-boundary discussion. This article complements the ordinary file-format guides without making LLMiser a security product. [OWASP guidance](https://genai.owasp.org/llmrisk/llm01-prompt-injection/) · [Original indirect prompt injection research](https://arxiv.org/abs/2302.12173)

**Correction.** Line 36 calls a false procurement endorsement “inert.” It was sample text in a conversion-only test. If copied into a business decision, a false endorsement could still matter. Call it a **fictional, unexecuted example**. Replace “converts documents … faithfully” at line 88 with the narrower capability: conversion can retain instruction-like text and does not establish trust. A dropped HTML comment in the fixture already illustrates selective extraction.

**Agent acceptance.** Put one sentence near the result explaining that no assistant action, compliance rate, or attack success was tested. Keep the FAQ that answers “Does LLMiser remove prompt injection?” with “No.” Preserve the guidance about enforcing permissions and human review. Recommend retaining `SECURITY` as a meaningful category unless the owner wants one site-wide category. The current parser requires a nonempty category string. This is an editorial taxonomy choice.

### M12 · Conflicting document versions

**Reader value.** The deadlines and hotel limits make an abstract provenance problem tangible. A two-row comparison showing version, effective date, scope, and authoritative value would serve the reader better than repeated mentions of the similarity score.

**Correction.** Line 76 says a wrong answer *means* the January source remains in context or the provenance line was lost. A model can answer incorrectly even with a clean packet. Rewrite as “A 30-day answer fails this July-policy check. Inspect the supplied excerpts and retrieved passages, then verify the answer against the signed-off source.” The 0.867 number is a Python string-similarity result for this pair. It is neither a retrieval score nor a model evaluation.

**Agent acceptance.** Give one dated July question with its expected 14-day answer and one scope question where both policies could legitimately apply. Distinguish expected answers from any actual model run. Approve grammatical phrases such as “conflicting document versions” in prose and descriptions. Microsoft’s RAG guide can support the retrieval discussion; the missing header and effective date are fixture observations. [Microsoft on retrieval for RAG](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-information-retrieval)

## Readability, engagement, and visual format

- **Move the payoff forward.** M01 and M02 reach their strongest comparisons late. Put one concrete before/after near the top and refer back to it. M05 already has the ingredients for a compelling opening in its hidden slide and speaker-note caveat. Avoid a second setup paragraph that simply repeats the TL;DR.
- **Give readers something they can copy.** M06 benefits from a selectable CSV row, M08 from a tiny text diff, and M10 from a sanitized manifest excerpt. Let the figure explain the relationship and the text provide values people can select, translate, search, or quote.
- **Read every figure with a screen reader in mind.** The 48 body figures have alt text ranging from 172 to 398 characters in this set. Length alone does not make an alternative bad. Several spell out the whole decision tree or checklist. Keep the figure’s purpose in alt text and put indispensable details in adjacent prose or a data table. Check at narrow width in light and dark themes, especially M05’s chart and M10’s path labels. A saved geometry report is useful evidence about clipping; it cannot tell whether a person can read the labels.
- **Spend the FAQ on the next question.** Preserve five or six useful FAQs per house style. Replace repetition with a decision the procedure leaves open, such as what to do when the original identifier is lost, when a CSV date is ambiguous, or when only an original download is available. A single task-specific converter link is enough.
- **Measure engagement after release.** For example, use Search Console query and page data to see whether M03 attracts spreadsheet-preparation intent. If the owner later measures article-to-converter clicks, evaluate that separately from article visits. No such behavioral result can be inferred from these drafts.

## SEO, AI search, and source quality

The titles are distinct, 39–53 characters, and the descriptions are 153–162 characters. The most useful search asset here is original, quotable evidence: an exact value, what changed, and the conditions under which it changed. Google’s guidance for AI search features still emphasizes ordinary search eligibility and helpful content. A fixed paragraph length, bold keyword, FAQ block, or special schema cannot establish citation or ranking prospects. [Google Search Central on AI search](https://developers.google.com/search/docs/appearance/ai-features)

| Potential overlap | Keep the reader’s intent distinct |
|---|---|
| M01 and M10 | M01 owns what goes into a sharing copy. M10 owns what the returned inventory says after conversion. |
| M02 and M03 | An OCR error changes what was read from an image. A spreadsheet conversion can change how a stored or formatted value is represented. Use different diagnostics. |
| M03 and M06 | M03 owns workbook cells, sheets, formulas, and display formats. M06 owns bytes, delimiters, quoted records, and field alignment. Cross-link at the CSV-export decision. |
| M07, M08, M09 | Assign file admission and retry to M07, profile selection to M08, and saving a particular version to M09. Each needs only one sentence about its neighbors. |
| M11 and M12 | M11 owns trust in instructions. M12 owns authority among conflicting factual sources. Keep retrieval-system design and generic token costs with the existing live guides. |

**Source policy for the revision.** A 200 response checks accessibility. It cannot establish that a source supports a sentence. Treat official format specifications as evidence for the format, checked implementation as evidence for product behavior, saved output as evidence for a particular file, and model tests as evidence only for the model/settings actually tested. Five drafts have no external body links (M02, M05, M07, M09, M10). First-party task guides can stand on local evidence. Give the reader a brief public method note or a sanitized excerpt where the private fixture is doing the evidentiary work. Add an external primary source when it substantiates a separate claim, rather than filling a link quota.

**Metadata and linking.** M02’s description repeats “order” and “reading order.” Use that space for the lost Qty column. In M07, M08, and M10, align descriptions and card excerpts with the revised scope. Review the actual search snippet copy in ordinary English. Preserve the natural-language exceptions for M01/M12 in QA. Link to a sibling when its canonical URL is published in the same release or already live. The app generates canonical URLs, BlogPosting, breadcrumbs, and a shared social-card image. A custom article banner alone does not change the social preview. Use the real publication date at promotion. The November draft dates are editorial history.

## Instructions for the next writing agent

1. Work in the existing review worktree with its December 4 edits. Use the archived commit for comparison only. Start with the six priority findings in the editorial decision, then complete all twelve article sections above.
2. For each change, revise the body and any TL;DR, FAQ, excerpt, illustration, or alt text that repeats the old claim. Update the article’s `claims.json`, `sources.md`, `visual-ledger.md`, or `qa.md` where the supporting record changed. Keep new examples synthetic. Preserve the selected titles, slugs, and US English.
3. For empirical claims, record input, converter/profile/version, actual output, and level of verification. If a fixture output is missing from the handoff, regenerate it locally or document the limitation. A local replay is sufficient for a statement explicitly about that local replay.
4. From the review worktree root run `node blog-pipeline/scripts/campaign/check-private.mjs <slug>` for each corrected draft. For modified figures, inspect the article page and dialog renderings at phone and desktop widths in both themes. Record fresh results and unresolved problems. Keep `draft: true`.
5. Return a 12-row table with the draft path, correction made, specific evidence, and remaining owner decision. Separate product-copy discrepancies, such as the public Compact description, from manuscript corrections. Hand the package back for editorial approval before publication.
