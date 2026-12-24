---
key: convertir-pdf-a-markdown
title: "Convertir un PDF en Markdown : guide simple"
description: "Apprenez à convertir un PDF en Markdown pour modifier, organiser et réutiliser son contenu dans des blogs, documents et projets GitHub."
category: "Guide"
tool: merge
thumbnail: /img/blog/convertir-pdf-a-markdown.webp
cat: guide
tags: [pdf, markdown, convert]
---
Les PDF sont pratiques pour partager des documents, mais difficiles à modifier. Pour réutiliser leur texte dans un blog, une page web ou un projet GitHub, la conversion en Markdown est utile.

Markdown est un format texte simple pour créer titres, listes et liens. Voici comment préparer le contenu d'un PDF et en faire un fichier Markdown.

## Qu'est-ce que Markdown ?

C'est un langage de balisage léger qui structure le texte avec des symboles simples. Ses fichiers portent généralement l'extension `.md` et s'ouvrent dans tout éditeur de texte.

Ainsi, `# Mon titre` crée un titre, `**texte**` met en gras et un tiret en début de ligne crée une liste.

Aucune compétence avancée en programmation n'est nécessaire.

## Pourquoi convertir un PDF en Markdown ?

- **Modifier le contenu :** sans vous battre avec la mise en page du PDF.
- **Rédiger des articles :** réutilisez les informations sur un blog ou un site.
- **Travailler avec GitHub :** préparez des README et de la documentation.
- **Organiser l'information :** titres, listes et liens.
- **Faciliter la maintenance :** un format léger, rapide à mettre à jour.

Markdown ne conserve pas la présentation d'origine, mais rend le contenu facile à réutiliser.

## Comment convertir un PDF en Markdown

La méthode dépend du PDF : texte sélectionnable ou pages numérisées.

### 1. Extraire le texte

Ouvrez le document et essayez de sélectionner le texte.

Si c'est possible, copiez-le dans un éditeur. Si les pages sont numérisées, il faut un outil de reconnaissance optique de caractères (OCR).

Vérifiez le texte extrait avant de continuer.

### 2. Nettoyer le contenu

Le texte peut contenir des retours à la ligne inutiles, des en-têtes répétés ou des paragraphes en désordre.

Corrigez-les, séparez les titres des paragraphes et vérifiez l'ordre des listes et tableaux, surtout avec plusieurs colonnes.

### 3. Appliquer la syntaxe Markdown

Pour un « Guide d'utilisation » en trois étapes, écrivez un titre puis chaque étape sur une ligne commençant par un tiret.

Enregistrez sous `guide-utilisation.md`.

Extraire le texte ne le transforme pas automatiquement en Markdown : titres et listes sont parfois à ajouter à la main.

### 4. Utiliser Pandoc pour une conversion plus technique

Pandoc convertit des documents entre formats et permet d'automatiser une partie du travail.

Il ne lit pas les PDF : extrayez d'abord le texte. S'il est enregistré dans `document.txt` :

    pandoc document.txt -o document.md

La commande crée un fichier Markdown sans reconstituer la structure du PDF. Relisez le résultat.

### 5. Vérifier le fichier final

Ouvrez le `.md` dans un éditeur compatible ou sur GitHub.

Contrôlez titres, listes, liens et tableaux. Les images doivent parfois être enregistrées et ajoutées séparément. Relisez avant de publier.

## Peut-on convertir un PDF numérisé ?

Oui, avec l'OCR. Les pages numérisées sont des images, la copie directe peut donc échouer.

L'OCR reconnaît les caractères et les rend modifiables. Corrigez ensuite les erreurs. La précision dépend de la qualité du scan, de la langue et de la netteté.

## Quels éléments sont conservés ?

- **Texte :** le plus simple à récupérer s'il est sélectionnable.
- **Titres :** mise en forme parfois manuelle.
- **Listes :** souvent à ajuster.
- **Tableaux :** peuvent perdre leur structure.
- **Images :** à extraire ou ajouter séparément.
- **Polices et couleurs :** non conservées.

Vérifiez le fichier avant de l'utiliser.

## PDF et Markdown : quelle différence ?

Le PDF convient aux documents dont la mise en page doit rester stable. Markdown est plus pratique pour modifier du texte, documenter et publier.

Pour un rapport à la présentation précise, choisissez le PDF. Pour un contenu souvent mis à jour ou géré sur GitHub, Markdown.

## Conclusion

La conversion consiste à extraire le texte, le corriger, l'organiser et l'enregistrer en `.md`.

Le texte sélectionnable est le plus simple. Les scans demandent l'OCR, les tableaux et images quelques retouches. Vous obtenez un contenu plus facile à modifier et à publier.
