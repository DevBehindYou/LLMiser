---
title: "LLMiser Profiles: Standard, Clean, Compact, RAG-ready"
slug: "llmiser-processing-profiles"
description: "LLMiser processing profiles compared: what Standard, Clean, Compact and RAG-ready change, where Clean collapses code spacing, Compact breaks tables and how to choose."
excerpt: "We ran one Markdown guide and a PEP 8 code archive through LLMiser's four profiles. Clean dropped the source note and collapsed blank lines inside code fences, Compact broke a table and RAG-ready marked a code comment."
date: "2026-12-04"
author: "DevBehindYou"
category: "GUIDE"
tags: ["LLMiser", "Output profiles", "Markdown", "RAG", "Document conversion"]
primaryKeyword: "LLMiser processing profiles"
secondaryKeywords: ["Markdown output profiles", "clean Markdown for AI"]
banner: "/blog/llmiser-processing-profiles/banner.svg"
bannerAlt: "LLMiser banner reading Four profiles, real differences. Four small output cards labeled Standard, Clean, Compact and RAG-ready on a paper card, with the Compact card's table marked broken."
featured: false
draft: false
---

**TL;DR:** LLMiser's four profiles apply fixed rules after conversion. Standard keeps a source note, while Clean drops it and folds runs of blank lines across prose and code. Compact strips all blank lines and triple hyphens (breaking pipe tables), and RAG-ready inserts chunk markers before level-two headings even inside code fences.

Profiles sound like compression levels, as if each one squeezed a little harder. They aren't. Each applies a few text rules after conversion, and those rules interact with tables, code and dashes in ways the names don't tell you.

So we tested the **LLMiser processing profiles** on one file and compared every line from top to bottom. Here's what each option actually changes.

## 1. Use one source for a fair comparison

Compare profiles on the same input, because the differences are small and depend on the content. A file with tables, code blocks and dividers reveals far more than plain prose.

Our field-guide Markdown fixture included a title, three `##` sections, an `###` subsection, extra blank lines, a `---` divider, a pipe table, `"March---April"` and a Python fence containing `## a comment`. Here are the totals measured directly on that file:

| Profile | Words | Estimated tokens | Bytes | Key behavior on field-guide.md |
| --- | --- | --- | --- | --- |
| Standard | 98 | 130 | 536 | Keeps `> **Source:**` note, table, dashes and code intact |
| Clean | 90 | 120 | 469 | Removes source note (and collapses `>= 2` blank lines globally) |
| Compact | 95 | 126 | 510 | Keeps source note, drops blank lines and every `---` |
| RAG-ready | 118 | 157 | 699 | Adds header comment plus 4 `<!-- chunk-boundary -->` markers |

Select and compare the exact text effect between `Standard`, `Compact`, and `Clean` (from our ZIP code-fence check):

```text
Standard: | --- | --- |
  March---April | 2 code blank lines
Compact:  |  |  |
  MarchApril    | 0 code blank lines
Clean:    | --- | --- |
  March---April | 1 code blank line
```

![A comparison table of the four profiles across seven features: source note, divider line, table separator row, triple hyphen in text, runs of two or more blank lines, chunk markers and total fixture words.](/blog/llmiser-processing-profiles/profile-diff.svg "Local run of LLMiser's profile code on field-guide.md plus ZIP code-fence check, verified against profiles.py.")

We ran it through LLMiser's own [profile implementation](https://github.com/DevBehindYou/LLMiser/blob/3e54562/backendN/app/common/profiles.py). Extraction before that step is identical across all four options.

## 2. Standard output

Standard is the full result with a short source note. It keeps the converted Markdown as it is, adds the title as a heading if the document lacks one and places a quoted line under it naming the file, size and engine.

Our Standard output began with "# Field Guide," then a quoted line naming `field-guide.md` and its size. Everything else matched the converted text, including the table, the divider and the code block exactly as written.

That source note is useful when several documents share one prompt, since each section names where it came from. Standard's `98` words on `field-guide.md` are the total document word count, not words added by the source note.

## 3. Clean output

Clean removes the source note and collapses runs of three or more newline characters across the entire document. That global newline pass affects fenced code blocks and multiline literals just like prose.

In our field-guide fixture, removing the source line was the only visible difference (`98` total words vs `90` total words), because conversion had already collapsed single extra blank lines. To verify Clean's multi-blank rule directly, we tested a synthetic Python ZIP (`pep8-blanks.zip`). Standard preserved two blank lines between functions inside the code fence, while Clean collapsed them to one blank line.

For everyday prompts, pick Clean when dropping the source note and collapsing consecutive blank lines won't alter whitespace-sensitive code or string literals.

## 4. Compact output

