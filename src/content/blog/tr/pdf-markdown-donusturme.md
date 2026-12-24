---
key: convertir-pdf-a-markdown
title: "PDF'yi Markdown'a Dönüştürme: Basit Rehber"
description: "PDF içeriğini blog, belge ve GitHub projelerinde düzenleyip yeniden kullanmak için Markdown'a nasıl dönüştüreceğinizi öğrenin."
category: "Rehber"
tool: merge
thumbnail: /img/blog/convertir-pdf-a-markdown.webp
cat: guide
tags: [pdf, markdown, convert]
---
PDF'ler belge paylaşmak için iyidir ama düzenlemesi zordur. Metni blogda, web sayfasında veya GitHub projesinde kullanmak istiyorsanız Markdown'a çevirmek işe yarar.

Markdown; başlık, liste ve bağlantı oluşturmaya yarayan sade bir metin biçimidir. Bu rehberde PDF içeriğini Markdown dosyasına nasıl çevireceğinizi göreceksiniz.

## Markdown nedir?

Metni basit simgelerle yapılandıran hafif bir işaretleme dilidir. Dosyalar genellikle `.md` uzantılıdır ve her metin düzenleyicide açılır.

`# Başlığım` başlık, `**metin**` kalın yazı, satır başındaki tire ise liste oluşturur.

İleri düzey programlama bilgisi gerekmez.

## Neden PDF'yi Markdown'a çevirmeli?

- **Düzenleme:** PDF düzeniyle uğraşmadan metni değiştirin.
- **Makale yazma:** Bilgiyi blog ve sitelerde kullanın.
- **GitHub:** README ve belgeler hazırlayın.
- **Düzenleme yapısı:** Başlık, liste ve bağlantılar ekleyin.
- **Kolay bakım:** Hafif ve güncellemesi kolay.

Özgün tasarım korunmaz ama içerik kolayca yeniden kullanılır.

## PDF Markdown'a nasıl çevrilir?

Yöntem, metnin seçilebilir olup olmadığına bağlıdır.

### 1. Metni çıkarın

Metni seçip kopyalamayı deneyin.

Oluyorsa bir düzenleyiciye yapıştırın. Sayfalar taranmışsa OCR (optik karakter tanıma) aracı gerekir.

Devam etmeden metni kontrol edin.

### 2. İçeriği düzenleyin

Gereksiz satır sonları, tekrar eden üst bilgiler veya karışmış paragraflar olabilir.

Bunları düzeltin, başlıkları ayırın, özellikle sütunlu belgelerde liste ve tabloları kontrol edin.

### 3. Markdown biçimini uygulayın

Üç adımlı bir “Kullanım kılavuzu” için bir başlık yazın, her adımı tireyle başlayan satıra koyun.

`kullanim-kilavuzu.md` olarak kaydedin.

Metni çıkarmak onu kendiliğinden Markdown yapmaz; başlık ve listeleri elle eklemeniz gerekebilir.

### 4. Teknik dönüşüm için Pandoc

Pandoc biçimler arası dönüştürme yapar ve otomasyona yardımcı olur.

PDF okuyamaz, önce metni çıkarın. Metin `belge.txt` içindeyse:

    pandoc belge.txt -o belge.md

Komut Markdown dosyası oluşturur ama PDF yapısını geri getirmez. Sonucu inceleyin.

### 5. Son dosyayı kontrol edin

`.md` dosyasını uygun bir düzenleyicide veya GitHub'da açın.

Başlık, liste, bağlantı ve tabloları kontrol edin. Görselleri ayrıca eklemeniz gerekebilir.

## Taranmış PDF çevrilebilir mi?

Evet, OCR ile. Taranmış sayfalar görsel gibidir, doğrudan kopyalama çalışmayabilir.

OCR karakterleri düzenlenebilir metne çevirir. Doğruluk; tarama kalitesi, dil ve netliğe bağlıdır.

## Neler korunur?

- **Metin:** Seçilebiliyorsa en kolayı.
- **Başlıklar:** Elle biçimlendirme gerekebilir.
- **Listeler:** Küçük düzeltmeler ister.
- **Tablolar:** Yapısı bozulabilir.
- **Görseller:** Ayrıca çıkarılıp eklenir.
- **Yazı tipi ve renk:** Korunmaz.

## PDF ile Markdown farkı

PDF, düzeni sabit kalması gereken belgeler içindir. Markdown düzenleme, belgeleme ve yayımlamada daha pratiktir.

Tasarımlı raporlar için PDF, sık güncellenen veya GitHub'daki içerik için Markdown seçin.

## Sonuç

Metni çıkarın, düzeltin, düzenleyin ve `.md` olarak kaydedin.

Seçilebilir metin en kolayıdır; taramalar OCR, tablo ve görseller elle ayar ister. Sonuçta içerik daha kolay yönetilir ve yayımlanır.
