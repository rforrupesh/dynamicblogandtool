// Category and tag keys are language-neutral (used in URLs: /category/<key>/, /tags/<key>/); labels are per language.
const L = 'es en fr pt th id de it tr hu'.split(' ');
const mk = (o: Record<string, string>) => Object.fromEntries(L.map((l, i) => [l, o[l] ?? o.en]));
const T = (...a: string[]) => Object.fromEntries(L.map((l, i) => [l, a[i]]));
export const CATS: Record<string, Record<string, string>> = {
  guide: T('Guía','Guide','Guide','Guia','คู่มือ','Panduan','Leitfaden','Guida','Rehber','Útmutató'),
  brand: T('UnificarPDF','UnificarPDF','UnificarPDF','UnificarPDF','UnificarPDF','UnificarPDF','UnificarPDF','UnificarPDF','UnificarPDF','UnificarPDF'),
  tips: T('Consejos','Tips','Conseils','Dicas','เคล็ดลับ','Tips','Tipps','Consigli','İpuçları','Tippek'),
};
export const TAGS: Record<string, Record<string, string>> = {
  pdf: T('PDF','PDF','PDF','PDF','PDF','PDF','PDF','PDF','PDF','PDF'),
  merge: T('Unir PDF','Merge PDF','Fusionner PDF','Juntar PDF','รวม PDF','Gabung PDF','PDF zusammenfügen','Unire PDF','PDF birleştirme','PDF egyesítés'),
  split: T('Dividir PDF','Split PDF','Diviser PDF','Dividir PDF','แยก PDF','Pisah PDF','PDF teilen','Dividere PDF','PDF bölme','PDF szétszedés'),
  free: T('Gratis','Free','Gratuit','Grátis','ฟรี','Gratis','Kostenlos','Gratis','Ücretsiz','Ingyenes'),
  basics: T('Conceptos básicos','Basics','Les bases','Conceitos básicos','พื้นฐาน','Dasar','Grundlagen','Nozioni di base','Temel bilgiler','Alapok'),
  word: T('Word','Word','Word','Word','Word','Word','Word','Word','Word','Word'),
  formats: T('Formatos','File formats','Formats','Formatos','รูปแบบไฟล์','Format file','Dateiformate','Formati','Dosya biçimleri','Fájlformátumok'),
  markdown: T('Markdown','Markdown','Markdown','Markdown','Markdown','Markdown','Markdown','Markdown','Markdown','Markdown'),
  convert: T('Convertir','Convert','Convertir','Converter','แปลงไฟล์','Konversi','Konvertieren','Convertire','Dönüştürme','Konvertálás'),
  privacy: T('Privacidad','Privacy','Confidentialité','Privacidade','ความเป็นส่วนตัว','Privasi','Datenschutz','Privacy','Gizlilik','Adatvédelem'),
  security: T('Seguridad','Security','Sécurité','Segurança','ความปลอดภัย','Keamanan','Sicherheit','Sicurezza','Güvenlik','Biztonság'),
  study: T('Estudio','Study','Études','Estudos','การเรียน','Belajar','Studium','Studio','Çalışma','Tanulás'),
  productivity: T('Productividad','Productivity','Productivité','Produtividade','ประสิทธิภาพ','Produktivitas','Produktivität','Produttività','Verimlilik','Termelékenység'),
  documents: T('Documentos','Documents','Documents','Documentos','เอกสาร','Dokumen','Dokumente','Documenti','Belgeler','Dokumentumok'),
};
export const WORD: Record<string, { cat: string; tag: string }> = {
  es:{cat:'Categoría',tag:'Etiqueta'},en:{cat:'Category',tag:'Tag'},fr:{cat:'Catégorie',tag:'Étiquette'},pt:{cat:'Categoria',tag:'Etiqueta'},th:{cat:'หมวดหมู่',tag:'แท็ก'},
  id:{cat:'Kategori',tag:'Tag'},de:{cat:'Kategorie',tag:'Schlagwort'},it:{cat:'Categoria',tag:'Tag'},tr:{cat:'Kategori',tag:'Etiket'},hu:{cat:'Kategória',tag:'Címke'},
};
export const catLabel = (k: string, l: string) => CATS[k]?.[l] ?? CATS[k]?.en ?? k;
export const tagLabel = (k: string, l: string) => TAGS[k]?.[l] ?? TAGS[k]?.en ?? k;
