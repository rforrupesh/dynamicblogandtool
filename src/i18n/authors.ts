import { S } from './shell';
// Add an author here, then write `author: <key>` in a post. Posts without it belong to "team".
export const authors: Record<string, { name?: string; bio: Record<string,string> }> = {
  team: { bio: {
    es:'Somos el equipo de UnificarPDF. Escribimos guías sencillas para unir, dividir, comprimir y organizar archivos PDF.',
    en:'We are the UnificarPDF team. We write simple guides on merging, splitting, compressing and organising PDF files.',
    fr:'Nous sommes l’équipe UnificarPDF. Nous rédigeons des guides simples pour fusionner, diviser, compresser et organiser des fichiers PDF.',
    pt:'Somos a equipa do UnificarPDF. Escrevemos guias simples para juntar, dividir, comprimir e organizar ficheiros PDF.',
    de:'Wir sind das UnificarPDF-Team. Wir schreiben einfache Anleitungen zum Zusammenfügen, Teilen, Komprimieren und Organisieren von PDF-Dateien.',
    it:'Siamo il team di UnificarPDF. Scriviamo guide semplici per unire, dividere, comprimere e organizzare file PDF.',
    tr:'Biz UnificarPDF ekibiyiz. PDF dosyalarını birleştirme, bölme, sıkıştırma ve düzenleme üzerine sade rehberler yazıyoruz.',
    hu:'Mi vagyunk az UnificarPDF csapata. Egyszerű útmutatókat írunk PDF-fájlok egyesítéséhez, felosztásához, tömörítéséhez és rendezéséhez.',
    id:'Kami adalah tim UnificarPDF. Kami menulis panduan sederhana untuk menggabungkan, memisahkan, mengompres, dan mengatur file PDF.',
    th:'เราคือทีม UnificarPDF เขียนคู่มือง่าย ๆ สำหรับการรวม แยก บีบอัด และจัดระเบียบไฟล์ PDF',
  } },
};
export const authorKey = (p:any) => authors[p.data.author] ? p.data.author : 'team';
export const authorName = (k:string, lang:string) => authors[k].name ?? S(lang,'author');
export const authorBio = (k:string, lang:string) => authors[k].bio[lang] ?? authors[k].bio.en;
