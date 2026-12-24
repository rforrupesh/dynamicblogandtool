---
key: convertir-pdf-a-markdown
title: "Converter PDF para Markdown: guia simples"
description: "Aprenda a converter um PDF para Markdown para editar, organizar e reaproveitar o conteúdo em blogs, documentos e projetos do GitHub."
category: "Guia"
tool: merge
thumbnail: /img/blog/convertir-pdf-a-markdown.webp
cat: guide
tags: [pdf, markdown, convert]
---
PDFs são ótimos para compartilhar documentos, mas editá-los é complicado. Para usar o texto em um blog, site ou projeto do GitHub, converter para Markdown ajuda.

Markdown é um formato de texto simples para títulos, listas e links. Veja como preparar o conteúdo de um PDF e transformá-lo em um arquivo Markdown.

## O que é Markdown?

É uma linguagem de marcação leve que usa símbolos simples para organizar o texto. Os arquivos costumam ter a extensão `.md` e abrem em qualquer editor.

`# Meu título` cria um cabeçalho, `**texto**` deixa em negrito e um hífen no início da linha cria uma lista.

Não é preciso saber programar a fundo.

## Por que converter PDF para Markdown?

- **Editar:** mude o texto sem lidar com o layout do PDF.
- **Criar artigos:** reaproveite informações em blogs e sites.
- **Usar no GitHub:** prepare READMEs e documentação.
- **Organizar:** estruture com títulos, listas e links.
- **Facilitar a manutenção:** um formato leve e fácil de atualizar.

O Markdown não mantém o design original, mas facilita reutilizar o conteúdo.

## Como converter um PDF para Markdown

O método depende de o PDF ter texto selecionável ou páginas digitalizadas.

### 1. Extraia o texto

Veja se consegue selecionar e copiar o texto.

Se conseguir, cole em um editor. Se forem páginas digitalizadas, use uma ferramenta de reconhecimento óptico de caracteres (OCR).

Confira o texto antes de seguir.

### 2. Organize o conteúdo

Podem surgir quebras de linha sobrando, cabeçalhos repetidos ou parágrafos fora de ordem.

Corrija, separe títulos de parágrafos e confira listas e tabelas, principalmente em layouts com várias colunas.

### 3. Aplique a formatação Markdown

Para um “Guia do usuário” com três passos, escreva um título e coloque cada passo em uma linha iniciada por hífen.

Salve como `guia-do-usuario.md`.

Extrair o texto não o transforma em Markdown sozinho. Talvez seja preciso adicionar títulos e listas à mão.

### 4. Use o Pandoc para uma conversão mais técnica

O Pandoc converte documentos entre formatos e ajuda a automatizar.

Ele não lê PDF, então extraia o texto antes. Com o texto em `documento.txt`:

    pandoc documento.txt -o documento.md

O comando gera o Markdown, mas não recupera a estrutura do PDF. Revise o resultado.

### 5. Confira o arquivo final

Abra o `.md` em um editor compatível ou no GitHub.

Verifique títulos, listas, links e tabelas. Imagens podem precisar ser salvas e inseridas à parte. Revise antes de publicar.

## Dá para converter um PDF digitalizado?

Sim, com OCR. As páginas funcionam como imagens, por isso copiar pode não funcionar.

O OCR reconhece os caracteres e gera texto editável. Depois corrija os erros. A precisão depende da qualidade, do idioma e da nitidez.

## O que se mantém na conversão?

- **Texto:** o mais fácil quando é selecionável.
- **Títulos:** podem exigir formatação manual.
- **Listas:** costumam precisar de ajustes.
- **Tabelas:** podem perder a estrutura.
- **Imagens:** extraídas ou adicionadas à parte.
- **Fontes e cores:** não são mantidas.

Revise o arquivo antes de usar.

## PDF e Markdown: qual a diferença?

O PDF serve para documentos cujo layout deve permanecer igual. O Markdown é mais prático para editar, documentar e publicar.

Para um relatório com design específico, use PDF. Para conteúdo atualizado com frequência ou no GitHub, Markdown.

## Conclusão

Converter é extrair o texto, corrigir, organizar e salvar como `.md`.

Texto selecionável é mais fácil; digitalizações pedem OCR, e tabelas ou imagens, ajustes. O resultado é mais simples de editar e publicar.
