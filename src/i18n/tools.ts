// id, group, es name, es text, en name, en text. Other languages fall back to English until translated.
export const groups = {
 Organise:{es:'Organizar',en:'Organise'}, Optimise:{es:'Optimizar',en:'Optimise'}, Convert:{es:'Convertir',en:'Convert'}, Security:{es:'Seguridad',en:'Security'}, Tiny:{es:'Mini herramientas',en:'Tiny tools'}
} as Record<string,Record<string,string>>;
export const tools = [
['merge','Organise','Unir PDF','Junta varios PDF en un archivo.','Merge PDF','Join several PDFs into one file.'],
['split','Organise','Dividir PDF','Extrae páginas o rangos.','Split PDF','Pull out pages or page ranges.'],
['rotate','Organise','Rotar PDF','Corrige páginas torcidas o al revés.','Rotate PDF','Fix sideways or upside-down pages.'],
['reorder','Organise','Reordenar páginas','Arrastra las páginas a un nuevo orden.','Reorder Pages','Drag pages into a new order.'],
['delete','Organise','Eliminar páginas','Quita las páginas que no necesitas.','Delete Pages','Remove pages you do not need.'],
['numbers','Organise','Numerar páginas','Numera cada página.','Add Page Numbers','Number every page.'],
['watermark','Organise','Marca de agua','Pon texto o un logo en las páginas.','Add Watermark','Stamp text or a logo on pages.'],
['crop','Organise','Recortar PDF','Recorta los márgenes.','Crop PDF','Trim page margins.'],
['addpages','Organise','Añadir páginas de otro PDF','Inserta páginas de un PDF dentro de otro.','Add Pages from Another PDF','Insert pages from one PDF into another.'],
['duplicate','Organise','Duplicar páginas','Repite páginas para hacer copias.','Duplicate Pages','Repeat pages to make copies.'],
['nup','Organise','Varias páginas por hoja','Junta 2, 3, 4, 6, 8 o 9 páginas en una hoja.','Multiple Pages per Sheet','Fit 2, 3, 4, 6, 8 or 9 pages on one sheet (2-in-1, 3-in-1…).'],
['compress','Optimise','Comprimir PDF','Reduce el peso para subirlo o enviarlo.','Compress PDF','Make the file smaller for upload or email.'],
['resize','Optimise','Cambiar tamaño de página','Pasa tus páginas a A4, Carta u otro tamaño.','Change Page Size','Fit your pages to A4, Letter or another size.'],
['margins','Optimise','Añadir márgenes','Agrega espacio en blanco alrededor.','Add Margins','Add white space around each page.'],
['grey','Optimise','PDF en escala de grises','Pasa las páginas a blanco y negro.','Greyscale PDF','Turn colour pages black and white.'],
['flatten','Optimise','Aplanar PDF','Fija los campos de formulario en la página.','Flatten PDF','Lock filled form fields into the page.'],
['meta','Optimise','Quitar metadatos','Borra autor y título.','Remove Metadata','Clear author and title details.'],
['jpg2pdf','Convert','JPG a PDF','Convierte fotos y escaneos en PDF.','JPG to PDF','Turn photos and scans into a PDF.'],
['pdf2jpg','Convert','PDF a JPG','Guarda cada página como imagen.','PDF to JPG','Save each page as an image.'],
['word','Convert','PDF a Word','Obtén un documento editable.','PDF to Word','Get an editable document.'],
['png2pdf','Convert','PNG a PDF','Convierte imágenes PNG en PDF.','PNG to PDF','Turn PNG images into a PDF.'],
['pdf2txt','Convert','PDF a texto','Copia el texto de un PDF.','PDF to Text','Copy the text out of a PDF.'],
['txt2pdf','Convert','Texto a PDF','Crea un PDF desde un archivo de texto.','Text to PDF','Make a PDF from a text file.'],
['lock','Security','Proteger PDF','Ponle contraseña a tu archivo.','Protect PDF','Add a password to your file.'],
['sign','Security','Firmar PDF','Pon tu firma en una página.','Sign PDF','Place your signature on a page.'],
['unlock','Security','Desbloquear PDF','Quita una contraseña que conoces.','Unlock PDF','Remove a password you know.'],
['viewer','Tiny','Visor de PDF','Abre y lee un PDF en tu navegador.','PDF Viewer','Open and read a PDF right in your browser.'],
['count','Tiny','Contador de páginas','Mira cuántas páginas tiene un PDF.','Page Counter','See how many pages a PDF has.'],
['info','Tiny','Información del PDF','Revisa título, autor y fechas.','PDF Info','Check title, author and dates.'],
['pagesize','Tiny','Tamaño de página','Averigua si es A4, Carta u otro.','Page Size Checker','Find out if a page is A4, Letter or other.'],
['reverse','Tiny','Invertir páginas','Pon la última página primero.','Reverse Pages','Put the last page first.'],
['blank','Tiny','Añadir página en blanco','Inserta una página vacía.','Add Blank Page','Insert an empty page.'],
['oddeven','Tiny','Páginas pares o impares','Deja solo pares o impares.','Odd or Even Pages','Keep only odd or even pages.'],
['first','Tiny','Solo la primera página','Guarda la página uno aparte.','First Page Only','Save page one as its own file.'],
['images','Tiny','Extraer imágenes','Saca las imágenes de un PDF.','Extract Images','Pull pictures out of a PDF.']
].map(([id,g,en1,en2,x1,x2])=>({id,group:g,es:{n:en1,d:en2},en:{n:x1,d:x2}})) as any[];
export const tl = (tool:any,l:string)=> tool[l] ?? tool.en;
