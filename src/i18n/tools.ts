// id, group, es name, es text, en name, en text. Other languages fall back to English until translated.
export const groups = {
 Organise:{es:'Organizar',en:'Organise'}, Optimise:{es:'Optimizar',en:'Optimise'}, Convert:{es:'Convertir',en:'Convert'}, Security:{es:'Seguridad',en:'Security'}, Tiny:{es:'Mini herramientas',en:'Tiny tools'}
} as Record<string,Record<string,string>>;
export const tools = [
['merge','Organise','Unir PDF','Junta varios PDF en uno solo, en el orden que quieras.','Merge PDF','Put several PDFs together into one, in any order you like.'],
['split','Organise','Dividir PDF','Saca solo las páginas que necesitas.','Split PDF','Take out just the pages you need.'],
['rotate','Organise','Rotar PDF','¿Una página quedó de lado? Enderézala.','Rotate PDF','Page came out sideways? Turn it the right way.'],
['reorder','Organise','Reordenar páginas','Arrastra las páginas hasta dejarlas como quieres.','Reorder Pages','Drag your pages around until the order feels right.'],
['delete','Organise','Eliminar páginas','Quita las páginas que te sobran.','Delete Pages','Get rid of the pages you don’t need.'],
['numbers','Organise','Numerar páginas','Ponle número a cada página sin hacerlo a mano.','Add Page Numbers','Number every page without doing it by hand.'],
['watermark','Organise','Marca de agua','Marca tus páginas con tu texto o tu logo.','Add Watermark','Put your name or logo on your pages.'],
['crop','Organise','Recortar PDF','Recorta los bordes que sobran.','Crop PDF','Cut off the extra space around the edges.'],
['addpages','Organise','Añadir páginas de otro PDF','Mete páginas de un PDF dentro de otro.','Add Pages from Another PDF','Bring pages from one PDF into another.'],
['duplicate','Organise','Duplicar páginas','¿Necesitas una página dos veces? Cópiala.','Duplicate Pages','Need a page twice? Just copy it.'],
['nup','Organise','Varias páginas por hoja','Pon 2, 3, 4, 6, 8 o 9 páginas en una hoja y ahorra papel.','Multiple Pages per Sheet','Save paper by fitting 2, 3, 4, 6, 8 or 9 pages on one sheet.'],
['compress','Optimise','Comprimir PDF','Hazlo más liviano para que puedas enviarlo sin problemas.','Compress PDF','Make it smaller so it’s easy to email or upload.'],
['resize','Optimise','Cambiar tamaño de página','Ajusta tus páginas a A4, Carta u otro tamaño.','Change Page Size','Make your pages fit A4, Letter or whatever you need.'],
['margins','Optimise','Añadir márgenes','Dale a tus páginas un poco más de aire.','Add Margins','Give your pages a bit more breathing room.'],
['grey','Optimise','PDF en escala de grises','Pásalo a blanco y negro antes de imprimir.','Greyscale PDF','Switch to black and white before you print.'],
['flatten','Optimise','Aplanar PDF','Deja fijo lo que llenaste en el formulario.','Flatten PDF','Lock in what you filled, so nobody can change it easily.'],
['meta','Optimise','Quitar metadatos','Borra el autor y el título antes de compartirlo.','Remove Metadata','Remove your name and title details before sharing.'],
['jpg2pdf','Convert','JPG a PDF','Convierte tus fotos y escaneos en un PDF ordenado.','JPG to PDF','Turn your photos and scans into a neat PDF.'],
['pdf2jpg','Convert','PDF a JPG','Guarda cada página como una foto.','PDF to JPG','Save each page as a picture.'],
['word','Convert','PDF a Word','Pásalo a Word y edítalo como quieras.','PDF to Word','Turn it into a Word file you can edit.'],
['png2pdf','Convert','PNG a PDF','Convierte tus imágenes PNG en un PDF.','PNG to PDF','Turn your PNG images into a PDF.'],
['pdf2txt','Convert','PDF a texto','Copia todo el texto sin volver a escribirlo.','PDF to Text','Grab the text without typing it all again.'],
['txt2pdf','Convert','Texto a PDF','Convierte tus notas en un PDF.','Text to PDF','Turn your notes into a PDF.'],
['lock','Security','Proteger PDF','Ponle contraseña para que solo la vea quien tú quieras.','Protect PDF','Add a password so only the right people can open it.'],
['sign','Security','Firmar PDF','Firma sin imprimir nada.','Sign PDF','Sign it without printing anything.'],
['unlock','Security','Desbloquear PDF','Quita la contraseña, si ya la conoces.','Unlock PDF','Already know the password? Take it off.'],
['viewer','Tiny','Visor de PDF','Abre y lee tu PDF aquí mismo.','PDF Viewer','Open your PDF and read it right here.'],
['count','Tiny','Contador de páginas','Mira al instante cuántas páginas tiene.','Page Counter','See how many pages it has in a second.'],
['info','Tiny','Información del PDF','Mira quién lo hizo y cuándo.','PDF Info','See who made it and when.'],
['pagesize','Tiny','Tamaño de página','¿Es A4 o Carta? Compruébalo aquí.','Page Size Checker','Not sure if it’s A4 or Letter? Check here.'],
['reverse','Tiny','Invertir páginas','Dale la vuelta al orden: la última queda primero.','Reverse Pages','Flip the order, so the last page comes first.'],
['blank','Tiny','Añadir página en blanco','Deja una página vacía donde la necesites.','Add Blank Page','Slip in an empty page wherever you want one.'],
['oddeven','Tiny','Páginas pares o impares','Quédate solo con las pares o las impares.','Odd or Even Pages','Keep only the odd pages, or only the even ones.'],
['first','Tiny','Solo la primera página','Guarda solo la primera página.','First Page Only','Save just the first page on its own.'],
['images','Tiny','Extraer imágenes','Saca las fotos que vienen dentro del PDF.','Extract Images','Pull the pictures out of your PDF.']
].map(([id,g,en1,en2,x1,x2])=>({id,group:g,es:{n:en1,d:en2},en:{n:x1,d:x2}})) as any[];
export const tl = (tool:any,l:string)=> tool[l] ?? tool.en;
