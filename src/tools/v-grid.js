(()=>{
const X=window.__tools;const{ST,ID,T,esc,$,get,pjDoc,renderPage,files,sortable,PL}=X;const{G,pv,dpr,HI,hpush,hreset,histBtns}=X.V;
const MODE={reorder:'order',delete:'del',rotate:'rot',split:'sel',reverse:'rev',first:'first',oddeven:'oe',blank:'slot'};
/* ---------- thumbnail grid ---------- */
const queue=[];let running=0;const CACHE=new Map();
function pump(){while(running<3&&queue.length){const j=queue.shift();running++;j().catch(()=>{}).finally(()=>{running--;pump()})}}
function lazyThumb(doc,i,box,token){
 const hit=CACHE.get(i);if(hit){const c=document.createElement('canvas');c.width=hit.width;c.height=hit.height;c.getContext('2d').drawImage(hit,0,0);const ar=c.width/c.height;c.style.aspectRatio=c.width+'/'+c.height;c.style.width=ar>=1?'100%':'auto';c.style.height=ar>=1?'auto':'100%';box.append(c);box.classList.add('ready');return}
 const io=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;io.disconnect();
  queue.push(async()=>{if(token!==G())return;const page=await doc.getPage(i+1);const vp0=page.getViewport({scale:1});const sc=(230*dpr)/Math.max(vp0.width,vp0.height);
   const vp=page.getViewport({scale:sc});let c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
   await page.render({canvasContext:ctx,viewport:vp}).promise;CACHE.set(i,c);const c2=document.createElement('canvas');c2.width=c.width;c2.height=c.height;c2.getContext('2d').drawImage(c,0,0);c=c2;c.style.aspectRatio=c.width+'/'+c.height;const ar=c.width/c.height;
   c.style.width=ar>=1?'100%':'auto';c.style.height=ar>=1?'auto':'100%';box.dataset.ar=ar;box.append(c);box.classList.add('ready');const th=box.closest('.th');if(th&&th._rot)th._rot()});pump()},{rootMargin:'300px'});
 io.observe(box)}
