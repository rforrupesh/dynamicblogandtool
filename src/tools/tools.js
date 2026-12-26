/* UnificarPDF tools: everything runs in the browser. Files are never uploaded. */
(()=>{
const drop=document.getElementById('drop');if(!drop)return;
const ID=drop.dataset.tool,LANG=(window.__U&&window.__U.lang)||'en',ES=LANG==='es';
const $=s=>document.querySelector(s);
const T=(en,es)=>ES&&es?es:en;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MULTI=['merge','jpg2pdf','png2pdf','addpages'];
const ACC={jpg2pdf:['.jpg','.jpeg'],png2pdf:['.png'],txt2pdf:['.txt','.text','.md','.csv'],merge:['.pdf','.jpg','.jpeg','.png']}[ID]||['.pdf'];
let files=[];

/* ---------- lazy libraries ---------- */
const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>no(new Error('load '+src));document.head.append(s)});
let _pl,_zip,_pj;
const PL=async()=>{if(!window.PDFLib)await script(__u('vendor/pdf-lib.min.js'));return window.PDFLib};
const ZIP=async()=>{if(!window.JSZip)await script(__u('vendor/jszip.min.js'));return window.JSZip};
const PJ=async()=>{if(!_pj){_pj=await import(__u('vendor/pdfjs/pdf.min.mjs'));_pj.GlobalWorkerOptions.workerSrc=__u('vendor/pdfjs/pdf.worker.min.mjs')}return _pj};
const PHONE=matchMedia('(max-width:700px)').matches;
const BC=new WeakMap();
const bytesOf=async f=>{let b=BC.get(f);if(!b){b=new Uint8Array(await f.arrayBuffer());BC.set(f,b)}return b};
const mb=n=>n>1048576?(n/1048576).toFixed(1)+' MB':Math.ceil(n/1024)+' KB';
const base=f=>f.name.replace(/\.[^.]+$/,'');

/* ---------- helpers ---------- */
function ranges(str,n,allowEmpty){
 str=(str||'').trim();if(!str){if(allowEmpty)return[...Array(n).keys()];throw new Error(T('Enter the pages, for example 1-3,5','Escribe las páginas, por ejemplo 1-3,5'))}
 const out=[];
 for(const part of str.split(/[,;\s]+/).filter(Boolean)){
  const m=part.match(/^(\d*)-(\d*)$/),one=part.match(/^\d+$/);
  let a,b;
  if(m){a=m[1]?+m[1]:1;b=m[2]?+m[2]:n}else if(one){a=b=+part}else throw new Error(T('Not a valid page list: ','Lista de páginas no válida: ')+part);
  if(a<1||a>n||b>n)throw new Error(T(`Page ${part} is outside this file (1-${n}).`,`La página ${part} está fuera del archivo (1-${n}).`));
  if(a>b)throw new Error(T('Not a valid page list: ','Lista de páginas no válida: ')+part);
  for(let i=a;i<=b;i++)out.push(i-1);
 }
 return out;
}
const inked=pages=>{pages.forEach(p=>{if(!p.node.Contents())p.drawRectangle({x:0,y:0,width:0,height:0,opacity:0})});return pages};
async function load(file,opts){const {PDFDocument}=await PL();
 try{return await PDFDocument.load(await bytesOf(file),{parseSpeed:5000,...(opts||{})})}
 catch(e){if(/encrypt/i.test(e.message))throw new Error(T('This PDF is password protected. Use the Unlock PDF tool first.','Este PDF tiene contraseña. Usa primero la herramienta Desbloquear PDF.'));throw new Error(T('This file could not be read as a PDF.','No se pudo leer este archivo como PDF.'))}}
const DOCS=new WeakMap();
async function openPdf(file,password){const pj=await PJ();const task=pj.getDocument({data:(await bytesOf(file)).slice(),password:password||undefined});
 try{return await task.promise}catch(e){if(e.name==='PasswordException')throw new Error(T('This PDF is password protected. Use the Unlock PDF tool first.','Este PDF tiene contraseña. Usa primero la herramienta Desbloquear PDF.'));throw new Error(T('This file could not be read as a PDF.','No se pudo leer este archivo como PDF.'))}}
function pjDoc(file,password){if(password)return openPdf(file,password);let p=DOCS.get(file);if(!p){p=openPdf(file);DOCS.set(file,p);p.catch(()=>DOCS.delete(file))}return p}
async function renderPage(doc,i,scale){const page=await doc.getPage(i);const vp=page.getViewport({scale});const c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);
 const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);await page.render({canvasContext:ctx,viewport:vp}).promise;return{c,ctx,w:vp.width/scale,h:vp.height/scale}}
const tl_=id=>document.querySelector('h1')?.firstChild?.textContent?.trim()||id;
const toBlob=(c,type,q)=>new Promise(r=>c.toBlob(r,type,q));
const pdfBlob=b=>new Blob([b],{type:'application/pdf'});
let cancelled=false;
const progress=(p)=>{if(ST.pv)return;if(cancelled)throw new Error('cancelled');PR.set(p)};
const mapPool=async(n,cnt,fn)=>{const out=new Array(n);let next=0,done=0;const w=async()=>{while(next<n){const i=next++;out[i]=await fn(i);progress(.05+.9*(++done/n))}};await Promise.all(Array.from({length:Math.min(cnt,n)},w));return out};
const CORES=PHONE?2:Math.max(2,Math.min(6,(navigator.hardwareConcurrency||4)-1));
async function lines(doc){ // text lines per page
 const pages=[];
 for(let i=1;i<=doc.numPages;i++){const page=await doc.getPage(i);const tc=await page.getTextContent();const rows=[];
  for(const it of tc.items){if(!('str' in it))continue;const y=Math.round(it.transform[5]);let r=rows.find(r=>Math.abs(r.y-y)<=3);if(!r){r={y,parts:[]};rows.push(r)}r.parts.push({x:it.transform[4],s:it.str,w:it.width||0})}
  rows.sort((a,b)=>b.y-a.y);
  pages.push(rows.map(r=>{r.parts.sort((a,b)=>a.x-b.x);let s='',end=null;for(const p of r.parts){if(end!==null&&p.x-end>1.5&&!s.endsWith(' ')&&!p.s.startsWith(' '))s+=' ';s+=p.s;end=p.x+p.w}return{y:r.y,t:s.trim()}}).filter(l=>l.t))}
 return pages}
const PAGES={A4:[595.28,841.89],Letter:[612,792],Legal:[612,1008],A3:[841.89,1190.55],A5:[419.53,595.28],Tabloid:[792,1224]};
function sizeName(w,h){const a=Math.min(w,h),b=Math.max(w,h);for(const[k,[pw,ph]]of Object.entries(PAGES))if(Math.abs(a-pw)<3&&Math.abs(b-ph)<3)return k;return null}

/* ---------- option fields per tool ---------- */
const F={
 split:[{k:'each',t:'check',l:T('Save each page as a separate file (ZIP)','Guardar cada página como archivo aparte (ZIP)')}],
 numbers:[{k:'pos',t:'select',l:T('Position','Posición'),o:[['bc',T('Bottom center','Abajo al centro')],['br',T('Bottom right','Abajo a la derecha')],['bl',T('Bottom left','Abajo a la izquierda')],['tc',T('Top center','Arriba al centro')],['tr',T('Top right','Arriba a la derecha')]]},{k:'fmt',t:'select',l:T('Format','Formato'),o:[['n','1, 2, 3'],['of',T('1 of N','1 de N')]]},{k:'start',t:'number',l:T('Start at','Empezar en'),def:1}],
 watermark:[{k:'text',t:'text',l:T('Watermark text','Texto de la marca de agua'),def:'CONFIDENTIAL'},{k:'size',t:'number',l:T('Size','Tamaño'),def:60},{k:'op',t:'select',l:T('Opacity','Opacidad'),o:[['.15','15%'],['.3','30%'],['.5','50%']]},{k:'angle',t:'select',l:T('Angle','Ángulo'),o:[['45','45°'],['0','0°'],['90','90°']]}],
 crop:[{k:'t',t:'number',l:T('Top (mm)','Arriba (mm)'),def:10},{k:'r',t:'number',l:T('Right (mm)','Derecha (mm)'),def:10},{k:'b',t:'number',l:T('Bottom (mm)','Abajo (mm)'),def:10},{k:'l',t:'number',l:T('Left (mm)','Izquierda (mm)'),def:10}],
 compress:[{k:'mode',t:'select',l:T('Level','Nivel'),o:[['light',T('Light: keeps text and quality','Ligera: conserva texto y calidad')],['med',T('Strong: pages become images (medium quality)','Fuerte: las páginas pasan a imagen (calidad media)')],['low',T('Maximum: pages become images (low quality)','Máxima: las páginas pasan a imagen (calidad baja)')]]}],
 jpg2pdf:[{k:'size',t:'select',l:T('Page size','Tamaño de página'),o:[['img',T('Same as the image','Igual a la imagen')],['A4','A4'],['Letter',T('Letter','Carta')]]}],
 png2pdf:[{k:'size',t:'select',l:T('Page size','Tamaño de página'),o:[['img',T('Same as the image','Igual a la imagen')],['A4','A4'],['Letter',T('Letter','Carta')]]}],
 pdf2jpg:[{k:'q',t:'select',l:T('Quality','Calidad'),o:[['2',T('High (2x)','Alta (2x)')],['1.5',T('Medium (1.5x)','Media (1.5x)')],['1',T('Small (1x)','Pequeña (1x)')]]}],
 lock:[{k:'pw',t:'password',l:T('Password','Contraseña')},{k:'pw2',t:'password',l:T('Repeat password','Repite la contraseña')}],
 unlock:[{k:'pw',t:'password',l:T('Current password','Contraseña actual')}],
 sign:[{k:'pad',t:'pad',l:T('Draw your signature','Dibuja tu firma')}],
 addpages:[{k:'where',t:'select',l:T('Insert','Insertar'),o:[['end',T('At the end','Al final')],['start',T('At the start','Al inicio')],['after',T('After page number…','Después de la página…')]]},{k:'at',t:'number',l:T('After page number','Después de la página número'),def:1},{k:'rng',t:'text',l:T('Pages to take from the other PDF (empty = all)','Páginas del otro PDF (vacío = todas)'),def:''}],
 duplicate:[{k:'rng',t:'text',l:T('Pages to copy (empty = all), e.g. 1-3,5','Páginas a copiar (vacío = todas), p. ej. 1-3,5'),def:''},{k:'times',t:'number',l:T('How many copies of each','Cuántas copias de cada una'),def:2},{k:'mode',t:'select',l:T('Order','Orden'),o:[['each',T('1,1,2,2,3,3 (each page repeated)','1,1,2,2,3,3 (cada página repetida)')],['set',T('1,2,3,1,2,3 (whole set repeated)','1,2,3,1,2,3 (todo el conjunto repetido)')]]}],
 nup:[{k:'per',t:'select',l:T('Pages per sheet','Páginas por hoja'),o:[['2','2 in 1'],['3','3 in 1'],['4','4 in 1'],['6','6 in 1'],['8','8 in 1'],['9','9 in 1']]},{k:'border',t:'check',l:T('Draw a thin border around each page','Dibujar un borde fino alrededor de cada página')}],
 resize:[{k:'to',t:'select',l:T('New size','Nuevo tamaño'),o:[['A4','A4'],['Letter',T('Letter','Carta')],['Legal','Legal'],['A3','A3'],['A5','A5'],['Tabloid','Tabloid']]}],
 margins:[{k:'mm',t:'number',l:T('Margin on every side (mm)','Margen en cada lado (mm)'),def:15}],
 blank:[{k:'n',t:'number',l:T('How many blank pages','Cuántas páginas en blanco'),def:1}],
 oddeven:[{k:'which',t:'select',l:T('Keep','Conservar'),o:[['odd',T('Odd pages (1, 3, 5...)','Páginas impares (1, 3, 5...)')],['even',T('Even pages (2, 4, 6...)','Páginas pares (2, 4, 6...)')]]}]
};
const opts={};
const ST={pg:[],slot:1,sig:null,wm:{cx:.5,cy:.5},bp:{page:0},doc:null};

