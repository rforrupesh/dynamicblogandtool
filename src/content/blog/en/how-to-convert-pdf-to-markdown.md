---
key: convertir-pdf-a-markdown
title: "Convert PDF to Markdown: A Simple Guide"
description: "Learn how to convert a PDF to Markdown so you can edit, organize and reuse its content in blogs, documents and GitHub projects."
category: "Guide"
tool: merge
thumbnail: /img/blog/convertir-pdf-a-markdown.webp
cat: guide
tags: [pdf, markdown, convert]
---
PDFs are great for sharing documents, but editing them can be awkward. If you want to reuse the text in a blog, a web page or a GitHub project, converting PDF to Markdown helps.

Markdown is a plain text format for headings, lists, links and more. Here you'll learn how to prepare the content of a PDF and turn it into a Markdown file.

## What is Markdown?

Markdown is a lightweight markup language that uses simple symbols to structure text. Its files usually end in `.md` and open in any text editor.

For example, `# My title` creates a heading, `**text**` makes words bold and a hyphen at the start of a line starts a list.

You don't need advanced coding skills.

## Why convert a PDF to Markdown?

- **Edit content:** change the text without fighting the PDF layout.
- **Write articles:** reuse information on blogs and websites.
- **Work with GitHub:** prepare READMEs and project docs.
- **Organize information:** structure it with headings, lists and links.
- **Easier upkeep:** keep it in a light format that is quick to update.

Markdown does not keep the PDF's original design, but it makes the content easy to edit and reuse.

## How to convert a PDF to Markdown

The method depends on whether the PDF has selectable text or scanned pages.

### 1. Extract the text

Open the document and see if you can select and copy the text.

If you can, paste it into a text editor. If the pages are scans, you need an OCR (optical character recognition) tool to read the words from the images.

Check the extracted text before moving on.

### 2. Clean up the content

Extracted text may have stray line breaks, repeated headers or jumbled paragraphs.

Fix these, separate headings from paragraphs and make sure lists and tables read in a logical order. This matters most with multi-column or complex layouts.

### 3. Apply Markdown formatting

Once the text is clean, add Markdown syntax. For a "User guide" with three steps, write one heading and put each step on a line starting with a hyphen.

Save it as `user-guide.md`.

Extracting text does not turn it into Markdown by itself. You may have to add headings, lists and other elements by hand.

### 4. Use Pandoc for a more technical conversion

Pandoc converts documents between formats and is useful for automating part of the work.

It does not read PDF files, so extract the text or convert to a supported format first. If your text is saved as `document.txt`, run:

    pandoc document.txt -o document.md

This creates a Markdown file from the text. It won't rebuild the PDF's structure, so review the result.

### 5. Check the final file

Open the `.md` file in a Markdown editor or view it on GitHub.

Make sure headings, lists, links and tables display correctly. Images may need to be saved separately and added to the file. Save and review before publishing.

## Can you convert a scanned PDF to Markdown?

Yes, but you need OCR first. Scanned pages behave like images, so copying text may not work.

OCR recognizes the characters and turns them into editable text. Then you fix mistakes and structure it. Accuracy depends on scan quality, language and clarity.

## What survives the conversion?

- **Text:** usually the easiest part when it is selectable.
- **Headings:** may need manual formatting.
- **Lists:** often need small fixes.
- **Tables:** can lose their structure and need rebuilding.
- **Images:** usually have to be extracted or added separately.
- **Fonts and colors:** are not kept.

Review the file before using it on a website or project.

## PDF vs Markdown: what's the difference?

PDF suits documents whose layout must stay the same on every device. Markdown is handier for editing text, writing docs and publishing on supported platforms.

For a report with a specific design, choose PDF. For content you update often or manage on GitHub, choose Markdown.

## Conclusion

Converting PDF to Markdown means extracting the text, correcting it, organizing it and saving it as `.md`.

Selectable text is easiest. Scans need OCR, and tables or images may need manual work. The result is content that is easier to edit, maintain and publish.