async function grid(doc,token){
 const n=doc.numPages,mode=MODE[ID];
 ST.pg=[...Array(n).keys()].map(i=>({i,rot:0,del:false,sel:false}));
 if(mode==='rev')ST.pg.reverse();
 const SP=ID==='split';const bar=document.createElement('div');bar.className='pvbar';const g=document.createElement('div');g.className='thgrid';
 let spUI=null;if(SP){ST.spMode='range';ST.ranges=[{a:1,b:n}];ST.skipTxt='';ST.skipInv=false;spUI=document.createElement('div');spUI.className='split';const pf=$('.wr .pfile');if(pf)pf.after(spUI);else $('.wr').prepend(spUI)}
 pv.append(bar,g);
 const info=document.createElement('span');info.className='pvinfo';
 const btn=(label,fn,cls)=>{const b=document.createElement('button');b.type='button';b.className='yb sm'+(cls?' '+cls:'');b.textContent=label;b.onclick=fn;bar.append(b);return b};
 const sync=()=>{
  if(mode==='sel')info.textContent=SP?T(`${ST.pg.filter(p=>p.sel).length} selected`,`${ST.pg.filter(p=>p.sel).length} seleccionadas`):T(`${ST.pg.filter(p=>p.sel).length} of ${n} pages selected`,`${ST.pg.filter(p=>p.sel).length} de ${n} páginas seleccionadas`);
  else if(mode==='del')info.textContent=T(`${ST.pg.filter(p=>p.del).length} of ${n} pages will be deleted`,`${ST.pg.filter(p=>p.del).length} de ${n} páginas se eliminarán`);
  else if(mode==='rot')info.textContent=T(`${ST.pg.filter(p=>p.rot%360).length} pages rotated`,`${ST.pg.filter(p=>p.rot%360).length} páginas giradas`);
  else if(mode==='order')info.textContent=T('Drag a page to move it','Arrastra una página para moverla');
  else if(mode==='slot')info.textContent=ST.slot===0?T('Blank page goes at the start','La página en blanco irá al inicio'):T(`Blank page goes after page ${ST.slot}`,`La página en blanco irá después de la página ${ST.slot}`);
  else if(mode==='rev')info.textContent=T('The new order is shown below','El nuevo orden se muestra abajo');
  else if(mode==='first')info.textContent=T('Only the first page is kept','Solo se conserva la primera página');
  else if(mode==='oe')info.textContent=T('Dimmed pages are removed','Las páginas atenuadas se eliminan');
  g.querySelectorAll('.th').forEach((el,k)=>{const p=ST.pg[k];if(!p)return;
   el.classList.toggle('on',mode==='sel'&&p.sel);el.classList.toggle('del',!!p.del);
   if(mode==='first')el.classList.toggle('dim',k!==0);
   if(mode==='oe'){const keep=get('which')==='odd'?p.i%2===0:p.i%2===1;el.classList.toggle('dim',!keep)}
   if(mode==='slot')el.classList.toggle('after',ST.slot===k+1);
   if(el._rot)el._rot()});
  if(mode==='slot')start.classList.toggle('on',ST.slot===0)};
 let start;
 if(mode==='sel'||mode==='del'){const k=mode==='sel'?'sel':'del';btn(T('Invert','Invertir'),()=>{ST.pg.forEach(p=>p[k]=!p[k]);sync();hpush()},SP?'selbtns':'')}
 if(mode==='sel'){btn(T('Select All','Seleccionar todo'),()=>{ST.pg.forEach(p=>p.sel=true);sync();hpush()},SP?'selbtns':'');btn(T('Clear','Borrar'),()=>{ST.pg.forEach(p=>p.sel=false);sync();hpush()},SP?'selbtns':'');btn(T('Odd','Impares'),()=>{ST.pg.forEach(p=>p.sel=p.i%2===0);sync();hpush()},SP?'selbtns':'');btn(T('Even','Pares'),()=>{ST.pg.forEach(p=>p.sel=p.i%2===1);sync();hpush()},SP?'selbtns':'')}
 if(mode==='del')btn(T('Clear marks','Quitar marcas'),()=>{ST.pg.forEach(p=>p.del=false);sync();hpush()});
 if(mode==='rot'){btn(T('Rotate all ↻','Girar todo ↻'),()=>{ST.pg.forEach(p=>p.rot=(p.rot+90)%360);sync();hpush()});btn(T('Rotate all ↺','Girar todo ↺'),()=>{ST.pg.forEach(p=>p.rot=(p.rot+270)%360);sync();hpush()});btn(T('Reset','Restablecer'),()=>{ST.pg.forEach(p=>p.rot=0);sync();hpush()})}
 if(mode==='sel'||mode==='order'){btn(T('Rotate All','Girar todo'),()=>{ST.pg.forEach(p=>p.rot=(p.rot+90)%360);sync();hpush()});btn(T('Restore','Restaurar'),()=>{ST.pg.forEach(p=>{p.rot=0;p.del=false});sync();hpush()})}
 if(mode==='order')btn(T('Reverse order','Invertir orden'),()=>{ST.pg.reverse();build();hpush()});
 if(mode==='slot'){start=btn(T('At the start','Al inicio'),()=>{ST.slot=0;sync();hpush()});ST.slot=Math.min(1,n)}
 bar.append(info);histBtns(bar);
 const sz=document.createElement('input');sz.type='range';sz.min=110;sz.max=300;sz.value=170;sz.className='thsize';sz.setAttribute('aria-label',T('Thumbnail size','Tamaño de miniaturas'));sz.oninput=()=>g.style.setProperty('--thw',sz.value+'px');bar.append(sz);
 function build(){
  g.innerHTML='';
  ST.pg.forEach((p,k)=>{
   const el=document.createElement('div');el.className='th';el.dataset.idx=k;
   el.innerHTML=`<div class="thbox"></div><div class="ov"><button type="button" class="ob" data-d aria-label="${T('Delete page','Eliminar página')}"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/><path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/></svg></button><button type="button" class="ob" data-r="90" aria-label="${T('Rotate page','Girar página')}"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"/><path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466"/></svg></button><button type="button" class="ob zm" aria-label="${T('Zoom page','Ampliar página')}"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M6.5 12a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11M13 6.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0"/><path d="M10.344 11.742q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1 6.5 6.5 0 0 1-1.398 1.4z"/><path fill-rule="evenodd" d="M6.5 3a.5.5 0 0 1 .5.5V6h2.5a.5.5 0 0 1 0 1H7v2.5a.5.5 0 0 1-1 0V7H3.5a.5.5 0 0 1 0-1H6V3.5a.5.5 0 0 1 .5-.5"/></svg></button></div><div class="thbar">${mode==='slot'?'':'<span class="grip" title="'+T('Drag','Arrastrar')+'">⠿</span>'}<span class="pl">${T('PAGE','PÁGINA')} <b>${p.i+1}</b></span></div>${mode==='slot'?`<button type="button" class="ins" aria-label="${T('Insert after this page','Insertar después de esta página')}">+</button>`:''}`;
   const box=el.querySelector('.thbox');
   el._rot=()=>{const c=box.querySelector('canvas');if(!c)return;const deg=((p.rot%360)+360)%360;if(deg===0){c.style.transform='';return}
    const bw=box.clientWidth,bh=box.clientHeight,dw=c.offsetWidth,dh=c.offsetHeight;const s=deg%180?Math.min(1,bw/dh,bh/dw):1;c.style.transform=`rotate(${deg}deg) scale(${s})`};
   lazyThumb(doc,p.i,box,token);
   if(mode==='sel')box.onclick=()=>{if(SP&&ST.spMode!=='sel')return;p.sel=!p.sel;sync();hpush()};
   if(mode==='del')box.onclick=()=>{p.del=!p.del;sync();hpush()};
   el.querySelectorAll('[data-r]').forEach(b=>b.onclick=e=>{e.stopPropagation();p.rot=(p.rot+ +b.dataset.r)%360;sync();hpush()});const dl=el.querySelector('[data-d]');if(dl)dl.onclick=e=>{e.stopPropagation();p.del=!p.del;sync();hpush()};
   const ins=el.querySelector('.ins');if(ins)ins.onclick=()=>{ST.slot=k+1;sync();hpush()};
   g.append(el)});
  sync()}

 /* split tabs: Range / Selection / Skip */
 let refreshPanel=()=>{};
 if(SP){
  const rvBox=document.createElement('div');rvBox.className='rview';pv.append(rvBox);let rvT=0;
  const thumb=async(i)=>{const{c}=await renderPage(doc,i+1,.45);c.className='rvc';return c};
  const rv=()=>{clearTimeout(rvT);rvT=setTimeout(async()=>{if(ST.spMode!=='range'){rvBox.innerHTML='';return}const my=++rvN;const rs=ST.ranges.map((r,i)=>({i,a:+r.a,b:+r.b})).filter(r=>r.a>=1&&r.b<=n&&r.a<=r.b);const out=[];
   for(const r of rs){const grp=document.createElement('div');grp.className='rg';grp.innerHTML=`<div class="rgt">${T('Range','Rango')} ${r.i+1}</div><div class="rgb"></div>`;const bx=grp.querySelector('.rgb');const mk=async(pg)=>{const d=document.createElement('div');d.className='rgp';d.append(await thumb(pg-1));const l=document.createElement('span');l.textContent=pg;d.append(l);return d};
    bx.append(await mk(r.a));if(r.b>r.a+1){const dt=document.createElement('b');dt.className='rgd';dt.textContent='•••';bx.append(dt)}if(r.b>r.a)bx.append(await mk(r.b));out.push(grp)}
   if(my!==rvN)return;rvBox.replaceChildren(...out)},140)};let rvN=0;
  const parse=(str)=>{const set=new Set();let err='';for(const t of (str||'').trim().split(/[,;\s]+/).filter(Boolean)){const m=t.match(/^(\d*)-(\d*)$/),one=/^\d+$/.test(t);let a,b;
    if(m&&(m[1]||m[2])){a=m[1]?+m[1]:1;b=m[2]?+m[2]:n}else if(one)a=b=+t;else{err=T('Not a valid page list: ','Lista de páginas no válida: ')+t;continue}
    if(a>b)[a,b]=[b,a];if(a<1||b>n){err=T(`Page ${a<1?a:b} is outside this file (1-${n}).`,`La página ${a<1?a:b} está fuera del archivo (1-${n}).`);continue}
    for(let i=a;i<=b;i++)set.add(i)}return{set,err}};
  const derive=()=>{let err='';
   if(ST.spMode==='range'){const S=new Set();ST.ranges.forEach(r=>{let a=+r.a||0,b=+r.b||0;if(!a&&!b)return;if(!a)a=b;if(!b)b=a;if(a>b)[a,b]=[b,a];if(a<1||b>n){err=T(`Choose pages between 1 and ${n}.`,`Elige páginas entre 1 y ${n}.`);a=Math.max(1,a);b=Math.min(n,b)}for(let i=a;i<=b;i++)S.add(i)});ST.pg.forEach(p=>p.sel=S.has(p.i+1))}
   else if(ST.spMode==='skip'){const r=parse(ST.skipTxt);err=r.err;ST.pg.forEach(p=>p.sel=ST.skipInv?!r.set.has(p.i+1):r.set.has(p.i+1))}
   const e=spUI.querySelector('.sperr');if(e)e.textContent=err;g.classList.toggle('ro',ST.spMode!=='sel');pv.dataset.sp=ST.spMode;sync();rv()};
  const note=()=>{const z=document.getElementById('o-each');const el=spUI.querySelector('.spnote');if(el)el.textContent=z&&z.checked?T('Result will be a ZIP with one PDF for each page.','El resultado será un ZIP con un PDF por cada página.'):T('Result will be a single .pdf file.','El resultado será un solo archivo .pdf.')};
  const ICONS={"range": "<svg viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><rect x=\"2\" y=\"7\" width=\"7\" height=\"10\" rx=\"1.5\" stroke-dasharray=\"2 2\"/><rect x=\"15\" y=\"7\" width=\"7\" height=\"10\" rx=\"1.5\" stroke-dasharray=\"2 2\"/><path d=\"M10.5 12h3\"/></svg>", "sel": "<svg viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><rect x=\"3\" y=\"3\" width=\"7\" height=\"8\" rx=\"1.5\"/><rect x=\"3\" y=\"13\" width=\"7\" height=\"8\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"8\" rx=\"1.5\"/><path d=\"M15 17l2 2 4-4\"/></svg>", "skip": "<svg viewBox=\"0 0 24 24\" width=\"30\" height=\"30\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"16\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"16\" rx=\"1.5\"/><path d=\"M12 8v8\" stroke-dasharray=\"2 2\"/></svg>"};
  const paint=()=>{
   const tabs=[['range',T('Range','Rango')],['sel',T('Selection','Selección')],['skip',T('Skip','Omitir')]];
   spUI.innerHTML=`<div class="spttl">${T('Splitting Mode','Modo de división')}</div><div class="sptabs" role="tablist">${tabs.map(([k,l])=>`<button type="button" role="tab" data-t="${k}" aria-selected="${ST.spMode===k}">${ICONS[k]}<span>${l}</span></button>`).join('')}</div>
   <div class="sppane" ${ST.spMode==='range'?'':'hidden'} data-p="range"><div class="spttl2">${T('Define Range','Definir rango')}</div><div class="rows">${ST.ranges.map((r,i)=>`<div class="rrow"><label>${T('From','Desde')} <input type="number" inputmode="numeric" min="1" max="${n}" value="${r.a}" data-i="${i}" data-k="a" class="form-control"></label><label>${T('to','hasta')} <input type="number" inputmode="numeric" min="1" max="${n}" value="${r.b}" data-i="${i}" data-k="b" class="form-control"></label>${ST.ranges.length>1?`<button type="button" class="yb sm icon dng" data-del="${i}" aria-label="${T('Remove range','Quitar rango')}">✕</button>`:''}</div>`).join('')}</div><button type="button" class="yb sm" data-add>+ ${T('Add range','Añadir rango')}</button></div>
   <div class="sppane" ${ST.spMode==='sel'?'':'hidden'} data-p="sel"><p class="sphelp">${T('Click page thumbnails to select them. All selected pages will be extracted into one PDF.','Haz clic en las miniaturas para seleccionarlas. Todas las páginas elegidas se extraerán en un solo PDF.')}</p></div>
   <div class="sppane" ${ST.spMode==='skip'?'':'hidden'} data-p="skip"><p class="sphelp">${T('Type page numbers or ranges. Use commas or spaces. Reversed ranges like 56-34 are fine.','Escribe números de página o rangos. Usa comas o espacios. Los rangos invertidos como 56-34 también sirven.')}</p><label class="spf">${ST.skipInv?T('Pages to skip','Páginas a omitir'):T('Pages to extract','Páginas a extraer')}<input type="text" class="form-control" id="sp-skip" placeholder="1-3, 5, 8-" value="${esc(ST.skipTxt)}" autocomplete="off"></label><label class="spc"><input type="checkbox" id="sp-inv" ${ST.skipInv?'checked':''}> ${T('Skip these pages instead (keep all the others)','Omitir estas páginas (conservar todas las demás)')}</label></div>
   <div class="sperr" role="alert"></div><div class="spnote"></div>`;note()};
  refreshPanel=()=>{paint();derive()};
  spUI.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){ST.spMode=t.dataset.t;refreshPanel();hpush();return}
   if(e.target.closest('[data-add]')){const last=ST.ranges[ST.ranges.length-1];const a=Math.min(n,(+last.b||0)+1);ST.ranges.push({a,b:n});refreshPanel();hpush();return}
   const d=e.target.closest('[data-del]');if(d){ST.ranges.splice(+d.dataset.del,1);refreshPanel();hpush()}});
  spUI.addEventListener('input',e=>{const t=e.target;if(t.dataset.k){ST.ranges[+t.dataset.i][t.dataset.k]=t.value===''?'':+t.value;derive()}else if(t.id==='sp-skip'){ST.skipTxt=t.value;derive()}});
  spUI.addEventListener('change',e=>{const t=e.target;if(t.id==='sp-inv'){ST.skipInv=t.checked;refreshPanel();hpush()}else if(t.dataset.k||t.id==='sp-skip')hpush()});
  const z=document.getElementById('o-each');if(z)z.addEventListener('change',note);
  refreshPanel()}
 const ED={rot:k=>{ST.pg[k].rot=(ST.pg[k].rot+90)%360;sync();hpush()},del:k=>{ST.pg[k].del=!ST.pg[k].del;sync();hpush()}};
 g.addEventListener('click',e=>{const b=e.target.closest('.zm');if(!b)return;e.stopPropagation();e.preventDefault();window.__zoom([...g.children].indexOf(b.closest('.th')),ST.doc,ST.pg,ED)},true);
 g.addEventListener('dblclick',e=>{const c=e.target.closest('.th');if(!c||e.target.closest('.ob,.grip')||c.classList.contains('phold'))return;const k=[...g.children].indexOf(c);if(k>=0&&ST.pg[k])window.__zoom(k,ST.doc,ST.pg,ED)});
 build();HI.restore=()=>{build();refreshPanel()};hreset();
 if(mode!=='slot')sortable(g,'.th','.grip, .thbox',order=>{const old=ST.pg;ST.pg=order.map(k=>old[k]);[...g.children].forEach((c,k)=>{c.dataset.idx=k});g.querySelectorAll('.pl b').forEach((b,k)=>b.textContent=ST.pg[k].i+1);sync();hpush()});
 if(mode==='oe'){const w=$('#o-which');if(w)w.onchange=sync;w&&w.addEventListener('change',sync)}
 if(mode==='slot')g.classList.add('static')}


X.V.grid=grid;X.V.clearCache=()=>CACHE.clear();
})();