Compact removes every blank line and deletes every occurrence of three hyphens, anywhere in the text. That's more than removing divider lines, and it can break tables, alter text and change code.

Our divider line disappeared, as intended. So did the hyphens in the table's separator row, which turned `| --- | --- |` into `|  |  |`. The GitHub Flavored Markdown spec says the [delimiter row](https://github.github.com/gfm/#tables-extension-) consists of hyphens, so without them the rows stop being a table.

![Two excerpts. Standard keeps the pipe table with its separator row of hyphens. Compact turns the separator row into empty cells, so the rows no longer form a table, and changes March---April into MarchApril.](/blog/llmiser-processing-profiles/compact-table.svg "Exact lines from the Standard and Compact outputs of the same file, local run, 8 November 2026.")

The phrase "March---April" became "MarchApril." The blank line inside our Python code block vanished too. Compact also kept the source note, so on this file it came out larger than Clean, at 95 words.

Use Compact only on plain prose you've checked, never on documents with tables, code or meaningful dashes. If you pick Compact for a ZIP upload, LLMiser runs the same triple-hyphen and blank-line stripping across the combined code output too.

## 5. RAG-ready output

RAG-ready adds a header comment and inserts `<!-- chunk-boundary -->` before every line starting with two hashes and a space (`## `) followed by non-empty text. It keeps the source note and skips `###` subsections.

The markers landed before "Setup," "Results" and "Next steps," and a fourth landed inside the Python code block before `## a comment inside code`. The [CommonMark fenced-code specification](https://spec.commonmark.org/0.31.2/#fenced-code-blocks) defines fenced code text as literal content, so inserting a marker inside a fence changes the code itself.

![The RAG-ready output with chunk markers before the Setup, Results and Next steps headings, and one marker inside a fenced Python block before a comment line. No marker appears before the H1 title or the H3 Notes heading.](/blog/llmiser-processing-profiles/rag-markers.svg "Exact RAG-ready output, local run, 8 November 2026.")

The H1 title and `###` subsection received zero markers because the rule requires `## ` at line start. Because each comment adds words, RAG-ready stretched to 118 total words. Those markers only flag boundaries and never split or index text.

## 6. Choose from actual differences, then inspect

Pick a profile from what your document contains, then read the result. The safest choices are Clean and Standard, and the other two need a document they can't damage.

![A decision diagram. Start: a converted document. Question: does it contain tables, code or triple hyphens? Yes: use Standard, or Clean if collapsing 2+ blank lines won't alter code literals. No: Compact can work, but read the output. Then check RAG-ready fences before splitting.](/blog/llmiser-processing-profiles/choose-profile.svg "Choose from the content, not from the profile name. Illustration.")

Use Standard when you need preserved code spacing or a source note naming each file. Use Clean when dropping the source note and collapsing consecutive blank lines is safe. Use Compact only on plain prose you've checked. Use RAG-ready when your splitter cuts at markers, then inspect every code block.

Whichever you pick, the token count LLMiser shows is an estimate, not a provider's billing count. For the bigger picture of where profiles fit in a pipeline, see the [document to LLM pipeline](/blog/document-to-llm-pipeline) guide, and the [use cases page](/usecase) for what LLMiser does and doesn't do.

## Frequently Asked Questions

### Which LLMiser profile uses the fewest tokens?

On our field-guide fixture, Clean (`90` total words, `120` estimated tokens, `469` bytes), because it removed the source note. Compact kept the source note and came out larger (`95` words). Always compare estimates on your own document.

### Does Clean alter code blocks or multiline strings?

It can collapse whitespace. Clean replaces runs of three or more newlines anywhere in the output, reducing two consecutive blank lines inside code fences or multiline strings down to one, as verified on our `pep8-blanks.zip` check.

### Does the Compact profile remove the source note?

No. In our test, Compact kept the source note and removed every blank line and every triple hyphen instead. Clean is the profile that removes the source note.

### Is Compact safe for tables and code?

No. It deletes every `---`, which empties a Markdown table's separator row and stops the rows rendering as a table. It also removes blank lines inside code blocks. Use Standard or Clean instead, keeping Standard if two-blank-line code spacing matters.

### What does the RAG-ready profile add?

A comment at the top naming the profile and file, plus a chunk-boundary marker before every line starting with `## ` (two hashes and a space). It skips `###` headings, can fire inside code blocks, and never embeds or retrieves content.

### Can I change the profile after converting?

On desktop, the profile applies when conversion starts (mobile conversions use Standard). To reconvert under another profile, remove the item from the queue, add it again, select the new profile and run Convert all.

Want to test each rule on your own file? [Convert it with LLMiser](/) in Standard first, then compare Clean or RAG-ready against your content.
