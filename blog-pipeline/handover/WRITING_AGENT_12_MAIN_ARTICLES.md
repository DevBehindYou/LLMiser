# LLMiser writing agent handoff for the 12 main articles

## Assignment

Act as LLMiser’s technical editor and product writer. Deliver twelve revised, evidence-checked main articles in US English, ready for the owner’s editorial review. Each article should let a reader do one job with a real document and recognize a correct result. Start from the existing prose, examples, and illustrations. Keep the passages that already do this well.

The December 4, 2026 inventory found eight published articles and twelve additional main articles with private outlines and drafts. This assignment covers M01 through M12. The 36 support articles and 108 social posts belong to a separate assignment. Use their briefs to decide where each main article should stop. Keep all twelve articles in private draft staging with `draft: true`. The owner handles publication separately.

## Locate the actual drafts

Repository: `DevBehindYou/LLMiser`. On the owner’s Windows machine the checkout is `C:\Users\temp\Documents\GitHub\LLMiser`. All paths below are relative to that repository unless stated otherwise.

The selected titles and planning briefs are in `blog-pipeline/campaign/`. Some briefs still say “proposed” or “not written.” A later editorial snapshot contains the manuscripts, samples, and review history. The snapshot is preserved at commit `252861a61c57e055f4a2dfd5c659accfff091794`, under the Git tag `archive/claude-stoic-pasteur-raqnqy`. [Browse the archived article folders](https://github.com/DevBehindYou/LLMiser/tree/252861a61c57e055f4a2dfd5c659accfff091794/blog-pipeline/Blogs)

1. Check the current checkout for newer private drafts or owner edits. Preserve them. If the manuscripts are absent, open the archive in a separate worktree. From the repository root, the following commands fetch the tag, print the commit to compare with the one above, and open an isolated working copy. Choose an unused worktree path if the example path already exists.
   
   ```sh
   git fetch origin tag archive/claude-stoic-pasteur-raqnqy
   git rev-parse "refs/tags/archive/claude-stoic-pasteur-raqnqy^{commit}"
   git worktree add --detach ../LLMiser-main-articles-review 252861a61c57e055f4a2dfd5c659accfff091794
   ```

2. In the editorial worktree, open `blog-pipeline/Blogs/<slug>/`. For each assignment read `outline.md`, `draft.md`, `metadata.json`, `claims.json`, `sources.md`, `research.md`, `links.json`, `visual-ledger.md`, and `qa.md`. Inspect the accompanying `fixtures/` and `visuals/`. A past PASS is evidence about the archived draft on its recorded date.
3. Use the current app checkout and live site for current product behavior. Read `blog-pipeline/01-STYLE-RULES.md`, `02-SEO-GEO.md`, `03-BRAND-ENTITY.md`, `04-OUTPUT-FORMAT.md`, `VISUALS.md`, and `PUBLISHING.md` under the same pipeline directory. Use `intent-registry.json`, `MAIN_BLOG_AUDIT.md`, and `campaign/OVERLAP_REVIEW.md` for topic ownership. The longer `handover/CLAUDE_CODE_FULL_CAMPAIGN_PROMPT.md` provides background on the wider campaign. Use the twelve assignments below as the scope for this run.
4. Work inside the chosen editorial worktree and report its absolute path. Keep that worktree available for the owner to review the files. If your environment has no repository access, request the archived article folders and briefs before representing any work as a revision.

## Article assignments

Keep each selected title exactly as written. The slug identifies both the archive folder and the reserved public path. The last column gives a concrete editorial test. Use each article’s own brief for its full outline and three support topics.

| ID | Selected title | Slug | What the reader should be able to demonstrate |
|---|---|---|---|
| M01 | 7 Things to Remove Before Sharing a Codebase With AI | prepare-codebase-for-ai | Inspect a synthetic project before upload. Show seven removal decisions and explain why a relevant test, dependency manifest, or lockfile survives the cut. |
| M02 | 9 OCR Checks Before You Send Scanned Text to AI | ocr-checks-before-ai | Compare a scan with its extracted text. Mark nine checks, including a wrong digit or unit that still looks plausible in a sentence. |
| M03 | 7 Excel Details to Check Before Sharing Data With AI | excel-data-checks-for-ai | Follow a value from a workbook cell into Markdown. Check seven details, including leading zeros, formula results, headers, and units. |
| M04 | 6 Ways to Prepare Word Documents for AI | prepare-word-documents-for-ai | Use six checks on a DOCX sharing copy. Show how to verify a heading, a nested list, and which revision the reader should use. |
| M05 | 8 Checks When Converting PowerPoint to Markdown | powerpoint-to-markdown-checks | Use eight checks on a small deck. Track slide order and distinguish extracted slide text from a chart relationship that needs a human description. Verify speaker-note behavior with the fixture. |
| M06 | 7 Ways to Prepare Cleaner CSV Data for AI | prepare-csv-data-for-ai | Follow one troublesome record through seven checks. Include a quoted comma, an empty field, and an identifier whose leading zero matters. Keep spreadsheet-only issues in M03. |
| M07 | How to Convert Multiple Files With LLMiser | convert-multiple-files-llmiser | Walk through one mixed batch from file choice to results. Show how the reader recognizes a completed file and what to do if another file fails. |
| M08 | LLMiser Profiles: Standard, Clean, Compact, RAG-ready | llmiser-processing-profiles | Compare all four outputs from the same input. Show the smallest meaningful difference for each. Recheck the archived QA notes on table separators, source notes, and markers inside code fences. |
| M09 | How to Edit and Export Markdown With LLMiser | edit-export-markdown-llmiser | Make one unmistakable edit, then inspect what copy, download, or recovery returns. Tell readers which action preserves their revision, based on observed behavior. |
| M10 | How to Read LLMiser's ZIP Index and Manifest | llmiser-zip-index-manifest | Trace one included file and one skipped entry in a synthetic archive. Use the actual index and manifest field names, and show how to locate the matching converted content. |
| M11 | Prompt Injection: Can a Document Hijack Your AI? | document-prompt-injection | Use a harmless fictional note addressed to an assistant to explain the trust boundary. Teach readers to treat document text as source material. Keep the example defensive and accurate about what conversion preserves. |
| M12 | Why Two Versions of a Document Can Confuse AI | conflicting-document-versions-ai | Compare two dated, fictional policies with a conflicting value. Show how to preserve provenance, check scope, and identify who can resolve precedence when the documents alone cannot. |

## How to edit each article

1. **Decide what belongs.** Read `campaign/main-briefs/Mxx.md` and the three linked support briefs. Write the reader’s question in one sentence. Compare it with the nearest existing live article. Keep broad token-cost explanations short when an existing guide already owns them. Reserve a narrow troubleshooting procedure for its support article. For example, M07 owns converting a batch, M09 owns what happens to an edit, and M10 owns interpreting a ZIP result.
2. **Verify the central example first.** Inspect the synthetic input, original output, conversion profile, and evidence date. Reproduce the important step against the current implementation when practical. Record the revision, input, expected result, and actual result in the article’s QA notes. Distinguish an observed conversion from a source-code reading or an illustrative example. Qualify or remove a claim you cannot substantiate. Use public or synthetic material throughout.
3. **Revise for a reader doing the work.** Start with the required TL;DR and a concrete failure or decision. Follow the approved outline and preserve the exact numbered promise in M01–M06. Give each check an action, something observable, and what to do if the result looks wrong. A good example for M03 is an identifier such as `00427` becoming `427`. Explain where to compare it with the workbook and why the missing zeros change the identifier. Prefer one worked example that carries through the piece to several unrelated anecdotes.
4. **Match the house style.** Aim for 1,200–2,000 words using the pipeline’s own counting rules. Keep the intro under 120 words. Lead each substantive H2 with a direct answer and follow the house H2 opener guidance. Use second person, descriptive headings, and terms displayed in the app. Finish with five or six relevant FAQs and one contextual CTA. A reader who already has the tool open should learn something from every section.
5. **Check product claims.** LLMiser prepares document inputs for AI by converting supported files to editable Markdown. Describe what remains, what the reader can trim, and where the original is essential. Treat token estimates as estimates. Verify formats, profile behavior, export behavior, file limits, and upload handling wherever mentioned. Tie any numerical comparison to its input and method. Avoid invented savings, rankings, security guarantees, or performance figures.
6. **Align search metadata and links.** Start with the owned intent, primary keyword, secondary terms, and reserved slug in `intent-registry.json`. Compare the title, opening answer, excerpt, and description for consistency. Keep the selected title, tailor each description to the specific deliverable, and use the fields accepted by the current parser. Treat unmeasured search volume or difficulty as unknown. Log dated search evidence if you refresh it. Link to live, relevant articles and primary sources. Record future support links privately in `links.json` until their targets exist. Give an AI search engine the same evidence a human reader needs: an explicit answer, a named source, and an example with its limits.
7. **Review the visuals with the words.** Reuse the approved Prompt L banner and at least four informative figures required by the pipeline. Check each against the actual draft and sample output. At least one comparison should make a specific mistake or decision visible. Check captions, alt text, labels, contrast, and narrow-screen readability. Update an existing figure when the evidence or instructions change. Record provenance in `visual-ledger.md`.
8. **Validate the revised package.** Keep the frontmatter’s `draft: true`, the exact slug, and author `DevBehindYou`. The date already on a private draft does not establish a publication date. Review the actual Markdown, metadata, visual paths, sources, and claims together. Run the archive’s private checker from the editorial worktree root, substituting the article’s slug. For example:

   ```sh
   node blog-pipeline/scripts/campaign/check-private.mjs llmiser-processing-profiles
   ```

   Record the fresh result in `qa.md`. If a check cannot run, give its command and the specific missing dependency or input. Inspect the rendered article after any visual or structural change. An automated pass and an editorial sign-off are separate pieces of evidence.

## Delivery to the owner

Complete the twelve manuscripts in their respective `blog-pipeline/Blogs/<slug>/draft.md` files and update affected metadata, visuals, source records, and QA notes beside each one. Preserve compatible work already in those folders. Keep edits to current application code, live blog pages, support manuscripts, and social posts outside this assignment.

Return one table with twelve rows: ID, exact title, link or path to the revised draft, material change, evidence checked, and review status. Use **Ready for owner review** when the manuscript and required checks are complete. Use **Needs evidence** or **Needs owner decision** with the exact outstanding issue where appropriate. Finish with any product discrepancies that affect more than one article and identify which drafts depend on resolving them.

The owner should be able to open any row, inspect its example and sources, and decide whether that article is ready to publish.