/* ---------- advanced options (closed by default, so the panel stays short) ---------- */
const sel=(k,en,es,o)=>({k,t:'select',l:T(en,es),o:o.map(([v,a,b])=>[v,T(a,b)])});
const chk=(k,en,es)=>({k,t:'check',l:T(en,es)});
const num=(k,en,es,def)=>({k,t:'number',l:T(en,es),def});
const rngF=()=>({k:'pages',t:'text',l:T('Pages (empty = all), e.g. 1-3,5','Páginas (vacío = todas), p. ej. 1-3,5'),def:''});
const colF=()=>sel('color','Colour','Color',[['','Default','Predeterminado'],['#000000','Black','Negro'],['#d0021b','Red','Rojo'],['#0057b8','Blue','Azul']]);
const orient=()=>sel('orient','Orientation','Orientación',[['auto','Automatic','Automática'],['p','Portrait','Vertical'],['l','Landscape','Horizontal']]);
const imgAdv=()=>[num('imargin','Margin on A4 / Letter (points)','Margen en A4 / Carta (puntos)',24),orient()];
const ADV={
 merge:[sel('isize','Page size for images','Tamaño de página para imágenes',[['A4','A4','A4'],['img','Same as the image','Igual a la imagen']]),chk('duplex','Start each file on a new sheet (two-sided printing)','Cada archivo empieza en hoja nueva (impresión a doble cara)')],
 jpg2pdf:imgAdv(),png2pdf:imgAdv(),
 compress:[sel('cq','Picture quality (Strong / Maximum only)','Calidad de imagen (solo Fuerte / Máxima)',[['','Set by level','Según el nivel'],['.8','High','Alta'],['.5','Medium','Media'],['.3','Low','Baja']]),chk('cgrey','Black and white (Strong / Maximum only)','Blanco y negro (solo Fuerte / Máxima)')],
 grey:[sel('gs','Sharpness','Nitidez',[['1.6','Standard','Estándar'],['2.4','Sharp (bigger file)','Nítida (archivo más grande)'],['1.1','Small file','Archivo pequeño']])],
 pdf2jpg:[sel('ifmt','Picture format','Formato de imagen',[['jpg','JPG','JPG'],['png','PNG','PNG']]),rngF()],
 pdf2txt:[rngF(),chk('nohead','Leave out the page headings','Sin encabezados de página')],
 txt2pdf:[num('fs','Text size','Tamaño del texto',11),num('tm','Margin (points)','Margen (puntos)',54),sel('tsize','Page size','Tamaño de página',[['A4','A4','A4'],['Letter','Letter','Carta']])],
 numbers:[num('nfs','Text size','Tamaño del texto',11),colF(),chk('skip1','No number on the first page','Sin número en la primera página')],
 watermark:[colF(),rngF()],
 lock:[chk('noprint','Block printing','Bloquear impresión'),chk('nocopy','Block copying text','Bloquear copia de texto'),chk('noedit','Block editing','Bloquear edición')],
 nup:[orient(),num('gap','Space between pages (points)','Espacio entre páginas (puntos)',8)]
};
const rgbHex=(h,d)=>h?PDFLib.rgb(...[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255)):d;
const limit=(v,d,a,b)=>Math.max(a,Math.min(b,v===''||isNaN(+v)?d:+v));
const tick=()=>new Promise(r=>setTimeout(r));
function mkRow(f){
  const row=document.createElement('label');row.className='orow';row.htmlFor='o-'+f.k;
  if(f.t==='check'){row.innerHTML=`<input type="checkbox" id="o-${f.k}"> <span>${esc(f.l)}</span>`;row.className+=' ocheck'}
  else if(f.t==='select'){row.innerHTML=`<span>${esc(f.l)}</span><select id="o-${f.k}" class="form-select">${f.o.map(([v,n])=>`<option value="${v}">${esc(n)}</option>`).join('')}</select>`}
  else if(f.t==='pad'){row.innerHTML=`<span>${esc(f.l)}</span><canvas id="o-pad" width="360" height="130" class="pad" aria-label="${esc(f.l)}"></canvas><button type="button" class="yb sm" id="padclear">${T('Clear','Borrar')}</button>`;row.htmlFor='o-pad'}
  else row.innerHTML=`<span>${esc(f.l)}</span><input id="o-${f.k}" class="form-control" type="${f.t}" ${f.ph?`placeholder="${esc(f.ph)}"`:''} ${f.def!==undefined?`value="${esc(f.def)}"`:''} autocomplete="off">`;
  return row}
function buildOpts(){
 const box=document.createElement('div');box.id='opts';box.className='opts';
 (F[ID]||[]).forEach(f=>box.append(mkRow(f)));
 if(!['viewer','count','info','pagesize'].includes(ID)){const d=document.createElement('details');d.className='adv';d.innerHTML=`<summary>⚙ ${T('Advanced options','Opciones avanzadas')}</summary>`;
  [...(ADV[ID]||[]),{k:'outname',t:'text',l:T('Output file name','Nombre del archivo final'),ph:T('Automatic','Automático')}].forEach(f=>d.append(mkRow(f)));box.append(d)}
 return box}
const get=k=>{const e=document.getElementById('o-'+k);return e?(e.type==='checkbox'?e.checked:e.value):''};
/* signature pad */
function initPad(){const c=document.getElementById('o-pad');if(!c)return;const x=c.getContext('2d');x.lineWidth=3;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#111';let d=false,drawn=false;
 const p=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]};
 c.style.touchAction='none';
 c.addEventListener('pointerdown',e=>{d=true;c.setPointerCapture(e.pointerId);const[a,b]=p(e);x.beginPath();x.moveTo(a,b);x.lineTo(a+.1,b+.1);x.stroke();drawn=true});
 c.addEventListener('pointermove',e=>{if(!d)return;const[a,b]=p(e);x.lineTo(a,b);x.stroke()});
 const up=()=>d=false;c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 document.getElementById('padclear').onclick=()=>{x.clearRect(0,0,c.width,c.height);drawn=false};
 c.isDrawn=()=>drawn}

/* ---------- the tools ---------- */
const R={};
R.merge=async()=>{const{PDFDocument}=await PL();const out=await PDFDocument.create();let i=0;
 for(const f of files){await tick();if(get('duplex')&&out.getPageCount()%2){const l=out.getPage(out.getPageCount()-1).getSize();out.addPage([l.width,l.height])}
  if(isImg(f)){let im;try{im=await out.embedJpg(await bitmapJpg(f))}catch(e){throw new Error(T('Could not read image: ','No se pudo leer la imagen: ')+f.name)}
   const own=get('isize')==='img';let[pw,ph]=own?[im.width,im.height]:PAGES.A4;if(!own&&im.width>im.height)[pw,ph]=[ph,pw];const m=own?0:24,s=Math.min((pw-2*m)/im.width,(ph-2*m)/im.height),w=im.width*s,h=im.height*s,pg=out.addPage([pw,ph]);pg.drawImage(im,{x:(pw-w)/2,y:(ph-h)/2,width:w,height:h});rotPg(pg,f,0);progress(++i/files.length);continue}
  const src=await load(f),rm=PGX.get(f),idx=src.getPageIndices().filter(k=>!(rm&&rm.has(k)));if(idx.length)(await out.copyPages(src,idx)).forEach((p,q)=>{rotPg(p,f,idx[q]);out.addPage(p)});progress(++i/files.length)}
  if(!out.getPageCount())throw new Error(T('Every page was removed. Keep at least one page.','Se quitaron todas las páginas. Deja al menos una.'));
 return[{name:'merged.pdf',blob:pdfBlob(await out.save({objectsPerTick:5000}))}]};
