---
key: convertir-pdf-a-markdown
title: "PDF in Markdown umwandeln: eine einfache Anleitung"
description: "So wandeln Sie eine PDF in Markdown um, um Inhalte zu bearbeiten, zu ordnen und in Blogs, Dokumenten und GitHub-Projekten zu nutzen."
category: "Leitfaden"
tool: merge
thumbnail: /img/blog/convertir-pdf-a-markdown.webp
cat: guide
tags: [pdf, markdown, convert]
---
PDFs eignen sich zum Teilen, lassen sich aber schwer bearbeiten. Wer den Text in Blogs, Webseiten oder GitHub-Projekten nutzen will, wandelt ihn in Markdown um.

Markdown ist ein einfaches Textformat für Überschriften, Listen und Links. Hier erfahren Sie, wie aus PDF-Inhalten eine Markdown-Datei wird.

## Was ist Markdown?

Eine leichte Auszeichnungssprache, die Text mit einfachen Zeichen gliedert. Die Dateien enden meist auf `.md` und öffnen sich in jedem Editor.

`# Mein Titel` erzeugt eine Überschrift, `**Text**` macht fett, ein Bindestrich am Zeilenanfang beginnt eine Liste.

Programmierkenntnisse sind kaum nötig.

## Warum PDF in Markdown umwandeln?

- **Bearbeiten:** Text ändern, ohne mit dem Layout zu kämpfen.
- **Artikel schreiben:** Informationen für Blogs und Websites nutzen.
- **GitHub:** READMEs und Dokumentation erstellen.
- **Ordnen:** mit Überschriften, Listen und Links.
- **Pflegen:** ein schlankes, leicht aktualisierbares Format.

Das ursprüngliche Design geht verloren, der Inhalt wird aber gut nutzbar.

## So wandeln Sie eine PDF um

Entscheidend ist, ob der Text markierbar ist oder ob es Scans sind.

### 1. Text extrahieren

Versuchen Sie, den Text zu markieren und zu kopieren.

Klappt das, fügen Sie ihn in einen Editor ein. Bei Scans brauchen Sie Texterkennung (OCR).

Prüfen Sie das Ergebnis.

### 2. Inhalt bereinigen

Möglich sind überflüssige Umbrüche, wiederholte Kopfzeilen oder vertauschte Absätze.

Korrigieren Sie das, trennen Sie Überschriften von Absätzen und prüfen Sie Listen und Tabellen, besonders bei Spaltenlayouts.

### 3. Markdown anwenden

Für eine „Bedienungsanleitung“ mit drei Schritten: eine Überschrift, dann jeden Schritt in eine Zeile mit Bindestrich.

Speichern als `anleitung.md`.

Extrahierter Text ist noch kein Markdown. Überschriften und Listen ergänzen Sie oft von Hand.

### 4. Pandoc für technischere Umwandlungen

Pandoc konvertiert zwischen Formaten und hilft beim Automatisieren.

PDF kann es nicht einlesen, extrahieren Sie also zuerst den Text. Liegt er in `dokument.txt`:

    pandoc dokument.txt -o dokument.md

So entsteht eine Markdown-Datei, ohne die PDF-Struktur wiederherzustellen. Bitte prüfen.

### 5. Ergebnis kontrollieren

Öffnen Sie die `.md`-Datei in einem Editor oder auf GitHub.

Prüfen Sie Überschriften, Listen, Links und Tabellen. Bilder müssen eventuell separat eingefügt werden.

## Geht das auch mit gescannten PDFs?

Ja, mit OCR. Gescannte Seiten sind Bilder, direktes Kopieren scheitert oft.

OCR macht daraus bearbeitbaren Text. Die Genauigkeit hängt von Scanqualität, Sprache und Lesbarkeit ab.

## Was bleibt erhalten?

- **Text:** am einfachsten, wenn markierbar.
- **Überschriften:** oft manuell zu formatieren.
- **Listen:** kleine Anpassungen nötig.
- **Tabellen:** können ihre Struktur verlieren.
- **Bilder:** separat extrahieren oder einfügen.
- **Schriften und Farben:** gehen verloren.

## PDF oder Markdown?

PDF passt zu Dokumenten mit festem Layout. Markdown ist praktischer zum Bearbeiten, Dokumentieren und Veröffentlichen.

Für gestaltete Berichte nehmen Sie PDF, für häufig aktualisierte Inhalte oder GitHub Markdown.

## Fazit

Text extrahieren, korrigieren, gliedern und als `.md` speichern.

Markierbarer Text ist am einfachsten, Scans brauchen OCR, Tabellen und Bilder etwas Nacharbeit. Danach lässt sich alles leichter pflegen und veröffentlichen.