const PLr=(pg,r)=>PDFLib.degrees(((pg.getRotation().angle+r)%360+360)%360);
const pgOf=i=>ST.pg.find(p=>p.i===i);
const mkDoc=async(s,idx)=>{const{PDFDocument}=await PL();idx=idx.filter(i=>!(pgOf(i)&&pgOf(i).del));if(!idx.length)throw new Error(T('You cannot delete every page.','No puedes eliminar todas las páginas.'));const d=await PDFDocument.create();(await d.copyPages(s,idx)).forEach((p,k)=>{const r=pgOf(idx[k])&&pgOf(idx[k]).rot;if(r)p.setRotation(PLr(p,r));d.addPage(p)});return d};
const MM=2.83465;
const rotPg=(p,f,k)=>{const m=PGR.get(f),r=((m&&m.get(k))||0)+(ROT.get(f)||0);if(r%360)p.setRotation(PDFLib.degrees(((p.getRotation().angle+r)%360+360)%360))};
R.addpages=async()=>{const d=await load(files[0]);{const rm=PGX.get(files[0]);if(rm)[...rm].sort((a,b)=>b-a).forEach(k=>{if(d.getPageCount()>1&&k<d.getPageCount())d.removePage(k)})}const n0=d.getPageCount();let pos=get('where')==='start'?0:get('where')==='after'?Math.max(0,Math.min(n0,Math.round(+get('at')||0))):n0;
 for(let i=1;i<files.length;i++){const s=await load(files[i]);const rm=PGX.get(files[i]),idx=ranges(get('rng'),s.getPageCount(),true).filter(k=>!(rm&&rm.has(k)));(await d.copyPages(s,idx)).forEach((p,q)=>{rotPg(p,files[i],idx[q]);d.insertPage(pos++,p)});progress(i/(files.length-1))}
 return[{name:base(files[0])+'-added.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.duplicate=async()=>{const s=await load(files[0]);const n=s.getPageCount();const chosen=ranges(get('rng'),n,true);const k=Math.max(1,Math.min(20,Math.round(+get('times')||2)));const sel=new Set(chosen),last=Math.max(...chosen),each=get('mode')!=='set',idx=[];
 for(let p=0;p<n;p++){if(!sel.has(p)){idx.push(p);continue}if(each)for(let i=0;i<k;i++)idx.push(p);else{idx.push(p);if(p===last)for(let i=1;i<k;i++)idx.push(...chosen)}}
 if(idx.length>3000)throw new Error(T('That would make too many pages.','Eso crearía demasiadas páginas.'));
 const d=await mkDoc(s,idx);return[{name:base(files[0])+'-copies.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.nup=async()=>{const{PDFDocument,rgb}=await PL();const s=await load(files[0]);const d=await PDFDocument.create();const per=+get('per')||4;
 const L={2:[2,1,true],3:[3,1,true],4:[2,2,false],6:[3,2,true],8:[4,2,true],9:[3,3,false]}[per]||[2,2,false];let[cols,rows,land]=L;const o=get('orient');if((o==='p'&&land)||(o==='l'&&!land)){land=!land;[cols,rows]=[rows,cols]}const sw=land?841.89:595.28,sh=land?595.28:841.89,m=18,gap=limit(get('gap'),8,0,60);
 const emb=await d.embedPages(inked(ST.pv?s.getPages().slice(0,per*2):s.getPages()));const cw=(sw-2*m-gap*(cols-1))/cols,ch=(sh-2*m-gap*(rows-1))/rows;
 for(let i=0;i<emb.length;i+=per){const pg=d.addPage([sw,sh]);for(let k=0;k<per&&i+k<emb.length;k++){const e=emb[i+k],sc=Math.min(cw/e.width,ch/e.height),w=e.width*sc,h=e.height*sc;const c=k%cols,r=Math.floor(k/cols);
   const x=m+c*(cw+gap)+(cw-w)/2,y=sh-m-r*(ch+gap)-ch+(ch-h)/2;pg.drawPage(e,{x,y,width:w,height:h});if(get('border'))pg.drawRectangle({x,y,width:w,height:h,borderColor:rgb(.6,.6,.6),borderWidth:.5})}
  progress(Math.min(1,(i+per)/emb.length))}
 return[{name:base(files[0])+'-'+per+'up.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.resize=async()=>{const{PDFDocument}=await PL();const s=await load(files[0]);const d=await PDFDocument.create();const[a,b]=PAGES[get('to')]||PAGES.A4;const pgs=ST.pv?s.getPages().slice(0,2):s.getPages();const emb=await d.embedPages(inked(pgs));
 emb.forEach((e,i)=>{const land=e.width>e.height;const tw=land?b:a,th=land?a:b;const sc=Math.min(tw/e.width,th/e.height),w=e.width*sc,h=e.height*sc;d.addPage([tw,th]).drawPage(e,{x:(tw-w)/2,y:(th-h)/2,width:w,height:h})});
 return[{name:base(files[0])+'-'+get('to')+'.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.margins=async()=>{const{PDFDocument}=await PL();const s=await load(files[0]);const d=await PDFDocument.create();const m=Math.max(0,Math.min(200,+get('mm')||0))*MM;if(!m)throw new Error(T('Enter a margin bigger than 0.','Escribe un margen mayor que 0.'));
 const emb=await d.embedPages(inked(ST.pv?s.getPages().slice(0,2):s.getPages()));emb.forEach(e=>d.addPage([e.width+2*m,e.height+2*m]).drawPage(e,{x:m,y:m}));
 return[{name:base(files[0])+'-margins.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.split=async()=>{const{PDFDocument}=await PL();const src=await load(files[0]);const sp=ST.pg.filter(p=>p.sel&&!p.del);const idx=sp.map(p=>p.i);if(!idx.length)throw new Error(T('Choose at least one page to extract.','Elige al menos una página para extraer.'));
 if(get('each')){const Z=await ZIP();const z=new Z();for(let k=0;k<idx.length;k++){const d=await PDFDocument.create();d.addPage((await d.copyPages(src,[idx[k]]))[0]);z.file(`${base(files[0])}-${idx[k]+1}.pdf`,await d.save({objectsPerTick:5000}));progress((k+1)/idx.length)}
  return[{name:base(files[0])+'-pages.zip',blob:await z.generateAsync({type:'blob'})}]}
 const d=await PDFDocument.create();(await d.copyPages(src,idx)).forEach((p,k)=>{if(sp[k].rot)p.setRotation(PLr(p,sp[k].rot));d.addPage(p)});return[{name:base(files[0])+'-split.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
const moved=()=>ST.pg.some((p,k)=>p.i!==k);
R.rotate=async()=>{if(!ST.pg.some(p=>p.rot%360||p.del)&&!moved())throw new Error(T('Rotate at least one page first.','Gira primero al menos una página.'));const s=await load(files[0]);const d=await mkDoc(s,ST.pg.map(p=>p.i));return[{name:base(files[0])+'-rotated.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.reorder=async()=>{const{PDFDocument}=await PL();const src=await load(files[0]);const d=await PDFDocument.create();const kp=ST.pg.filter(p=>!p.del);if(!kp.length)throw new Error(T('You cannot delete every page.','No puedes eliminar todas las páginas.'));(await d.copyPages(src,kp.map(p=>p.i))).forEach((p,k)=>{if(kp[k].rot)p.setRotation(PLr(p,kp[k].rot));d.addPage(p)});return[{name:base(files[0])+'-reordered.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.delete=async()=>{if(!ST.pg.some(p=>p.del)&&!moved())throw new Error(T('Click the pages you want to delete.','Haz clic en las páginas que quieres eliminar.'));const s=await load(files[0]);const d=await mkDoc(s,ST.pg.map(p=>p.i));return[{name:base(files[0])+'-edited.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.numbers=async()=>{const{StandardFonts,rgb}=await PL();const d=await load(files[0]);const f=await d.embedFont(StandardFonts.Helvetica);const pos=get('pos'),fmt=get('fmt'),st=+get('start')||1,N=d.getPageCount(),fs=limit(get('nfs'),11,6,48);
 d.getPages().forEach((p,i)=>{if(!i&&get('skip1'))return;const{width:w,height:h}=p.getSize();const s=fmt==='of'?`${i+st} ${T('of','de')} ${N+st-1}`:String(i+st);const tw=f.widthOfTextAtSize(s,fs);
  const x=pos.endsWith('c')?(w-tw)/2:pos.endsWith('r')?w-tw-36:36,y=pos.startsWith('b')?28:h-27-fs;p.drawText(s,{x,y,size:fs,font:f,color:rgbHex(get('color'),rgb(.2,.2,.2))})});
 return[{name:base(files[0])+'-numbered.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.watermark=async()=>{const{StandardFonts,rgb,degrees}=await PL();const d=await load(files[0]);const f=await d.embedFont(StandardFonts.HelveticaBold);const txt=get('text').trim();if(!txt)throw new Error(T('Write the watermark text.','Escribe el texto de la marca de agua.'));
 const size=+get('size')||60,op=+get('op'),ang=+get('angle');const clean=[...txt].filter(c=>{try{f.encodeText(c);return true}catch(e){return false}}).join('')||'*';
 const pick=new Set(ranges(get('pages'),d.getPageCount(),true));d.getPages().forEach((p,i)=>{if(!pick.has(i))return;const{width:w,height:h}=p.getSize();const tw=f.widthOfTextAtSize(clean,size),r=ang*Math.PI/180;
  const cx=ST.wm.cx*w,cy=(1-ST.wm.cy)*h,x=cx-(tw/2)*Math.cos(r)+(size/3)*Math.sin(r),y=cy-(tw/2)*Math.sin(r)-(size/3)*Math.cos(r);p.drawText(clean,{x,y,size,font:f,color:rgbHex(get('color'),rgb(.45,.45,.5)),opacity:op,rotate:degrees(ang)})});
 return[{name:base(files[0])+'-watermark.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.crop=async()=>{const d=await load(files[0]);const k=72/25.4,t=+get('t')*k,r=+get('r')*k,b=+get('b')*k,l=+get('l')*k;
 d.getPages().forEach(p=>{const{x,y,width:w,height:h}=p.getMediaBox();if(w-l-r<20||h-t-b<20)throw new Error(T('The margins are too large for this page.','Los márgenes son demasiado grandes para esta página.'));p.setCropBox(x+l,y+b,w-l-r,h-t-b)});
 return[{name:base(files[0])+'-cropped.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
async function rasterPdf(file,scale,type,q,grey){const{PDFDocument}=await PL();const doc=await pjDoc(file);
 const jpgs=await mapPool(doc.numPages,CORES,async i=>{const{c,ctx,w,h}=await renderPage(doc,i+1,scale);
  if(grey){const im=ctx.getImageData(0,0,c.width,c.height),px=im.data;for(let k=0;k<px.length;k+=4){const g=(px[k]*77+px[k+1]*150+px[k+2]*29)>>8;px[k]=px[k+1]=px[k+2]=g}ctx.putImageData(im,0,0)}
  const jb=await toBlob(c,'image/jpeg',q);c.width=c.height=0;return{b:new Uint8Array(await jb.arrayBuffer()),w,h}});
 const out=await PDFDocument.create();for(const j of jpgs){const img=await out.embedJpg(j.b);out.addPage([j.w,j.h]).drawImage(img,{x:0,y:0,width:j.w,height:j.h})}
 return out.save()}
R.compress=async()=>{const mode=get('mode');const orig=files[0].size;let bytes;
 if(mode==='light'){const d=await load(files[0],{updateMetadata:false});bytes=await d.save({useObjectStreams:true})}
 else bytes=await rasterPdf(files[0],mode==='med'?1.4:1,'jpeg',+get('cq')||(mode==='med'?.62:.4),!!get('cgrey'));
 if(bytes.length>=orig)return[{name:base(files[0])+'-compressed.pdf',blob:pdfBlob(bytes),note:T('This file was already small, so the result is not smaller. Try a stronger level.','Este archivo ya era liviano, así que no se redujo. Prueba un nivel más fuerte.')}];
 return[{name:base(files[0])+'-compressed.pdf',blob:pdfBlob(bytes),note:`${mb(orig)} → ${mb(bytes.length)} (−${Math.round((1-bytes.length/orig)*100)}%)`}]};
R.grey=async()=>[{name:base(files[0])+'-grey.pdf',blob:pdfBlob(await rasterPdf(files[0],+get('gs')||1.6,'jpeg',.85,true)),note:T('Pages are converted to images, so the text can no longer be selected.','Las páginas pasan a imagen, así que el texto ya no se puede seleccionar.')}];
R.flatten=async()=>{const d=await load(files[0]);const form=d.getForm();const n=form.getFields().length;form.flatten();return[{name:base(files[0])+'-flat.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000})),note:n?T(`${n} form fields flattened.`,`${n} campos de formulario aplanados.`):T('This file had no form fields.','Este archivo no tenía campos de formulario.')}]};
R.meta=async()=>{const{PDFDocument}=await PL();const d=await load(files[0],{updateMetadata:false});d.setTitle('');d.setAuthor('');d.setSubject('');d.setKeywords([]);d.setCreator('');d.setProducer('');
 return[{name:base(files[0])+'-clean.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000})),note:T('Title, author, subject, keywords, creator and producer were cleared.','Se borraron título, autor, asunto, palabras clave, creador y productor.')}]};
async function bitmapJpg(file){const bm=await createImageBitmap(file,{imageOrientation:'from-image'});const c=document.createElement('canvas');c.width=bm.width;c.height=bm.height;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bm,0,0);bm.close();const b=await toBlob(c,'image/jpeg',.92);c.width=c.height=0;return new Uint8Array(await b.arrayBuffer())}
const ROT=new WeakMap();
async function imgs2pdf(png){const{PDFDocument}=await PL();const d=await PDFDocument.create();const sz=get('size');let i=0;
 for(const f of files){await tick();let im;try{const r=ROT.get(f)||0;if(r){const bm=await createImageBitmap(f),odd=r%180,c=document.createElement('canvas');c.width=odd?bm.height:bm.width;c.height=odd?bm.width:bm.height;const x=c.getContext('2d');x.translate(c.width/2,c.height/2);x.rotate(r*Math.PI/180);x.drawImage(bm,-bm.width/2,-bm.height/2);bm.close();const bl=await toBlob(c,png?'image/png':'image/jpeg',.92);c.width=c.height=0;const by=new Uint8Array(await bl.arrayBuffer());im=png?await d.embedPng(by):await d.embedJpg(by)}else im=png?await d.embedPng(await bytesOf(f)):await d.embedJpg(await bitmapJpg(f))}catch(e){throw new Error(T('Could not read image: ','No se pudo leer la imagen: ')+f.name)}
  if(sz==='img'){d.addPage([im.width,im.height]).drawImage(im,{x:0,y:0,width:im.width,height:im.height})}
  else{let[pw,ph]=PAGES[sz];const o=get('orient');if(o==='l'||(o!=='p'&&im.width>im.height))[pw,ph]=[ph,pw];const m=limit(get('imargin'),24,0,150),s=Math.min((pw-2*m)/im.width,(ph-2*m)/im.height),w=im.width*s,h=im.height*s;d.addPage([pw,ph]).drawImage(im,{x:(pw-w)/2,y:(ph-h)/2,width:w,height:h})}
  progress(++i/files.length)}
 return[{name:'images.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]}
R.jpg2pdf=()=>imgs2pdf(false);R.png2pdf=()=>imgs2pdf(true);
R.pdf2jpg=async()=>{const doc=await pjDoc(files[0]),sc=+get('q');const png=get('ifmt')==='png',ext=png?'.png':'.jpg',pick=ranges(get('pages'),doc.numPages,true);
 const out=await mapPool(pick.length,CORES,async i=>{const{c}=await renderPage(doc,pick[i]+1,sc);const blob=await toBlob(c,png?'image/png':'image/jpeg',.92);c.width=c.height=0;return{name:`${base(files[0])}-${pick[i]+1}${ext}`,blob}});
 if(out.length===1)return out;const Z=await ZIP();const z=new Z();out.forEach(o=>z.file(o.name,o.blob,{compression:'STORE'}));return[{name:base(files[0])+'-images.zip',blob:await z.generateAsync({type:'blob',compression:'STORE'})}]};
R.pdf2txt=async()=>{const doc=await pjDoc(files[0]);const all=await lines(doc),pick=ranges(get('pages'),all.length,true),pages=pick.map(k=>all[k]);const txt=pages.map((p,i)=>(pages.length>1&&!get('nohead')?`--- ${T('Page','Página')} ${pick[i]+1} ---\n`:'')+p.map(l=>l.t).join('\n')).join('\n\n');
 if(!txt.replace(/---.*---|\s/g,''))throw new Error(T('No text found. This PDF may be a scan (pictures of pages).','No se encontró texto. Este PDF puede ser un escaneo (imágenes de páginas).'));
 return[{name:base(files[0])+'.txt',blob:new Blob([txt],{type:'text/plain;charset=utf-8'})}]};
R.word=async()=>{const doc=await pjDoc(files[0]);const pages=await lines(doc);let html='';let any=false;
 pages.forEach((p,i)=>{let prev=null;p.forEach(l=>{any=true;const gap=prev!==null&&prev-l.y>22;html+=(gap?'<p>&nbsp;</p>':'')+`<p style="margin:0">${esc(l.t)}</p>`;prev=l.y});if(i<pages.length-1)html+='<br clear="all" style="page-break-before:always">'});
 if(!any)throw new Error(T('No text found. This PDF may be a scan (pictures of pages).','No se encontró texto. Este PDF puede ser un escaneo (imágenes de páginas).'));
 const doc2=`<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${esc(base(files[0]))}</title></head><body style="font-family:Calibri,Arial,sans-serif;font-size:11pt">${html}</body></html>`;
 return[{name:base(files[0])+'.doc',blob:new Blob(['\ufeff',doc2],{type:'application/msword'}),note:T('Text only: pictures and the exact layout are not kept. Open it with Word.','Solo texto: no se conservan las imágenes ni el diseño exacto. Ábrelo con Word.')}]};
R.txt2pdf=async()=>{const{PDFDocument,StandardFonts,rgb}=await PL();const d=await PDFDocument.create();const f=await d.embedFont(StandardFonts.Helvetica);const text=(await files[0].text()).replace(/\r\n?/g,'\n').replace(/\t/g,'    ');
 const [W,H]=PAGES[get('tsize')]||PAGES.A4,m=limit(get('tm'),54,0,200),size=limit(get('fs'),11,6,48),lh=size*15/11,maxW=W-2*m;const safe=s=>[...s].map(c=>{try{f.encodeText(c);return c}catch(e){return '?'}}).join('');
 let page=d.addPage([W,H]),y=H-m;const put=s=>{if(y<m){page=d.addPage([W,H]);y=H-m}if(s)page.drawText(s,{x:m,y,size,font:f,color:rgb(.1,.1,.1)});y-=lh};
 for(const raw of text.split('\n')){const line=safe(raw);if(!line){put('');continue}let cur='';
  for(const word of line.split(' ')){const t=cur?cur+' '+word:word;if(f.widthOfTextAtSize(t,size)<=maxW)cur=t;else{if(cur)put(cur);let w=word;while(f.widthOfTextAtSize(w,size)>maxW){let k=w.length;while(k>1&&f.widthOfTextAtSize(w.slice(0,k),size)>maxW)k--;put(w.slice(0,k));w=w.slice(k)}cur=w}}
  put(cur)}
 return[{name:base(files[0])+'.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
async function qpdf(){const m=await import(__u('vendor/qpdf/qpdf.mjs'));return m.default({locateFile:()=>__u('vendor/qpdf/qpdf.wasm'),print:()=>{},printErr:()=>{}})}
R.lock=async()=>{const p=get('pw'),p2=get('pw2');if(p.length<1)throw new Error(T('Write a password.','Escribe una contraseña.'));if(p!==p2)throw new Error(T('The passwords do not match.','Las contraseñas no coinciden.'));
 const q=await qpdf();q.FS.writeFile('/in.pdf',await bytesOf(files[0]));const deny=[get('noprint')&&'--print=none',get('nocopy')&&'--extract=n',get('noedit')&&'--modify=none'].filter(Boolean);const owner=deny.length?[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join(''):p;
 try{q.callMain(['--encrypt',p,owner,'256',...deny,'--','/in.pdf','/out.pdf'])}catch(e){}
 let out;try{out=q.FS.readFile('/out.pdf')}catch(e){throw new Error(T('Could not protect this file.','No se pudo proteger este archivo.'))}
 return[{name:base(files[0])+'-protected.pdf',blob:pdfBlob(out),note:T('Keep your password safe. It cannot be recovered.','Guarda bien tu contraseña. No se puede recuperar.')}]};
R.unlock=async()=>{const p=get('pw');const q=await qpdf();q.FS.writeFile('/in.pdf',await bytesOf(files[0]));
 try{q.callMain(['--password='+p,'--decrypt','/in.pdf','/out.pdf'])}catch(e){}
 let out;try{out=q.FS.readFile('/out.pdf')}catch(e){throw new Error(T('Wrong password, or this file is not protected.','Contraseña incorrecta, o este archivo no tiene protección.'))}
 return[{name:base(files[0])+'-unlocked.pdf',blob:pdfBlob(out)}]};
R.sign=async()=>{const sg=ST.sig;if(!sg)throw new Error(T('Draw your signature first.','Dibuja primero tu firma.'));
 const d=await load(files[0]);const n=d.getPageCount();const pi=ST.bp.page;const png=await d.embedPng(new Uint8Array(await (await fetch(sg.url)).arrayBuffer()));const pg=d.getPage(pi),{width:W,height:H}=pg.getSize();
 const w=sg.w*W,h=w*sg.ar;pg.drawImage(png,{x:sg.x*W,y:H-sg.y*H-h,width:w,height:h});return[{name:base(files[0])+'-signed.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.reverse=async()=>{const s=await load(files[0]);const d=await mkDoc(s,ST.pg.map(p=>p.i));return[{name:base(files[0])+'-reversed.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.blank=async()=>{const d=await load(files[0]);const n=d.getPageCount(),after=Math.max(0,Math.min(n,ST.slot)),k=Math.max(1,Math.min(50,+get('n')||1));
 const ref=d.getPage(Math.min(Math.max(after-1,0),n-1)).getSize();ST.pg.filter(p=>p.rot%360).forEach(p=>{const pg=d.getPage(p.i);pg.setRotation(PDFLib.degrees(((pg.getRotation().angle+p.rot)%360+360)%360))});let af=after;const dl=ST.pg.filter(p=>p.del).map(p=>p.i).sort((a,b)=>b-a);if(dl.length>=n)throw new Error(T('You cannot delete every page.','No puedes eliminar todas las páginas.'));for(let i=0;i<k;i++)d.insertPage(after+i,[ref.width,ref.height]);dl.forEach(i=>{d.removePage(i<after?i:i+k);if(i<after)af--});return[{name:base(files[0])+'-blank.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.oddeven=async()=>{const{PDFDocument}=await PL();const s=await load(files[0]);const keep=ST.pg.map(p=>p.i).filter(i=>get('which')==='odd'?i%2===0:i%2===1);if(!keep.length)throw new Error(T('There are no pages of that kind in this file.','No hay páginas de ese tipo en este archivo.'));
 const d=await mkDoc(s,keep);return[{name:base(files[0])+'-'+get('which')+'.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.first=async()=>{const{PDFDocument}=await PL();const s=await load(files[0]);const d=await mkDoc(s,[ST.pg[0].i]);return[{name:base(files[0])+'-page1.pdf',blob:pdfBlob(await d.save({objectsPerTick:5000}))}]};
R.count=async()=>{const d=await load(files[0]);return{info:[[T('File','Archivo'),files[0].name],[T('Pages','Páginas'),d.getPageCount()],[T('Size','Tamaño'),mb(files[0].size)]]}};
R.info=async()=>{const d=await load(files[0],{updateMetadata:false});const dt=x=>x?x.toLocaleString(ES?'es-CO':undefined):'-';const kw=d.getKeywords();
 return{info:[[T('File','Archivo'),files[0].name],[T('Title','Título'),d.getTitle()||'-'],[T('Author','Autor'),d.getAuthor()||'-'],[T('Subject','Asunto'),d.getSubject()||'-'],[T('Keywords','Palabras clave'),kw||'-'],[T('Created with','Creado con'),d.getCreator()||'-'],[T('Producer','Productor'),d.getProducer()||'-'],[T('Created','Creado'),dt(d.getCreationDate())],[T('Modified','Modificado'),dt(d.getModificationDate())],[T('Pages','Páginas'),d.getPageCount()],[T('Size','Tamaño'),mb(files[0].size)]]}};
R.pagesize=async()=>{const d=await load(files[0]);const g={};d.getPages().forEach((p,i)=>{const{width:w,height:h}=p.getSize();const key=Math.round(w)+'x'+Math.round(h);(g[key]=g[key]||{w,h,pages:[]}).pages.push(i+1)});
 return{info:Object.values(g).map(o=>{const nm=sizeName(o.w,o.h),mm=`${(o.w/72*25.4).toFixed(0)} × ${(o.h/72*25.4).toFixed(0)} mm`;return[(nm||T('Custom','Personalizado'))+` (${mm})`,T('pages ','páginas ')+(o.pages.length>12?o.pages.slice(0,12).join(', ')+'…':o.pages.join(', '))]})}};
R.images=async()=>{const pj=await PJ();const doc=await pjDoc(files[0]);const out=[];const seen=new Set();
 for(let i=1;i<=doc.numPages;i++){const page=await doc.getPage(i);const ops=await page.getOperatorList();
  for(let k=0;k<ops.fnArray.length;k++){if(ops.fnArray[k]!==pj.OPS.paintImageXObject&&ops.fnArray[k]!==pj.OPS.paintInlineImageXObject)continue;
   let img;if(ops.fnArray[k]===pj.OPS.paintInlineImageXObject)img=ops.argsArray[k][0];else{const nm=ops.argsArray[k][0];if(seen.has(nm))continue;seen.add(nm);img=await new Promise(r=>{try{page.objs.get(nm,r)}catch(e){r(null)}})}
   if(!img||!img.width||img.width<24||img.height<24)continue;
   const c=document.createElement('canvas');c.width=img.width;c.height=img.height;const x=c.getContext('2d');
   if(img.bitmap)x.drawImage(img.bitmap,0,0);
   else if(img.data){const id=x.createImageData(img.width,img.height),o=id.data,s=img.data;
    if(img.kind===3||s.length===img.width*img.height*4)o.set(s);
    else if(img.kind===2||s.length===img.width*img.height*3){for(let p=0,q=0;p<s.length;p+=3,q+=4){o[q]=s[p];o[q+1]=s[p+1];o[q+2]=s[p+2];o[q+3]=255}}
    else if(s.length===img.width*img.height){for(let p=0,q=0;p<s.length;p++,q+=4){o[q]=o[q+1]=o[q+2]=s[p];o[q+3]=255}}
    else{const rb=Math.ceil(img.width/8);for(let yy=0;yy<img.height;yy++)for(let xx=0;xx<img.width;xx++){const v=(s[yy*rb+(xx>>3)]>>(7-(xx&7)))&1?255:0,q=(yy*img.width+xx)*4;o[q]=o[q+1]=o[q+2]=v;o[q+3]=255}}
    x.putImageData(id,0,0)}else continue;
   out.push({name:`${base(files[0])}-p${i}-${out.length+1}.png`,blob:await toBlob(c,'image/png')})}
  progress(i/doc.numPages)}
 if(!out.length)throw new Error(T('No pictures were found in this PDF.','No se encontraron imágenes en este PDF.'));
 if(out.length===1)return out;const Z=await ZIP();const z=new Z();out.forEach(o=>z.file(o.name,o.blob));return[{name:base(files[0])+'-images.zip',blob:await z.generateAsync({type:'blob'}),note:T(`${out.length} pictures found.`,`${out.length} imágenes encontradas.`)}]};

/* ---------- UI ---------- */
/* drag to reorder: the card lifts out of the grid and follows the pointer; a dashed slot shows where it will land, neighbours slide aside (FLIP) */
function sortable(box,itemSel,handleSel,done,vert){
 /* touch: a swipe on a card scrolls; hold it (or use the ⠿ grip) to drag */
 let held=false;
 box.addEventListener('touchmove',e=>{if(held)e.preventDefault()},{passive:false});
 box.addEventListener('contextmenu',e=>{if(e.target.closest(handleSel))e.preventDefault()});
 box.addEventListener('pointerdown',e=>{
  const h=e.target.closest(handleSel);if(!h||!box.contains(h))return;if(e.pointerType==='mouse'&&e.button!==0)return;const it=h.closest(itemSel);if(!it||it.parentElement!==box)return;
  const hold=e.pointerType!=='mouse'&&!h.closest('.grip');if(!hold)e.preventDefault();held=!hold;let timer=0;
  let r0=it.getBoundingClientRect(),gx=e.clientX-r0.left,gy=e.clientY-r0.top;let ev=e,raf=0,moved=false,ph=null,vy=0,vx=0,ay=0,ax=0,last=0;
  const items=()=>[...box.children].filter(c=>c!==it&&(c===ph||c.matches(itemSel)));
  const pos=()=>{it.style.transform=`translate3d(${ev.clientX-gx}px,${ev.clientY-gy}px,0) scale(1.03)`};
  const start=()=>{moved=true;const cs=getComputedStyle(it);ph=document.createElement('div');ph.className='phold';ph.style.cssText=`width:${r0.width}px;height:${r0.height}px;flex:${cs.flex};min-width:0`;box.insertBefore(ph,it);
   it.classList.add('dragging');it.style.cssText+=`;position:fixed;left:0;top:0;transform:translate3d(${r0.left}px,${r0.top}px,0) scale(1.03);width:${r0.width}px;height:${r0.height}px;margin:0;z-index:300;pointer-events:none;flex:none`};
  const frame=()=>{raf=0;if(!moved)return;pos();const el=document.elementFromPoint(ev.clientX,ev.clientY),t=el&&el.closest(itemSel);
   if(t&&t!==it&&t.parentElement===box){const tr=t.getBoundingClientRect(),same=!vert&&Math.abs(ev.clientY-(tr.top+tr.height/2))<tr.height/2;const after=same?ev.clientX>tr.left+tr.width/2:ev.clientY>tr.top+tr.height/2;const ref=after?t.nextSibling:t;
    if(ref!==ph&&ref!==ph.nextSibling){const sib=items(),before=sib.map(c=>c.getBoundingClientRect());box.insertBefore(ph,ref);
     sib.forEach((c,k)=>{const b=before[k],a=c.getBoundingClientRect(),dx=b.left-a.left,dy=b.top-a.top;if(dx||dy)c.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'none'}],{duration:160,easing:'cubic-bezier(.2,.7,.3,1)'})})}}
   const mbar=document.getElementById('mbar'),NAV=mbar&&mbar.offsetHeight?mbar.getBoundingClientRect().bottom:64,Z=90,sp=d=>350+Math.pow(Math.min(1,Math.max(0,d)),1.5)*4200;let ty=0,tx=0;
    if(ev.clientY<NAV+Z)ty=-sp(1-(ev.clientY-NAV)/Z);else if(ev.clientY>innerHeight-Z)ty=sp(1-(innerHeight-ev.clientY)/Z);
    if(box.scrollWidth>box.clientWidth+4){const br=box.getBoundingClientRect();if(ev.clientX<br.left+Z)tx=-sp(1-(ev.clientX-br.left)/Z);else if(ev.clientX>br.right-Z)tx=sp(1-(br.right-ev.clientX)/Z)}
    const now=performance.now(),dt=Math.min(40,last?now-last:16);last=now;const k=1-Math.exp(-dt/((ty||tx)?150:110));vy+=(ty-vy)*k;vx+=(tx-vx)*k;
    if(!ty&&Math.abs(vy)<12)vy=0;if(!tx&&Math.abs(vx)<12)vx=0;
    ay+=vy*dt/1000;ax+=vx*dt/1000;const sy=Math.trunc(ay),sx=Math.trunc(ax);ay-=sy;ax-=sx;if(sy)scrollBy({top:sy,behavior:'instant'});if(sx)box.scrollTo({left:box.scrollLeft+sx,behavior:'instant'});
    if(ty||tx||vy||vx)raf=requestAnimationFrame(frame);else last=0};
  const move=m=>{if(m.pointerId!==e.pointerId)return;ev=m;
   if(!held){if(Math.hypot(m.clientX-e.clientX,m.clientY-e.clientY)>8)up();return}
   if(!moved&&Math.hypot(m.clientX-e.clientX,m.clientY-e.clientY)<3)return;if(!moved)start();if(!raf)raf=requestAnimationFrame(frame)};
  const up=()=>{clearTimeout(timer);held=false;removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);cancelAnimationFrame(raf);
   if(!moved)return;const sw=x=>{x.stopPropagation();x.preventDefault()};addEventListener('click',sw,{capture:true,once:true});setTimeout(()=>removeEventListener('click',sw,true),60);
   const from=it.getBoundingClientRect();it.removeAttribute('style');it.classList.remove('dragging');ph.replaceWith(it);const to=it.getBoundingClientRect();
   it.animate([{transform:`translate(${from.left-to.left}px,${from.top-to.top}px) scale(1.03)`},{transform:'none'}],{duration:170,easing:'cubic-bezier(.2,.7,.3,1)'});
   done([...box.children].filter(c=>c.matches(itemSel)).map(c=>+c.dataset.idx))};
  addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
  if(hold)timer=setTimeout(()=>{held=true;r0=it.getBoundingClientRect();start();pos();if(navigator.vibrate)navigator.vibrate(15)},350)})}
const firstThumb=new WeakMap();
/* thumbnails are made small, a few at a time: fast, and full-size photos never pile up in a phone's memory */
const THN=Math.max(2,Math.min(PHONE?3:6,navigator.hardwareConcurrency||4));let thRun=0;const thQ=[];
const thPump=()=>{while(thRun<THN&&thQ.length){thRun++;thQ.shift()().finally(()=>{thRun--;thPump()})}};
const jpgURL=async c=>{const b=await toBlob(c,'image/jpeg',.72);c.width=c.height=0;return URL.createObjectURL(b)};
async function makeThumb(f){
 if(/\.(jpe?g|png)$/i.test(f.name)){const bm=await createImageBitmap(f,{resizeWidth:320,resizeQuality:'low',imageOrientation:'from-image'});const c=document.createElement('canvas');c.width=bm.width;c.height=bm.height;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(bm,0,0);bm.close();return jpgURL(c)}
 const d=await pjDoc(f);const pg=await d.getPage(1);const v=pg.getViewport({scale:1});const{c}=await renderPage(d,1,Math.min(1,320/Math.max(v.width,v.height)));return jpgURL(c)}
function thumbURL(f){let p=firstThumb.get(f);if(!p){p=new Promise((ok,no)=>{thQ.push(()=>makeThumb(f).then(ok,no))});p.catch(()=>firstThumb.delete(f));firstThumb.set(f,p);thPump()}return p}
async function fileThumb(f,el){try{const u=await thumbURL(f);const im=new Image();im.alt='';im.decoding='async';im.src=u;el.append(im)}catch(e){}}
const PVT=['viewer','reorder','delete','rotate','split','reverse','first','oddeven','blank','sign','crop','watermark','numbers'].includes(ID);
/* undo / redo for the file list (remove, reorder, add, change) */
const fh={s:[[]],i:0,busy:false,u:null,r:null,
 push(){if(this.busy)return;const cur=files.slice(),top=this.s[this.i];if(top&&top.length===cur.length&&top.every((f,k)=>f===cur[k]))return this.sync();this.s=this.s.slice(0,this.i+1);this.s.push(cur);if(this.s.length>60)this.s.shift();this.i=this.s.length-1;this.sync()},
 go(d){const j=this.i+d;if(j<0||j>=this.s.length)return;this.i=j;files=this.s[j].slice();this.busy=true;clearOut();list();this.busy=false;this.sync()},
 sync(){if(this.bar)this.bar.hidden=!(this.i>0||files.length);if(this.u){this.u.disabled=this.i<=0;this.r.disabled=this.i>=this.s.length-1}}};
{const bar=document.createElement('div');bar.className='pvbar fhbar';const u=document.createElement('button'),r=document.createElement('button');[u,r].forEach(b=>{b.type='button';b.className='yb sm icon'});u.textContent='↶';r.textContent='↷';u.title=T('Undo (Ctrl+Z)','Deshacer (Ctrl+Z)');r.title=T('Redo (Ctrl+Y)','Rehacer (Ctrl+Y)');u.setAttribute('aria-label',u.title);r.setAttribute('aria-label',r.title);
 u.onclick=()=>fh.go(-1);r.onclick=()=>fh.go(1);bar.append(u,r);fh.u=u;fh.r=r;fh.bar=bar;fh.sync();$('#list').before(bar);if(PVT)bar.remove();
 addEventListener('keydown',e=>{if(PVT_()||/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName))return;if((e.ctrlKey||e.metaKey)&&!e.altKey){const k=e.key.toLowerCase();if(k==='z'){e.preventDefault();fh.go(e.shiftKey?1:-1)}else if(k==='y'){e.preventDefault();fh.go(1)}}})}
function PVT_(){return PVT}
const LIVE=['nup','resize','margins'].includes(ID);let lvTok=0,lvT=0;
function livePrev(){if(!LIVE)return;clearTimeout(lvT);let lv=$('#live');
 if(!files.length){if(lv)lv.remove();return}
 if(!lv){lv=document.createElement('div');lv.id='live';lv.className='live';$('#list').after(lv)}
 lvT=setTimeout(async()=>{const my=++lvTok;lv.classList.add('busy');
  try{ST.pv=1;const out=await R[ID]();ST.pv=0;if(my!==lvTok)return;const d=await pjDoc(new File([out[0].blob],'p.pdf'));const box=document.createElement('div');box.className='lvrow';
   for(let i=1;i<=Math.min(2,d.numPages);i++){const{c}=await renderPage(d,i,1.1);c.className='lvc';const fig=document.createElement('figure');fig.append(c);box.append(fig)}
   if(my!==lvTok)return;lv.innerHTML='';const h=document.createElement('div');h.className='lvh';h.textContent=T('Live preview','Vista previa en vivo');lv.append(h,box)}
  catch(e){ST.pv=0;if(my===lvTok){lv.innerHTML='';const h=document.createElement('div');h.className='lvh';h.textContent=T('Live preview','Vista previa en vivo');const m=document.createElement('div');m.className='lvm';m.textContent=e.message||'';lv.append(h,m)}}
  lv.classList.remove('busy')},260)}
if(LIVE)['input','change'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target.closest&&e.target.closest('#opts'))livePrev()}));
const SV={r:'<svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"/><path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466"/></svg>',z:'<svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M6.5 12a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11M13 6.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0"/><path d="M10.344 11.742q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1 6.5 6.5 0 0 1-1.398 1.4z"/></svg>',d:'<svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/><path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/></svg>'};
let FT=null;
function fileInfo(r,f,role){const n=r.querySelector('.fnm');if(!n)return;n.removeAttribute('title');n.className='fi-b';n.textContent='';
 const b=document.createElement('button');b.type='button';b.className='finfo';b.setAttribute('aria-label',f.name);b.innerHTML='<svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="m8.93 6.588-2.29.287-.082.38.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246-.275 0-.375-.193-.304-.533zM9 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0"/></svg>';n.append(b);
 let pages='';const upd=()=>{if(!FT||FT._for!==b)return;FT.innerHTML=`${role?`<em>${esc(role)}</em>`:''}<b>${esc(f.name)}</b><span>${mb(f.size)}${pages?' · '+pages:''}</span>`};
 if(!isImg(f))pjDoc(f).then(d=>{pages=d.numPages+' '+T(d.numPages===1?'page':'pages',d.numPages===1?'página':'páginas');upd()},()=>{});
 const show=()=>{if(!FT){FT=document.createElement('div');FT.id='ftip';FT.setAttribute('role','tooltip');document.body.append(FT)}FT._for=b;upd();FT.hidden=false;const q=b.getBoundingClientRect();FT.style.left='0px';FT.style.top='0px';const w=FT.offsetWidth,h=FT.offsetHeight;let x=q.left+q.width/2-w/2,y=q.top-h-8;if(y<8)y=q.bottom+8;x=Math.max(8,Math.min(innerWidth-w-8,x));FT.style.left=x+'px';FT.style.top=y+'px'};
 const hide=()=>{if(FT&&FT._for===b){FT.hidden=true;FT._for=null}};
 b.addEventListener('pointerenter',show);b.addEventListener('pointerleave',hide);b.addEventListener('focus',show);b.addEventListener('blur',hide);b.addEventListener('click',e=>{e.stopPropagation();if(FT&&FT._for===b&&!FT.hidden)hide();else show()});b.addEventListener('pointerdown',e=>e.stopPropagation())}
const OPEN=new WeakSet(),PGX=new WeakMap(),PGR=new WeakMap(),GC=new WeakMap(),HUES=[212,152,28,280,2,176,332,52];
function groupColor(f,r,i,sample){
 const pal=`hsl(${HUES[i%8]} 62% 46%)`;
 if(sample&&!GC.get(f)){const u=(r.querySelector('.thbox img')||{}).src;if(u){const im=new Image();im.onload=()=>{try{const S=48,cv=document.createElement('canvas');cv.width=cv.height=S;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,S,S);const d=x.getImageData(0,0,S,S).data,bins=new Float32Array(24);let tot=0;
   for(let k=0;k<d.length;k+=4){const R=d[k],G=d[k+1],B=d[k+2],mx=Math.max(R,G,B),mn=Math.min(R,G,B),dl=mx-mn;if(dl<35||mx<70)continue;let h;if(mx===R)h=((G-B)/dl+6)%6;else if(mx===G)h=(B-R)/dl+2;else h=(R-G)/dl+4;bins[Math.floor(h*60/15)%24]+=dl;tot+=dl}
   if(tot>600){let bi=0;for(let k=1;k<24;k++)if(bins[k]+bins[(k+1)%24]*.5>bins[bi]+bins[(bi+1)%24]*.5)bi=k;const h=Math.round(bi*15+7);const col=`hsl(${h} 66% 48%)`;GC.set(f,col);r.style.setProperty('--gc',col)}}catch(e){}};im.src=u}}
 r.style.setProperty('--gc',GC.get(f)||pal)}
function accordion(r,f){const bar=r.querySelector('.thbar');if(!bar)return;const b=document.createElement('button');b.type='button';b.className='acc';b.setAttribute('aria-expanded','false');b.title=T('Show / hide pages','Mostrar / ocultar páginas');
 b.innerHTML='<span class="accn">…</span><svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/></svg>';bar.append(b);
 let doc=null,built=false,panel=null;const n=()=>doc?doc.numPages:0;
 pjDoc(f).then(d=>{doc=d;cnt();if(OPEN.has(f))set(true)},()=>{b.remove()});
 const build=()=>{built=true;panel=document.createElement('div');panel.className='accp';const g=document.createElement('div');g.className='pgs';
  const io=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target;if(e.isIntersecting&&!t._d){t._d=1;io.unobserve(t);q.push(t);pump()}}),{root:g,rootMargin:'200px'});let q=[],busy=0;
  const pump=()=>{while(busy<2&&q.length){const t=q.shift();busy++;renderPage(doc,+t.dataset.n,.3).then(({c})=>{c.style.cssText='width:100%;height:100%;display:block';t.querySelector('.pgc').append(c);if(prot(+t.dataset.n-1))prv(t)}).catch(()=>{}).finally(()=>{busy--;pump()})}};
  doc.getPage(1).then(pg=>{const v=pg.getViewport({scale:1});for(let i=1;i<=n();i++){const t=document.createElement('div');t.className='pgi';t.dataset.n=i;t.title=T('Page ','Página ')+i;t.innerHTML=`<span class="pgc" style="aspect-ratio:${v.width}/${v.height}"></span><span class="pgb"><button type="button" data-pr aria-label="${T('Rotate page','Girar página')}" title="${T('Rotate page','Girar página')}">${SV.r}</button><button type="button" data-pz aria-label="${T('Zoom page','Ampliar página')}" title="${T('Zoom page','Ampliar página')}">${SV.z}</button><button type="button" class="pgx" data-px aria-label="${T('Remove page','Quitar página')}" title="${T('Remove / restore page','Quitar / restaurar página')}">${SV.d}</button></span><span class="pgn">${i}</span>`;if(PGX.get(f)&&PGX.get(f).has(i-1))t.classList.add('rm');if(prot(i-1))setTimeout(()=>prv(t),0);g.append(t);io.observe(t)}});
  g.addEventListener('click',e=>{e.stopPropagation();const t=e.target.closest('.pgi');if(!t)return;const k=+t.dataset.n-1;if(e.target.closest('[data-px]')){let st=PGX.get(f);if(!st){st=new Set();PGX.set(f,st)}if(st.has(k))st.delete(k);else st.add(k);t.classList.toggle('rm',st.has(k));cnt();clearOut();return}if(e.target.closest('[data-pr]')){let m=PGR.get(f);if(!m){m=new Map();PGR.set(f,m)}m.set(k,((m.get(k)||0)+90)%360);prv(t);clearOut();return}if(!window.__zoom)return;window.__zoom(k,doc,[...Array(n()).keys()].map(q=>({i:q,rot:prot(q)})))});
  g.addEventListener('pointerdown',e=>e.stopPropagation());panel.append(g);r.append(panel)};
 const cnt=()=>{if(!doc)return;const rm=(PGX.get(f)||new Set()).size,t=doc.numPages;b.querySelector('.accn').textContent=rm?`${t-rm}/${t} `+T('pages','páginas'):t+' '+T(t===1?'page':'pages',t===1?'página':'páginas');r.classList.toggle('hasrm',rm>0)};
 const prot=k=>(((PGR.get(f)&&PGR.get(f).get(k))||0)+(ROT.get(f)||0))%360;r._refresh=()=>r.querySelectorAll('.pgi').forEach(t=>{if(t.querySelector('canvas'))prv(t)});
 const prv=t=>{const c=t.querySelector('canvas'),k=+t.dataset.n-1,r=prot(k);if(!c){setTimeout(()=>{if(t.isConnected)prv(t)},400);return}const bx=t.querySelector('.pgc'),w=bx.clientWidth||1,h=bx.clientHeight||1;c.style.transition='transform .2s';c.style.transform=r?`rotate(${r}deg) scale(${r%180?Math.min(w/h,h/w):1})`:'none'};
 const set=on=>{if(on&&!doc)return;if(on&&!built)build();r.classList.toggle('open',on);b.setAttribute('aria-expanded',on);if(on)OPEN.add(f);else OPEN.delete(f)};
 b.onclick=e=>{e.stopPropagation();set(!r.classList.contains('open'))};r.addEventListener('dblclick',e=>{if(e.target.closest('.ob,.grip,.finfo,.acc,.accp,.pgb'))return;e.preventDefault();b.click()});b.addEventListener('pointerdown',e=>e.stopPropagation())}
function applyRot(f,tb){const im=tb.querySelector('img');if(!im)return;const r=ROT.get(f)||0;im.style.transition='transform .2s';im.style.objectFit='contain';im.style.width='100%';im.style.height='100%';let sc=1;if(r%180){const w=tb.clientWidth||1,h=tb.clientHeight||1;sc=Math.min(w/h,h/w)}im.style.transform=r?`rotate(${r}deg) scale(${sc})`:'none'}
function imgZoom(f){const o=document.createElement('div');o.className='zv';o.innerHTML=`<div class="zvb"><span class="zt"></span><span class="zs"></span><button type="button" class="yb sm icon" data-a="out" aria-label="Zoom out">−</button><b class="zp">100%</b><button type="button" class="yb sm icon" data-a="in" aria-label="Zoom in">+</button><button type="button" class="yb sm" data-a="fit">Fit</button><button type="button" class="yb sm icon" data-a="x" aria-label="Close">✕</button></div><div class="zst"></div><button type="button" class="zn l" data-a="prev" aria-label="Previous">‹</button><button type="button" class="zn r" data-a="next" aria-label="Next">›</button>`;
 const all=files.filter(isImg);let at=Math.max(0,all.indexOf(f)),url=URL.createObjectURL(f);const st=o.querySelector('.zst'),pp=o.querySelector('.zp');const title=()=>{o.querySelector('.zt').textContent=(all.length>1?`${at+1}/${all.length} · `:'')+f.name;o.querySelectorAll('.zn').forEach(b=>{b.hidden=all.length<2;b.disabled=b.dataset.a==='prev'?at===0:at===all.length-1})};const im=new Image();im.src=url;im.draggable=false;im.style.cssText='position:absolute;left:50%;top:50%;max-width:96%;max-height:96%;touch-action:none;user-select:none';st.append(im);document.body.append(o);
 let Z=1,px=0,py=0;const place=()=>{im.style.transform=`translate(-50%,-50%) translate(${px}px,${py}px) rotate(${ROT.get(f)||0}deg) scale(${Z})`;pp.textContent=Math.round(Z*100)+'%'};title();place();
 const go=d=>{const n=at+d;if(n<0||n>=all.length)return;at=n;f=all[n];URL.revokeObjectURL(url);url=URL.createObjectURL(f);im.src=url;Z=1;px=py=0;title();place()};
 const set=z=>{Z=Math.max(.5,Math.min(8,z));if(Z<=1){px=py=0}place()};const close=()=>{removeEventListener('keydown',key,true);o.remove();URL.revokeObjectURL(url)};
 const key=e=>{if(e.key==='Escape'){e.stopPropagation();close()}else if(e.key==='ArrowLeft')go(-1);else if(e.key==='ArrowRight')go(1);else if(e.key==='+'||e.key==='=')set(Z*1.25);else if(e.key==='-')set(Z/1.25);else if(e.key==='0'){Z=1;px=py=0;place()}};addEventListener('keydown',key,true);
 o.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b){if(e.target===st&&!mv)close();return}const a=b.dataset.a;if(a==='x')close();else if(a==='prev')go(-1);else if(a==='next')go(1);else if(a==='in')set(Z*1.3);else if(a==='out')set(Z/1.3);else{Z=1;px=py=0;place()}});
 st.addEventListener('wheel',e=>{e.preventDefault();set(Z*Math.exp(-e.deltaY*.0016))},{passive:false});st.addEventListener('dblclick',()=>{if(Z>1.2){Z=1;px=py=0;place()}else set(2.5)});
 let dn=null,mv=false,sx=0,sy=0;st.addEventListener('pointerdown',e=>{st.setPointerCapture(e.pointerId);dn={x:e.clientX,y:e.clientY};sx=e.clientX;sy=e.clientY;mv=false});st.addEventListener('pointermove',e=>{if(!dn)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y;if(Math.abs(dx)+Math.abs(dy)>2)mv=true;dn={x:e.clientX,y:e.clientY};if(Z>1){px+=dx;py+=dy;place()}});st.addEventListener('pointerup',e=>{const dx=e.clientX-sx;if(dn&&Z<=1&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(e.clientY-sy)*1.5)go(dx<0?1:-1);dn=null;setTimeout(()=>{mv=false},0)})}
const isImg=f=>/\.(jpe?g|png)$/i.test(f.name);
/* ---------- report tools (count / info / page size): the answer appears as soon as the file is added ---------- */
const REPORT=['count','info','pagesize'].includes(ID);
let rpTok=0;
async function report(){const my=++rpTok;let box=$('#report');const f=files[0];if(!f){if(box)box.remove();return}
 if(!box){box=document.createElement('div');box.id='report';box.setAttribute('aria-live','polite');$('#list').after(box)}
 box.innerHTML=`<p class="rwait">${T('Reading your file…','Leyendo tu archivo…')}</p>`;
 try{if(await isLocked(f)){if(my===rpTok)box.remove();return}
  const d=await load(f,{updateMetadata:false});if(my!==rpTok)return;const pages=d.getPages(),n=pages.length;
  const groups={};pages.forEach((p,i)=>{let{width:w,height:h}=p.getSize();if(p.getRotation().angle%180)[w,h]=[h,w];const k=Math.round(w)+'x'+Math.round(h);(groups[k]=groups[k]||{w,h,pages:[]}).pages.push(i+1)});
  const G=Object.values(groups).sort((a,b)=>b.pages.length-a.pages.length);
  const name=g=>sizeName(g.w,g.h)||T('Custom','Personalizado'),dim=g=>`${Math.round(g.w/72*25.4)} × ${Math.round(g.h/72*25.4)} mm`,way=g=>g.w>g.h?T('Landscape','Horizontal'):T('Portrait','Vertical');
  const runs=a=>{const r=[];a.forEach(x=>{const l=r[r.length-1];if(l&&x===l[1]+1)l[1]=x;else r.push([x,x])});return r.map(([x,y])=>x===y?x:x+'-'+y).join(', ')};
  const row=(l,v,sub)=>`<div class="rr"><dt>${l}</dt><dd>${esc(v)}${sub?`<small>${esc(sub)}</small>`:''}</dd></div>`;
  const paper=G.length>1?T('Mixed','Mixto'):name(G[0]);
  let rows='',copy='';
  if(ID==='count'){const land=G.filter(g=>g.w>g.h).reduce((a,g)=>a+g.pages.length,0);
   rows=row(T('Pages','Páginas'),n)+row(T('File size','Tamaño del archivo'),mb(f.size),`≈ ${mb(f.size/n)} ${T('per page','por página')}`)+
    row(T('Paper size','Tamaño de papel'),paper,G.length>1?`${G.length} ${T('different sizes','tamaños distintos')}`:dim(G[0]))+
    row(T('Orientation','Orientación'),!land?T('Portrait','Vertical'):land===n?T('Landscape','Horizontal'):T('Mixed','Mixta'))+
    row(T('Sheets if printed on both sides','Hojas a doble cara'),Math.ceil(n/2));
   copy=`${f.name}: ${n} ${T('pages','páginas')}, ${mb(f.size)}, ${paper}`}
  else if(ID==='pagesize'){rows=G.map(g=>row(`${name(g)} · ${way(g)}`,dim(g),`${T('Pages','Páginas')} ${runs(g.pages)}`)).join('');
   copy=G.map(g=>`${name(g)} (${dim(g)}): ${runs(g.pages)}`).join('\n')}
  else{const dt=x=>x?x.toLocaleString(ES?'es-CO':undefined):'-';
   const a=[[T('Title','Título'),d.getTitle()||'-'],[T('Author','Autor'),d.getAuthor()||'-'],[T('Subject','Asunto'),d.getSubject()||'-'],[T('Keywords','Palabras clave'),d.getKeywords()||'-'],[T('Created with','Creado con'),d.getCreator()||'-'],[T('Producer','Productor'),d.getProducer()||'-'],[T('Created','Creado'),dt(d.getCreationDate())],[T('Modified','Modificado'),dt(d.getModificationDate())]];
   rows=a.map(([k,v])=>row(k,v)).join('');copy=a.map(([k,v])=>k+': '+v).join('\n')}
  box.innerHTML=`<div class="rcard"><div class="rhead"><div class="rthumb"></div><div class="rmeta"><h2></h2><p>${n} ${T(n===1?'page':'pages',n===1?'página':'páginas')} · ${mb(f.size)} · ${esc(paper)}</p></div></div><dl>${rows}</dl><div class="ract"><button type="button" class="rbtn" id="rcopy">${T('Copy','Copiar')}</button><button type="button" class="rbtn fill" id="rpick">${T('Choose another file','Elegir otro archivo')}</button></div></div>`;
  box.querySelector('h2').textContent=f.name;
  pjDoc(f).then(x=>renderPage(x,1,.35)).then(({c})=>{if(my===rpTok)box.querySelector('.rthumb').append(c)},()=>{});
  box.querySelector('#rpick').onclick=()=>$('#file').click();
  const bt=box.querySelector('#rcopy');bt.onclick=()=>navigator.clipboard.writeText(copy).then(()=>bt.textContent=T('Copied ✓','Copiado ✓'),()=>bt.textContent=T('Could not copy','No se pudo copiar'))}
 catch(e){if(my===rpTok)box.innerHTML=`<p class="rwait">${esc(e.message||String(e))}</p>`}}
if(REPORT)document.documentElement.classList.add('rptool');
const list=(quiet)=>{lockNote();if(REPORT)report();const box=$('#list');box.innerHTML='';const multi=MULTI.includes(ID);
 if(!PVT){box.classList.add('thgrid');box.classList.remove('board');
  files.forEach((f,i)=>{const r=document.createElement('div');r.className='th';r.dataset.idx=i;
   r.innerHTML=`<div class="thbox"></div><div class="ov"><button type="button" class="ob" data-rm aria-label="${T('Remove','Quitar')}"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/><path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/></svg></button>${(isImg(f)||ID==='merge'||ID==='addpages')?`<button type="button" class="ob" data-rot aria-label="${T('Rotate','Girar')}"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"/><path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466"/></svg></button>`:''}${false?'':`<button type="button" class="ob" data-z aria-label="${T('Zoom page','Ampliar página')}"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M6.5 12a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11M13 6.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0"/><path d="M10.344 11.742q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1 6.5 6.5 0 0 1-1.398 1.4z"/><path fill-rule="evenodd" d="M6.5 3a.5.5 0 0 1 .5.5V6h2.5a.5.5 0 0 1 0 1H7v2.5a.5.5 0 0 1-1 0V7H3.5a.5.5 0 0 1 0-1H6V3.5a.5.5 0 0 1 .5-.5"/></svg></button>`}</div><div class="thbar">${multi&&files.length>1?'<span class="grip" title="'+T('Drag to reorder','Arrastra para ordenar')+'">⠿</span>':''}<span class="pl fnm" title="${esc(f.name)}"></span></div>`;
   fileInfo(r,f,(ID==='addpages'?(i===0?T('Main file','Archivo principal'):T('To insert','Para insertar')):''));const tb=r.querySelector('.thbox');groupColor(f,r,i);fileThumb(f,tb).then(()=>{tb.classList.add('ready');applyRot(f,tb);groupColor(f,r,i,true)},()=>tb.classList.add('ready'));const rb=r.querySelector('[data-rot]');if(rb)rb.onclick=e=>{e.stopPropagation();ROT.set(f,((ROT.get(f)||0)+90)%360);applyRot(f,tb);clearOut();if(r._refresh)r._refresh()};
   r.querySelector('[data-rm]').onclick=()=>{files.splice(i,1);clearOut();list()};
   const z=r.querySelector('[data-z]');if(z)z.onclick=async()=>{if(isImg(f)){imgZoom(f);return}try{const d=await pjDoc(f);window.__zoom(0,d,[...Array(d.numPages).keys()].map(k=>({i:k,rot:(((PGR.get(f)&&PGR.get(f).get(k))||0)+(ROT.get(f)||0))%360})))}catch(e){}};
   if(!isImg(f))accordion(r,f);
   box.append(r)});
  let c=$('.wr .pfile');const tot=files.reduce((a,f)=>a+f.size,0);
  if(!files.length){if(c)c.remove()}else{if(!c){c=document.createElement('div');c.className='pfile';$('.wr').prepend(c)}
   c.innerHTML=`<div class="fi"><b></b><small>${multi?files.length+' '+T('files','archivos'):''}${multi?' · ':''}${mb(tot)}</small></div>${multi?'':`<button type="button" class="yb sm" id="chg">↻ ${T('Change','Cambiar')}</button>`}`;
   c.querySelector('b').textContent=multi?T('Selected files','Archivos elegidos'):files[0].name;const ch=c.querySelector('#chg');if(ch)ch.onclick=()=>$('#file').click()}}
 else box.classList.remove('thgrid');
 if(!PVT)fh.push();
 $('#run').disabled=files.length<(ID==='merge'||ID==='addpages'?2:1);
 if(LIVE)livePrev();
 document.documentElement.classList.toggle('working',files.length>0);
 if(!quiet&&window.__view)window.__view.onFiles()};
if(MULTI.includes(ID))sortable($('#list'),'.th','.grip, .thbox',order=>{files=order.map(i=>files[i]);list(true)});
function clearOut(){const o=$('#out');if(o)o.innerHTML='';$('#status').textContent='';$('#status').classList.remove('err');$('#bar').hidden=true}
/* ---------- password notice: tell the user as soon as a protected PDF is added ---------- */
const LOCKED={es:['Con contraseña','Quitar archivo','Desbloquear'],en:['Password protected','Remove file','Unlock'],fr:['Protégé par mot de passe','Retirer le fichier','Déverrouiller'],pt:['Protegido por senha','Remover arquivo','Desbloquear'],de:['Passwortgeschützt','Datei entfernen','Entsperren'],it:['Protetto da password','Rimuovi file','Sblocca'],id:['Dilindungi kata sandi','Hapus file','Buka kunci'],th:['มีรหัสผ่านป้องกัน','นำไฟล์ออก','ปลดล็อก'],tr:['Parola korumalı','Dosyayı kaldır','Kilidi aç'],hu:['Jelszóval védett','Fájl eltávolítása','Feloldás']};
const ENC=new WeakMap();
async function isLocked(f){if(!ENC.has(f)){const n=65536,txt=await f.slice(0,n).text()+await f.slice(Math.max(0,f.size-n)).text();ENC.set(f,/\/Encrypt\s*(\d+\s+\d+\s+R|<<)/.test(txt))}return ENC.get(f)}
let lkTok=0;
async function lockNote(){if(ID==='unlock'||!ACC.includes('.pdf'))return;const my=++lkTok,now=[...files],flags=await Promise.all(now.map(f=>isImg(f)?false:isLocked(f)));if(my!==lkTok)return;
 const old=$('#locked');if(old)old.remove();if(!flags.includes(true))return;$('#run').disabled=true;
 const[msg,rm,un]=LOCKED[LANG]||LOCKED.en;
 const cover=f=>{const c=document.createElement('div');c.className='lk';c.setAttribute('role','alert');
  c.innerHTML=`<span class="lki" aria-hidden="true">🔒</span><b>${msg}</b><small>${esc(f.name)}</small><button type="button" class="yb sm pri">${rm}</button><a class="yb sm" href="${__u((ES?'':LANG+'/')+'tools/unlock/')}" target="_blank" rel="noopener">${un}</a>`;
  c.querySelector('button').onclick=()=>{files=files.filter(x=>x!==f);clearOut();list()};['pointerdown','click','dblclick'].forEach(e=>c.addEventListener(e,v=>v.stopPropagation()));return c};
 /* page-view tools have no file cards, so they get one card of their own */
 if(PVT){const box=document.createElement('div');box.id='locked';box.className='lkone';box.append(cover(now[flags.indexOf(true)]));$('#list').before(box);return}
 now.forEach((f,i)=>{const card=flags[i]&&$(`#list .th[data-idx="${i}"]`);if(card&&!card.querySelector('.lk'))card.append(cover(f))})}
function add(l){const ok=[...l].filter(x=>ACC.some(a=>x.name.toLowerCase().endsWith(a)));
 if(MULTI.includes(ID))files.push(...ok);else if(ok.length)files=[ok[0]];
 $('#status').textContent=ok.length<l.length?window.__U.s.only:'';clearOut();list()}
{const pt=document.createElement('div');pt.className='ptitle';pt.textContent=((document.querySelector('h1')||{}).firstChild||{}).textContent?.trim()||'';$('.wr').prepend(pt)}
const optBox=buildOpts();$('.wr').prepend(optBox);initPad();
const wbar=document.createElement('div');wbar.className='wbar';wbar.innerHTML=(MULTI.includes(ID)?`<button type="button" class="yb sm" id="more">+ ${T('Add more files','Añadir más archivos')}</button>`:'')+`<button type="button" class="yb sm" id="again">${T('Start over','Empezar de nuevo')}</button>`;$('.wr').prepend(wbar);
const out=document.createElement('div');out.id='out';out.setAttribute('aria-live','polite');$('#status').after(out);
const f=$('#file');f.multiple=MULTI.includes(ID);
/* phone: "add / change file" and the download button sit together above the files */
{const VIEW=['viewer','sign','crop','watermark','numbers'].includes(ID);if(!VIEW){document.documentElement.classList.add('mgrid');
 const bar=document.createElement('div');bar.id='mbar';const add_=document.createElement('button');add_.type='button';add_.className='yb';add_.textContent=MULTI.includes(ID)?'+ '+T('Add file','Añadir archivo'):'↻ '+T('Change file','Cambiar archivo');add_.onclick=()=>f.click();bar.append(add_);$('.wcols').before(bar);
 const run=$('#run').parentElement,home=document.createComment('run');run.before(home);const mq=matchMedia('(max-width:700px)');
 const place=()=>{if(mq.matches)bar.append(run);else home.after(run)};mq.addEventListener('change',place);place()}}
$('#pick').onclick=()=>f.click();const mo=$('#more');if(mo)mo.onclick=()=>f.click();$('#again').onclick=()=>{files=[];clearOut();list();scrollTo(0,0)};f.onchange=()=>{add(f.files);f.value=''};
{const hasF=e=>e.dataTransfer&&[...(e.dataTransfer.types||[])].includes('Files'),W=()=>document.documentElement.classList.contains('working');let ov=null,cnt=0;
 const show=()=>{if(!ov){ov=document.createElement('div');ov.className='dropov';ov.innerHTML=`<div><b>${MULTI.includes(ID)?T('Drop to add more files','Suelta para añadir más archivos'):T('Drop to replace the file','Suelta para reemplazar el archivo')}</b><small>${ACC.join('  ')}</small></div>`;document.body.append(ov)}};
 const hide=()=>{cnt=0;if(ov){ov.remove();ov=null}};
 addEventListener('dragenter',e=>{if(!W()||!hasF(e))return;e.preventDefault();cnt++;show()});
 addEventListener('dragover',e=>{if(!hasF(e))return;e.preventDefault();if(W()){e.dataTransfer.dropEffect='copy';show()}});
 addEventListener('dragleave',e=>{if(!W())return;cnt=Math.max(0,cnt-1);if(!cnt||e.relatedTarget===null)hide()});
 addEventListener('drop',e=>{if(!hasF(e))return;e.preventDefault();if(!W())return;hide();if(e.dataTransfer.files.length)add(e.dataTransfer.files)});
 addEventListener('dragend',hide)}
drop.ondragover=e=>{e.preventDefault();drop.classList.add('over')};drop.ondragleave=()=>drop.classList.remove('over');drop.ondrop=e=>{e.preventDefault();drop.classList.remove('over');add(e.dataTransfer.files)};
/* processing dialog: dark translucent backdrop, progress, then the download */
const PR=(()=>{const el=document.createElement('div');el.className='proc';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
 el.innerHTML='<div class="pbox"><h2 class="pt"></h2><div class="pbar"><i></i></div><p class="ptx"></p><div class="pres"></div><div class="pact"></div></div>';document.body.append(el);
 const q=s=>el.querySelector(s);let timer=0,state='idle',prevFocus=null;
 const show=()=>{if(!el.hidden)return;prevFocus=document.activeElement;el.hidden=false;document.documentElement.classList.add('noscroll');requestAnimationFrame(()=>el.classList.add('in'))};
 const mode=m=>{state=m;el.dataset.state=m};
 const cancelBtn=()=>{q('.pact').innerHTML=`<button type="button" class="yb" id="pcancel">${T('Cancel','Cancelar')}</button>`;q('#pcancel').onclick=()=>{cancelled=true;q('.ptx').textContent=T('Cancelling…','Cancelando…')}};
 const api={
  set(p){q('.pbar i').style.width=Math.max(2,Math.round(p*100))+'%';if(state==='work')q('.ptx').textContent=Math.round(p*100)+'%'},
  open(title){clearTimeout(timer);mode('work');q('.pt').textContent=title;q('.pres').innerHTML='';q('.pbar').hidden=false;q('.pbar i').style.width='2%';q('.ptx').textContent=T('Working on your file…','Trabajando en tu archivo…');cancelBtn();timer=setTimeout(show,140)},
  done(res){res.forEach&&res.forEach(o=>{if(o&&o.name&&window.__brand)o.name=window.__brand(o.name)});clearTimeout(timer);mode('done');q('.pt').textContent=T('Done','Listo');q('.pbar').hidden=true;q('.ptx').textContent=T('Your download has started. Your file never left this device.','La descarga ha empezado. Tu archivo nunca salió de este dispositivo.');
   q('.pres').innerHTML='';res.forEach(o=>{const url=URL.createObjectURL(o.blob);const d=document.createElement('div');d.className='result';d.innerHTML=`<div><b>${esc(o.name)}</b><small>${mb(o.blob.size)}${o.note?' · '+esc(o.note):''}</small></div><a class="yb pri" download="${esc(o.name)}" href="${url}">${T('Download again','Descargar otra vez')}</a>`;q('.pres').append(d)});
   q('.pact').innerHTML=`<button type="button" class="yb" id="pclose">${T('Close','Cerrar')}</button>`;q('#pclose').onclick=api.close;show();const all=[...q('.pres').querySelectorAll('a')];all.forEach((x,i)=>setTimeout(()=>x.click(),i*300));if(all[0])all[0].focus()},
  fail(msg){clearTimeout(timer);mode('fail');q('.pt').textContent=T('Something went wrong','Algo salió mal');q('.pbar').hidden=true;q('.ptx').textContent=msg;q('.pres').innerHTML='';q('.pact').innerHTML=`<button type="button" class="yb pri" id="pclose">${T('Close','Cerrar')}</button>`;q('#pclose').onclick=api.close;show();q('#pclose').focus()},
  close(){clearTimeout(timer);el.classList.remove('in');el.hidden=true;document.documentElement.classList.remove('noscroll');mode('idle');if(prevFocus&&prevFocus.focus)try{prevFocus.focus()}catch(e){}},
  get open_(){return !el.hidden}};
 el.addEventListener('pointerdown',e=>{if(e.target===el&&state!=='work')api.close()});
 addEventListener('keydown',e=>{if(el.hidden&&state!=='work')return;if(e.key==='Escape'){e.preventDefault();state==='work'?(cancelled=true):api.close()}});
 return api})();
const BRAND=n=>/_unificarpdf_com(\.[^.]+)?$/.test(n)?n:n.replace(/(\.[A-Za-z0-9]+)?$/,m=>'_unificarpdf_com'+(m||''));window.__brand=BRAND;
/* ---------- ready check: say what is missing before the click, not after it ---------- */
const FACT=new WeakMap();
function fact(f){if(!FACT.has(f)){const v={};FACT.set(f,v);(async()=>{try{
  if(ID==='flatten'){const d=await load(f);v.nofields=!d.getForm().getFields().length}
  else{const d=await pjDoc(f);let t='';for(let i=1;i<=Math.min(d.numPages,5)&&!t;i++)t=(await(await d.getPage(i)).getTextContent()).items.map(x=>x.str).join('').trim();v.notext=!t&&d.numPages<=5}}catch(e){}})()}return FACT.get(f)}
async function readiness(){const f=files[0];
 if((ID==='merge'||ID==='addpages')&&files.length<2)return[false,T('Add at least one more file.','Añade al menos un archivo más.')];
 const locked=await Promise.all(files.map(x=>isImg(x)?false:isLocked(x)));
 if(ID==='unlock'){if(!locked[0])return[false,T('This file has no password, so there is nothing to unlock.','Este archivo no tiene contraseña; no hay nada que desbloquear.')];return get('pw')?[true,'']:[false,T('Type the current password.','Escribe la contraseña actual.')]}
 if(ACC.includes('.pdf')&&locked.includes(true))return[false,''];
 if(ID==='lock'){const a=get('pw'),b=get('pw2');return !a?[false,T('Type a password.','Escribe una contraseña.')]:a!==b?[false,b?T('The passwords do not match.','Las contraseñas no coinciden.'):T('Repeat the password.','Repite la contraseña.')]:[true,T('Passwords match ✓','Las contraseñas coinciden ✓')]}
 if(ID==='sign'&&!ST.sig)return[false,T('Draw your signature first.','Dibuja primero tu firma.')];
 if(ID==='watermark'&&!String(get('text')).trim())return[false,T('Write the watermark text.','Escribe el texto de la marca de agua.')];
 if(ID==='margins'&&!(+get('mm')>0))return[false,T('Enter a margin bigger than 0.','Escribe un margen mayor que 0.')];
 if(ID==='crop'&&!['t','r','b','l'].some(k=>+get(k)>0))return[false,T('Set how much to crop.','Indica cuánto recortar.')];
 if((ID==='rotate'||ID==='delete')&&!(ST.pg.some(p=>p.rot%360||p.del)||moved()))return[false,ID==='rotate'?T('Rotate at least one page.','Gira al menos una página.'):T('Click the pages you want to delete.','Haz clic en las páginas que quieres eliminar.')];
 if(ID==='split'&&ST.pg.length&&!ST.pg.some(p=>p.sel&&!p.del))return[false,T('Choose at least one page.','Elige al menos una página.')];
 if(ID==='flatten'&&fact(f).nofields)return[true,T('This file has no form fields, so nothing will change.','Este archivo no tiene campos de formulario; no cambiará nada.')];
 if((ID==='word'||ID==='pdf2txt')&&fact(f).notext)return[false,T('No text in this PDF. It looks like a scan (pictures of pages).','No hay texto en este PDF. Parece un escaneo.')];
 return[true,'']}
let gateTok=0;
async function gate(){if(REPORT||!files.length){const h=$('#why');if(h)h.textContent='';return}if(PR.open_)return;const my=++gateTok,[ok,msg]=await readiness();if(my!==gateTok||PR.open_)return;
 const run=$('#run');let h=$('#why');if(!h){h=document.createElement('p');h.id='why';h.setAttribute('role','status');run.before(h)}
 if(run.disabled===ok)run.disabled=!ok;if(h.textContent!==msg)h.textContent=msg}
setInterval(gate,300);
$('#run').onclick=async()=>{const btn=$('#run');btn.disabled=true;clearOut();cancelled=false;PR.open(tl_(ID));PR.set(.02);
 try{const res=await R[ID]();out.innerHTML='';
  if(res.info){PR.close();const t=document.createElement('table');t.className='table infotab';t.innerHTML='<tbody>'+res.info.map(([a,b])=>`<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')+'</tbody>';out.append(t)}
  else{const nm=String(get('outname')||'').replace(/[\\/:*?"<>|]+/g,'').trim().replace(/\.[a-z0-9]{2,4}$/i,'');if(nm)res.forEach((o,i)=>{o.name=nm+(res.length>1?'-'+(i+1):'')+(o.name.match(/\.[^.]+$/)||[''])[0]});
   res.forEach(o=>{o.name=BRAND(o.name);const url=URL.createObjectURL(o.blob);const d=document.createElement('div');d.className='result';
   d.innerHTML=`<div><b>${esc(o.name)}</b><small>${mb(o.blob.size)}${o.note?' · '+esc(o.note):''}</small></div><a class="yb pri" download="${esc(o.name)}" href="${url}">${T('Download','Descargar')}</a>`;out.append(d)});
   PR.set(1);PR.done(res);$('#status').textContent=T('Done. Your file never left this device.','Listo. Tu archivo nunca salió de este dispositivo.')}}
 catch(e){if(e.message==='cancelled'){PR.close();$('#status').textContent=T('Cancelled.','Cancelado.')}else{console.error(e);PR.fail(e.message||String(e));$('#status').textContent=e.message||String(e);$('#status').classList.add('err')}}
 finally{btn.disabled=files.length<(ID==='merge'||ID==='addpages'?2:1)}};
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'&&!$('#run').disabled&&!PR.open_){e.preventDefault();$('#run').click()}});
/* warm the libraries while the person is still choosing a file */
(window.requestIdleCallback||setTimeout)(()=>{try{if(ID==='lock'||ID==='unlock'){import(__u('vendor/qpdf/qpdf.mjs'));fetch(__u('vendor/qpdf/qpdf.wasm'))}else{PL();if(['viewer','pdf2jpg','compress','grey','word','pdf2txt','images','split','reorder','delete','rotate','blank','oddeven','reverse','first','sign','crop','watermark','numbers','merge'].includes(ID))PJ()}}catch(e){}});
list();

/* drag the divider to resize the tool panel (side by side on desktop, top/bottom on phones) */
{const gut=$('#gut'),wc=$('.wcols');if(gut&&wc){const mob=()=>matchMedia('(max-width:700px)').matches;
 try{const a=localStorage.getItem('pd-pw'),b=localStorage.getItem('pd-ph');if(a)wc.style.setProperty('--pw',a+'px');if(b){wc.style.setProperty('--ph',b+'%');wc.style.setProperty('--phn',b/100)}}catch(e){}
 const set=(x,y,save)=>{const r=wc.getBoundingClientRect();if(mob()){const v=Math.max(28,Math.min(82,(r.bottom-y)/r.height*100));wc.style.setProperty('--ph',v+'%');wc.style.setProperty('--phn',v/100);if(save)try{localStorage.setItem('pd-ph',v.toFixed(1))}catch(e){}}
  else{const v=Math.max(300,Math.min(Math.min(820,r.width*.6),r.right-x-8));wc.style.setProperty('--pw',v+'px');if(save)try{localStorage.setItem('pd-pw',Math.round(v))}catch(e){}}};
 gut.addEventListener('pointerdown',e=>{e.preventDefault();gut.setPointerCapture(e.pointerId);gut.classList.add('on');document.documentElement.classList.add('resizing')});
 gut.addEventListener('pointermove',e=>{if(gut.classList.contains('on'))set(e.clientX,e.clientY,false)});
 const end=e=>{if(!gut.classList.contains('on'))return;gut.classList.remove('on');document.documentElement.classList.remove('resizing');set(e.clientX,e.clientY,true)};
 gut.addEventListener('pointerup',end);gut.addEventListener('pointercancel',end);
 gut.addEventListener('dblclick',()=>{wc.style.removeProperty('--pw');wc.style.removeProperty('--ph');wc.style.removeProperty('--phn');try{localStorage.removeItem('pd-pw');localStorage.removeItem('pd-ph')}catch(e){}});
 gut.addEventListener('keydown',e=>{const d=e.key==='ArrowLeft'||e.key==='ArrowUp'?20:e.key==='ArrowRight'||e.key==='ArrowDown'?-20:0;if(!d)return;const r=wr=$('.wr').getBoundingClientRect();if(mob())set(0,r.top-d,true);else set(r.left-d-8+0,0,true);e.preventDefault()})}}
/* same download screen for tools that have their own download button (viewer) */
const dlScreen=async(title,make)=>{cancelled=false;PR.open(title);PR.set(.3);try{const r=await make();if(cancelled){PR.close();return}PR.done([r])}catch(e){console.error(e);PR.fail(e.message||String(e))}};
window.__tools={dlScreen,PL,R,ST,ID,T,esc,$,get,pjDoc,renderPage,files:()=>files,setFiles:x=>{files=x;list()},sortable,toBlob,PJ};
})();
