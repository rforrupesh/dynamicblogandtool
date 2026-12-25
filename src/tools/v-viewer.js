(()=>{
const X=window.__tools;const{ST,ID,T,esc,$,get,pjDoc,renderPage,files,sortable,PL}=X;const{G,pv}=X.V;
const MODE={reorder:'order',delete:'del',rotate:'rot',split:'sel',reverse:'rev',first:'first',oddeven:'oe',blank:'slot'};
const IC={"list": "<path d=\"M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5\"/>", "search": "<path d=\"M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0\"/>", "print": "<path d=\"M2.5 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1\"/><path d=\"M5 1a2 2 0 0 0-2 2v2H2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1v1a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-1h1a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1V3a2 2 0 0 0-2-2zM4 3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2H4zm1 5a2 2 0 0 0-2 2v1H2a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v-1a2 2 0 0 0-2-2zm7 2v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1\"/>", "dl": "<path d=\"M.5 9.9a.5.5 0 0 1 .5.5v2.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-2.5a.5.5 0 0 1 1 0v2.5a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2v-2.5a.5.5 0 0 1 .5-.5\"/><path d=\"M7.646 11.854a.5.5 0 0 0 .708 0l3-3a.5.5 0 0 0-.708-.708L8.5 10.293V1.5a.5.5 0 0 0-1 0v8.793L5.354 8.146a.5.5 0 1 0-.708.708z\"/>", "rot": "<path fill-rule=\"evenodd\" d=\"M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z\"/><path d=\"M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466\"/>", "fs": "<path d=\"M1.5 1a.5.5 0 0 0-.5.5v4a.5.5 0 0 1-1 0v-4A1.5 1.5 0 0 1 1.5 0h4a.5.5 0 0 1 0 1zM10 .5a.5.5 0 0 1 .5-.5h4A1.5 1.5 0 0 1 16 1.5v4a.5.5 0 0 1-1 0v-4a.5.5 0 0 0-.5-.5h-4a.5.5 0 0 1-.5-.5M.5 10a.5.5 0 0 1 .5.5v4a.5.5 0 0 0 .5.5h4a.5.5 0 0 1 0 1h-4A1.5 1.5 0 0 1 0 14.5v-4a.5.5 0 0 1 .5-.5m15 0a.5.5 0 0 1 .5.5v4a1.5 1.5 0 0 1-1.5 1.5h-4a.5.5 0 0 1 0-1h4a.5.5 0 0 0 .5-.5v-4a.5.5 0 0 1 .5-.5\"/>", "open": "<path d=\"M1 3.5A1.5 1.5 0 0 1 2.5 2h2.764c.958 0 1.76.56 2.311 1.184C7.985 3.648 8.48 4 9 4h4.5A1.5 1.5 0 0 1 15 5.5v.64c.57.265.94.876.856 1.546l-.64 5.124A2.5 2.5 0 0 1 12.733 15H3.266a2.5 2.5 0 0 1-2.481-2.19l-.64-5.124A1.5 1.5 0 0 1 1 6.14zM2 6h12v-.5a.5.5 0 0 0-.5-.5H9c-.964 0-1.71-.629-2.174-1.154C6.374 3.334 5.82 3 5.264 3H2.5a.5.5 0 0 0-.5.5zm-.367 1a.5.5 0 0 0-.496.562l.64 5.124A1.5 1.5 0 0 0 3.266 14h9.468a1.5 1.5 0 0 0 1.489-1.314l.64-5.124A.5.5 0 0 0 14.367 7z\"/>", "fit": "<path d=\"M0 3.5A1.5 1.5 0 0 1 1.5 2h13A1.5 1.5 0 0 1 16 3.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 0 12.5zM1.5 3a.5.5 0 0 0-.5.5v9a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5z\"/><path d=\"M4.354 5.646a.5.5 0 0 1 0 .708L3.207 7.5H5a.5.5 0 0 1 0 1H3.207l1.147 1.146a.5.5 0 0 1-.708.708l-2-2a.5.5 0 0 1 0-.708l2-2a.5.5 0 0 1 .708 0m7.292 0a.5.5 0 0 0 0 .708L12.793 7.5H11a.5.5 0 0 0 0 1h1.793l-1.147 1.146a.5.5 0 0 0 .708.708l2-2a.5.5 0 0 0 0-.708l-2-2a.5.5 0 0 0-.708 0\"/>", "thumb": "<path d=\"M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0\"/><path d=\"M1.5 2A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 14.5 2zm13 1a.5.5 0 0 1 .5.5v6l-3.775-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12v.54L1 12.5v-9a.5.5 0 0 1 .5-.5z\"/>", "toc": "<path fill-rule=\"evenodd\" d=\"M5 11.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M3.854 2.146a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 1 1 .708-.708L2 3.293l1.146-1.147a.5.5 0 0 1 .708 0m0 4a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 1 1 .708-.708L2 7.293l1.146-1.147a.5.5 0 0 1 .708 0m0 4a.5.5 0 0 1 0 .708l-1.5 1.5a.5.5 0 0 1-.708 0l-.5-.5a.5.5 0 0 1 .708-.708l.146.147 1.146-1.147a.5.5 0 0 1 .708 0\"/>","pen": "<path d=\"M12.5 1.2l2.3 2.3-8.6 8.6-3.3 1 1-3.3z\"/>","hl": "<path d=\"M10.2 1.2l4.6 4.6-5.4 5.4-4.6-4.6z\"/><path d=\"M4.2 7.6l4.2 4.2-2.4 1.2H2.6l.8-1.6z\" opacity=\".55\"/><path d=\"M1 14.6h8v1H1z\"/>","txt": "<path d=\"M2.5 2.5h11v3h-1.2v-1.8H8.6v8.6h1.4v1.2H6v-1.2h1.4V3.7H3.7v1.8H2.5z\"/>","era": "<path fill-rule=\"evenodd\" d=\"M9.2 1.8l5 5-6.3 6.3H5.3L1.8 9.6zM4.3 9.4l1.6 1.6 2.4-2.4-1.6-1.6z\"/><path d=\"M7 14h8v1H7z\"/>","undo": "<path d=\"M8 3.2a5 5 0 1 1-4.7 6.6l1.2-.4A3.8 3.8 0 1 0 8 4.4V6.4L4 3.6 8 .8z\"/>","redo": "<g transform=\"matrix(-1 0 0 1 16 0)\"><path d=\"M8 3.2a5 5 0 1 1-4.7 6.6l1.2-.4A3.8 3.8 0 1 0 8 4.4V6.4L4 3.6 8 .8z\"/></g>","vol": "<path d=\"M8.5 2.2v11.6L5 10.6H1.8V5.4H5z\"/><path d=\"M10.8 5.4a3.6 3.6 0 0 1 0 5.2M12.6 3.4a6.4 6.4 0 0 1 0 9.2\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.2\" stroke-linecap=\"round\"/>","view": "<path fill-rule=\"evenodd\" d=\"M1 2.5h6.5v11H1zm1 1v9h4.5v-9zM8.5 2.5H15v11H8.5zm1 1v9H14v-9z\"/>","play": "<path d=\"M4 2l10 6-10 6z\"/>","pause": "<path d=\"M3.5 2h3.2v12H3.5zM9.3 2h3.2v12H9.3z\"/>","prv": "<path d=\"M2.5 2h2v12h-2zM14 2v12L5.5 8z\"/>","nxt": "<path d=\"M11.5 2h2v12h-2zM2 2l8.5 6L2 14z\"/>","stp": "<path d=\"M3 3h10v10H3z\"/>","fsx": "<path d=\"M5.5 0a.5.5 0 0 1 .5.5v4A1.5 1.5 0 0 1 4.5 6h-4a.5.5 0 0 1 0-1h4a.5.5 0 0 0 .5-.5v-4a.5.5 0 0 1 .5-.5m5 0a.5.5 0 0 1 .5.5v4a.5.5 0 0 0 .5.5h4a.5.5 0 0 1 0 1h-4A1.5 1.5 0 0 1 10 4.5v-4a.5.5 0 0 1 .5-.5M0 10.5a.5.5 0 0 1 .5-.5h4A1.5 1.5 0 0 1 6 11.5v4a.5.5 0 0 1-1 0v-4a.5.5 0 0 0-.5-.5h-4a.5.5 0 0 1-.5-.5m10 1a1.5 1.5 0 0 1 1.5-1.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 0-.5.5v4a.5.5 0 0 1-1 0z\"/>"};const svg=k=>`<svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true">${IC[k]}</svg>`;
/* ---------- PDF reader: toolbar on top, thumbnails / contents on the left, pages in the middle ---------- */
const small_=()=>matchMedia('(max-width:700px)').matches;
async function viewer(doc,token){
 const n=doc.numPages;$('.wr').querySelectorAll('.vwp').forEach(e=>e.remove());
 const f0=files()[0],url=URL.createObjectURL(f0);
 const rd=document.createElement('div');rd.className='rd';
 const tb=(a,k,t,x='')=>`<button type="button" class="rdb ${x}" data-a="${a}" title="${t}" aria-label="${t}">${svg(k)}</button>`;
 rd.innerHTML=`<div class="rdtb">${tb('sb','list',T('Table of contents','Tabla de contenido'),'sbtn')}<span class="rdname" title="${esc(f0.name)}">${esc(f0.name)}</span><span class="rdsp"></span>
  <div class="rdg"><button type="button" class="rdb" data-a="out" title="Zoom out" aria-label="Zoom out">−</button><button type="button" class="rdb" data-a="in" title="Zoom in" aria-label="Zoom in">+</button>${tb('fit','fit',T('Fit width / fit page','Ajustar ancho / página'))}<b class="vzp">100%</b></div>
  <div class="rdg"><input type="number" id="vpg" min="1" max="${n}" value="1" aria-label="${T('Page','Página')}"><span class="vof">${T('of','de')} ${n}</span></div>
  <div class="rdg">${tb('rot','rot',T('Rotate view','Girar vista'))}${tb('view','view',T('Page view','Vista de página'))}</div>
  <div class="rdg">${tb('pen','pen',T('Pen','Lápiz'))}${tb('hl','hl',T('Highlighter','Resaltador'))}${tb('text','txt',T('Add text','Añadir texto'))}${tb('eraser','era',T('Eraser','Borrador'))}${tb('undo','undo',T('Undo','Deshacer'))}${tb('redo','redo',T('Redo','Rehacer'))}</div>
  <div class="rdg">${tb('ra','vol',T('Read aloud','Leer en voz alta'))}</div><span class="rdsp"></span>
  <div class="rdg">${tb('find','search',T('Search','Buscar'))}${tb('print','print',T('Print','Imprimir'))}<a class="rdb" id="vdl" href="${url}" download="${esc(window.__brand(f0.name))}" title="${T('Download PDF','Descargar PDF')}" aria-label="${T('Download PDF','Descargar PDF')}">${svg('dl')}</a>${tb('fs','fs',T('Full screen','Pantalla completa'))}${tb('open','open',T('Open another PDF','Abrir otro PDF'))}</div>
  <div class="rdvm" hidden><div class="rdmh">${T('Page view','Vista de página')}</div><button type="button" class="rdmi on" data-a="vm" data-v="c">${T('Continuous','Continua')}</button><button type="button" class="rdmi" data-a="vm" data-v="s">${T('Single page','Una página')}</button><button type="button" class="rdmi" data-a="vm" data-v="t">${T('Two pages','Dos páginas')}</button></div>
  <div class="rdra" hidden><div class="rdmh">${T('Read aloud','Leer en voz alta')}</div><div class="rdrc"><button type="button" class="rdb" data-a="rprev" aria-label="${T('Previous page','Página anterior')}">${svg('prv')}</button><button type="button" class="rdb big" data-a="rplay" aria-label="Play">${svg('play')}</button><button type="button" class="rdb" data-a="rnext" aria-label="${T('Next page','Página siguiente')}">${svg('nxt')}</button><button type="button" class="rdb" data-a="rstop" aria-label="Stop">${svg('stp')}</button></div><label class="rdrl">${T('Voice','Voz')}<select id="rvoice"></select></label><label class="rdrl">${T('Speed','Velocidad')}<select id="rrate"><option value=".75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option></select></label><div class="rdrs" id="rstat" aria-live="polite"></div></div>
  <div class="rdsr" hidden><div class="vrow"><input type="search" id="vq" placeholder="${T('Search in this PDF','Buscar en este PDF')}" aria-label="${T('Search','Buscar')}"><button type="button" class="yb sm" data-a="dofind">${T('Find','Buscar')}</button></div><div class="vres" id="vres" aria-live="polite"></div></div></div>
 <div class="rdopt" hidden></div><div class="rdbody"><div class="rdsb"><div class="rdsh"><b class="rdst">${T('Table of contents','Tabla de contenido')}</b><button type="button" class="rdb" data-a="sb" aria-label="Close">✕</button></div><div class="rdtabs"><button type="button" class="rdb on" data-t="th" title="${T('Pages','Páginas')}" aria-label="${T('Pages','Páginas')}">${svg('thumb')}</button><button type="button" class="rdb" data-t="ol" title="${T('Contents','Contenido')}" aria-label="${T('Contents','Contenido')}">${svg('toc')}</button></div><div class="rdths"></div><div class="rdol" hidden></div></div><div class="vwrap"><div class="vw" tabindex="0"></div><button type="button" class="vnav l" data-a="prev" aria-label="${T('Previous page','Página anterior')}">‹</button><button type="button" class="vnav r" data-a="next" aria-label="${T('Next page','Página siguiente')}">›</button></div></div>`;
 pv.append(rd);
 /* phone: every other tool sits in a labelled bar at the bottom, nothing is hidden off-screen */
 if(small_()){rd.classList.add('hasbt');const bt=document.createElement('div');bt.className='rdbt';
  [['pen','Pen','Lápiz'],['hl','Highlight','Resaltar'],['text','Text','Texto'],['eraser','Eraser','Borrar'],['undo','Undo','Deshacer'],['redo','Redo','Rehacer'],['rot','Rotate','Girar'],['view','View','Vista'],['fit','Fit','Ajustar'],['ra','Listen','Escuchar'],['print','Print','Imprimir'],['fs','Full','Completa']].forEach(([a,en,es])=>{const b=rd.querySelector(`.rdtb [data-a=${a}]`);if(b){b.dataset.l=T(en,es);bt.append(b)}});
  rd.append(bt);rd.querySelectorAll('.rdtb .rdg').forEach(g=>{if(!g.querySelector('button,input'))g.remove()})}
 const vw=rd.querySelector('.vw'),sb=rd.querySelector('.rdsb'),ths=rd.querySelector('.rdths'),ol=rd.querySelector('.rdol');
 let Zv=1,rot=0,cur=1,fitW=0,fitMode='w',vm='c',pages=[],busy=0,q=[];
 const small=matchMedia('(max-width:700px)');let sbOpen=!small.matches;rd.classList.toggle('sbopen',sbOpen);
 const msg=document.createElement('div');msg.className='vwmsg';msg.textContent=T('Opening…','Abriendo…');vw.append(msg);
 const pgs=await Promise.all([...Array(n).keys()].map(i=>doc.getPage(i+1)));if(token!==G()){URL.revokeObjectURL(url);return}msg.remove();
 const dim=pg=>{const r=((pg.rotate||0)+rot)%360,v=pg.getViewport({scale:1,rotation:r});return[v.width,v.height,r]};
 const io=new IntersectionObserver(es=>es.forEach(e=>{const p=e.target._p;p.near=e.isIntersecting;if(e.isIntersecting){if(!p.done&&!p.q){p.q=true;q.push(p);pump()}}}),{root:vw,rootMargin:small.matches?'500px 0px':'700px 0px'});
 const KEEP=small.matches?3:6;const drop=p=>{if(p.c){p.c.width=p.c.height=0;p.c.remove();p.c=null}p.done=false};const sweep=()=>{for(const p of pages)if(p.done&&!p.near&&Math.abs(p.idx+1-cur)>KEEP)drop(p)};
 const pump=()=>{while(busy<2&&q.length){const p=q.shift();if(!p.near){p.q=false;continue}busy++;draw(p).finally(()=>{busy--;sweep();pump()})}};
 async function draw(p){p.q=false;const my=p.gen,[w,h,r]=dim(p.pg),cw=fitW*Zv,sc=cw/w,dp=Math.min(devicePixelRatio||1,small.matches?Math.max(1,1.8/Math.max(1,Zv*.7)):2),vp=p.pg.getViewport({scale:sc*dp,rotation:r});
  const c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);c.style.cssText='width:100%;height:100%;display:block';
  try{await p.pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise}catch(e){return}
  if(my!==p.gen||token!==G())return;if(p.c)p.c.remove();p.pg.cleanup();p.c=c;p.done=true;p.el.append(c)}
 const zp=rd.querySelector('.vzp'),pg=rd.querySelector('#vpg');
 const fitB=rd.querySelector('.rdbt [data-a=fit]');const label=()=>{zp.textContent=Math.round(Zv*100)+'%';if(fitB)fitB.dataset.l=zp.textContent};
 const calcFit=()=>Math.max(120,vm==='t'&&!small.matches?(vw.clientWidth-48-12)/2:vw.clientWidth-(small.matches?16:48));const layout=()=>{fitW=calcFit();const w0=vw.scrollHeight?vw.scrollTop/vw.scrollHeight:0;
  pages.forEach(p=>{const[w,h]=dim(p.pg),cw=fitW*Zv;p.el.style.width=cw+'px';p.el.style.height=(cw*h/w)+'px';p.gen++;p.done=false;p.q=false;if(p.c){p.c.remove();p.c=null}});
  q=[];vw.scrollTop=w0*vw.scrollHeight;pages.forEach(p=>{io.unobserve(p.el);io.observe(p.el)});pages.forEach(renderAnn);label()};
 pages=pgs.map((pg,i)=>{const el=document.createElement('div');el.className='vp';el.dataset.n=i+1;const p={pg,el,idx:i,gen:0,done:false,q:false,c:null,ann:[]};el._p=p;vw.append(el);return p});
 const setCur=i=>{cur=i;if(document.activeElement!==pg)pg.value=cur;const t=ths.children[i-1],o=ths.querySelector('.cur');if(o)o.classList.remove('cur');t.classList.add('cur');if(sbOpen&&!ths.hidden){const r=t.getBoundingClientRect(),s=sb.getBoundingClientRect();if(r.top<s.top+60||r.bottom>s.bottom)t.scrollIntoView({block:'center'})}};
 const showGroup=()=>{pages.forEach(p=>{const on=vm==='c'||(vm==='s'?p.idx+1===cur:(p.idx>>1)===((cur-1)>>1));p.el.classList.toggle('vhid',!on);if(!on&&vm!=='c'&&p.c){p.c.remove();p.c=null;p.done=false}io.unobserve(p.el);io.observe(p.el)});vw.classList.toggle('two',vm==='t');rd.dataset.vm=vm;const f=vm==='t'?((cur-1)>>1)*2+1:cur;rd.querySelector('.vnav.l').disabled=f<=1;rd.querySelector('.vnav.r').disabled=(vm==='t'?f+2:f+1)>n};
 const go=i=>{i=Math.max(1,Math.min(n,i));if(vm==='c'){vw.scrollTo({top:pages[i-1].el.offsetTop-10,behavior:'smooth'});return}setCur(i);showGroup();vw.scrollTop=0;vw.scrollLeft=0};
 const step=d=>{const t=vm==='t'?((cur-1)>>1)*2+1+2*d:cur+d;if(t<1||t>n)return;go(t)};
 const setZ=z=>{z=Math.max(.25,Math.min(4,z));if(Math.abs(z-Zv)<.001)return;Zv=z;layout()};
 /* thumbnails */
 const tio=new IntersectionObserver(es=>es.forEach(e=>{const t=e.target;if(e.isIntersecting){if(!t._c&&!t._q){t._q=true;tq.push(t);tpump()}}else if(t._c&&Math.abs(+t.dataset.n-cur)>12){t._c.remove();t._c=null}}),{root:sb,rootMargin:'500px 0px'});
 let tq=[],tb_=0;const tpump=()=>{while(tb_<2&&tq.length){const t=tq.shift();tb_++;(async()=>{const i=+t.dataset.n-1,p=pgs[i],v1=p.getViewport({scale:1}),sc=190*Math.min(devicePixelRatio||1,2)/v1.width,vp=p.getViewport({scale:sc});const c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);c.style.cssText='width:100%;height:100%;display:block';try{await p.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;if(token===G()&&t.isConnected){t._c=c;t.querySelector('.rdtc').append(c)}}catch(e){}t._q=false})().finally(()=>{tb_--;tpump()})}};
 pgs.forEach((p,i)=>{const v=p.getViewport({scale:1}),t=document.createElement('button');t.type='button';t.className='rdth';t.dataset.n=i+1;t.innerHTML=`<span class="rdtc" style="aspect-ratio:${v.width}/${v.height}"></span><span class="rdtn">${i+1}</span>`;t.onclick=()=>go(i+1);ths.append(t);tio.observe(t)});
 /* contents */
 (async()=>{let out=null;try{out=await doc.getOutline()}catch(e){}
  const mk=(items,d)=>{const u=document.createElement('ul');items.forEach(it=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=it.title||'—';b.style.paddingLeft=(10+d*14)+'px';b.onclick=async()=>{try{let dst=it.dest;if(typeof dst==='string')dst=await doc.getDestination(dst);if(Array.isArray(dst)){const idx=typeof dst[0]==='object'?await doc.getPageIndex(dst[0]):dst[0];go(idx+1)}}catch(e){}};li.append(b);if(it.items&&it.items.length)li.append(mk(it.items,d+1));u.append(li)});return u};
  if(out&&out.length)ol.append(mk(out,0));else{const e=document.createElement('div');e.className='rdnone';e.textContent=T('This PDF has no table of contents.','Este PDF no tiene tabla de contenido.');ol.append(e)}})();
 const track=()=>{if(vm!=='c')return;const y=vw.scrollTop+vw.clientHeight*.35;let lo=0,hi=n-1;while(lo<hi){const m=(lo+hi+1)>>1;if(pages[m].el.offsetTop<=y)lo=m;else hi=m-1}if(lo+1!==cur){setCur(lo+1);sweep()}};
 let tr=0;vw.addEventListener('scroll',()=>{if(!tr)tr=requestAnimationFrame(()=>{tr=0;track()})},{passive:true});
 vw.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();setZ(Zv*Math.exp(-e.deltaY*.0025))}},{passive:false});
 pg.addEventListener('keydown',e=>{if(e.key==='Enter')go(+pg.value||1)});pg.addEventListener('change',()=>go(+pg.value||1));
 let pd=0,pz=1;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
 vw.addEventListener('touchstart',e=>{if(e.touches.length===2){pd=dist(e.touches);pz=1}},{passive:true});
 vw.addEventListener('touchmove',e=>{if(pd&&e.touches.length===2){e.preventDefault();pz=dist(e.touches)/pd;zp.textContent=Math.round(Math.max(.25,Math.min(4,Zv*pz))*100)+'%';if(fitB)fitB.dataset.l=zp.textContent}},{passive:false});
 vw.addEventListener('touchend',e=>{if(pd&&e.touches.length<2){pd=0;if(Math.abs(pz-1)>.06)setZ(Zv*pz);else label()}},{passive:true});
 /* search */
 const texts=[];let sTok=0;const sr=rd.querySelector('.rdsr'),resEl=rd.querySelector('#vres'),qi=rd.querySelector('#vq');
 const text=async i=>{if(texts[i]!==undefined)return texts[i];const tc=await pgs[i].getTextContent();return texts[i]=tc.items.map(x=>x.str).join(' ').replace(/\s+/g,' ')};
 async function find(){const term=qi.value.trim().toLowerCase(),my=++sTok;resEl.innerHTML='';if(!term)return;const hits=[];resEl.textContent=T('Searching…','Buscando…');
  for(let i=0;i<n;i++){const tx=await text(i);if(my!==sTok||token!==G())return;const l=tx.toLowerCase();let at=l.indexOf(term),c=0;while(at>=0&&hits.length<300&&c<5){const a=Math.max(0,at-28),b=Math.min(tx.length,at+term.length+40);hits.push({i,s:(a>0?'…':'')+tx.slice(a,b)+(b<tx.length?'…':''),t:tx.slice(at,at+term.length)});c++;at=l.indexOf(term,at+term.length)}
   if(i%10===0)resEl.textContent=T(`Searching… ${i+1}/${n}`,`Buscando… ${i+1}/${n}`)}
  if(my!==sTok)return;resEl.innerHTML='';if(!hits.length){resEl.textContent=T('Nothing found.','No se encontró nada.');return}
  const h=document.createElement('div');h.className='vcount';h.textContent=T(`${hits.length} result${hits.length>1?'s':''}`,`${hits.length} resultado${hits.length>1?'s':''}`);resEl.append(h);
  hits.forEach(x=>{const b=document.createElement('button');b.type='button';b.className='vhit';const sp=document.createElement('span');sp.className='vpn';sp.textContent=(x.i+1);const tx=document.createElement('span');tx.className='vtx';const k=x.s.toLowerCase().indexOf(x.t.toLowerCase());tx.append(x.s.slice(0,k));const m=document.createElement('mark');m.textContent=x.s.slice(k,k+x.t.length);tx.append(m,x.s.slice(k+x.t.length));b.append(sp,tx);b.onclick=()=>go(x.i+1);resEl.append(b)})}
 qi.addEventListener('keydown',e=>{if(e.key==='Enter')find();if(e.key==='Escape')sr.hidden=true});
 const sbToggle=on=>{sbOpen=on===undefined?!sbOpen:on;rd.classList.toggle('sbopen',sbOpen)};
 rd.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){rd.querySelectorAll('[data-t]').forEach(x=>x.classList.toggle('on',x===t));ths.hidden=t.dataset.t!=='th';ol.hidden=t.dataset.t!=='ol';rd.querySelector('.rdst').textContent=t.dataset.t==='th'?T('Table of contents','Tabla de contenido'):T('Contents','Contenido');return}
  if(!e.target.closest('.rdsr,.rdvm,.rdra,[data-a=find],[data-a=view],[data-a=ra]'))pops.forEach(x=>x.hidden=true);const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
  if(ACT(a,b)){}else if(a==='sb')sbToggle();else if(a==='in')setZ(Zv*1.25);else if(a==='out')setZ(Zv/1.25);
  else if(a==='fit'){if(fitMode==='w'){const[w,h]=dim(pgs[cur-1]);fitMode='p';setZ(Math.min(1,(vw.clientHeight-24)/(fitW*h/w)))}else{fitMode='w';setZ(1)}}
  else if(a==='rot'){rot=(rot+90)%360;layout()}else if(a==='fs'){const fe=document.fullscreenElement||document.webkitFullscreenElement;if(fe)(document.exitFullscreen||document.webkitExitFullscreen||(()=>{})).call(document);else if(rd.requestFullscreen||rd.webkitRequestFullscreen)(rd.requestFullscreen||rd.webkitRequestFullscreen).call(rd);else{const on=rd.classList.toggle('vfull');b.classList.toggle('on',on);b.innerHTML=svg(on?'fsx':'fs')}}
  else if(a==='find'){sr.hidden=!sr.hidden;if(!sr.hidden)qi.focus()}else if(a==='dofind')find()
  else if(a==='open')$('#file').click()
  else if(a==='print'){printIt()}else if(a==='print0'){const fr=document.createElement('iframe');fr.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';fr.src=url;fr.onload=()=>{try{fr.contentWindow.focus();fr.contentWindow.print()}catch(x){window.open(url,'_blank')}};document.body.append(fr);setTimeout(()=>fr.remove(),60000)}});
 vw.addEventListener('keydown',e=>{if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;if(vm!=='c'&&(e.key==='ArrowRight'||e.key==='PageDown')){e.preventDefault();step(1)}else if(vm!=='c'&&(e.key==='ArrowLeft'||e.key==='PageUp')){e.preventDefault();step(-1)}else if(e.key==='Home'){e.preventDefault();go(1)}else if(e.key==='End'){e.preventDefault();go(n)}else if(e.key==='+'||e.key==='='){setZ(Zv*1.25)}else if(e.key==='-'){setZ(Zv/1.25)}else if(e.key==='0'){setZ(1)}});
 addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'&&document.body.contains(rd)){e.preventDefault();sr.hidden=false;qi.focus()}});
 new ResizeObserver(()=>{if(vw.clientWidth>0&&Math.abs(calcFit()-fitW)>8)layout()}).observe(vw);
 /* ---------- page view, annotations, read aloud ---------- */
 const vmEl=rd.querySelector('.rdvm'),raEl=rd.querySelector('.rdra'),opt=rd.querySelector('.rdopt'),pops=[sr,vmEl,raEl];
 const setVm=m=>{vm=m;vmEl.querySelectorAll('.rdmi').forEach(b=>b.classList.toggle('on',b.dataset.v===m));Zv=1;fitMode='w';showGroup();layout();
  if(m!=='c'){const[w,h]=dim(pgs[cur-1]);Zv=Math.max(.25,Math.min(1,(vw.clientHeight-28)/(fitW*h/w)));layout();vw.scrollTop=0}
  else vw.scrollTop=pages[cur-1].el.offsetTop-10};
 const NS='http://www.w3.org/2000/svg',TOOLS=['pen','hl','text','eraser'];
 const COL={pen:['#111111','#e53935','#1e88e5','#43a047','#fb8c00','#8e24aa'],hl:['#ffeb3b','#76ff03','#ff80ab','#ffab40','#40c4ff'],text:['#111111','#e53935','#1e88e5','#43a047','#fb8c00','#8e24aa']};
 const SZ={pen:[1.5,3,6],hl:[10,16,26],text:[12,18,28]};
 const TS={tool:null,col:{pen:COL.pen[0],hl:COL.hl[0],text:COL.text[0]},sz:{pen:3,hl:16,text:18}};
 const fw=(r,x,y)=>r===90?[1-y,x]:r===180?[1-x,1-y]:r===270?[y,1-x]:[x,y];
 const iv=(r,x,y)=>r===90?[y,1-x]:r===180?[1-x,1-y]:r===270?[1-y,x]:[x,y];
 const geo=p=>{const[w,h]=dim(p.pg),cw=fitW*Zv;return{cw,ch:cw*h/w,sc:cw/w}};
 const curve=(a,dp)=>{const f=v=>v.toFixed(dp);let d='M'+f(a[0][0])+' '+f(a[0][1]);
  for(let i=1;i<a.length-1;i++)d+='Q'+f(a[i][0])+' '+f(a[i][1])+' '+f((a[i][0]+a[i+1][0])/2)+' '+f((a[i][1]+a[i+1][1])/2);
  const z=a[a.length-1];return d+'L'+f(z[0])+' '+f(z[1])};
 const dOf=(p,it,g)=>{const a=it.pts.map(q=>{const[x,y]=fw(rot,q[0],q[1]);return[x*g.cw,y*g.ch]});if(a.length===1)a.push([a[0][0]+.01,a[0][1]]);return curve(a,1)};
 const mkEl=(p,it,g)=>{
  if(it.t==='text'){const[a,b]=fw(rot,it.x,it.y),x=a*g.cw,y=b*g.ch,fs=it.s*g.sc,t=document.createElementNS(NS,'text');t.setAttribute('x',x);t.setAttribute('y',y+fs*.85);t.setAttribute('fill',it.c);t.setAttribute('font-size',fs);t.setAttribute('font-family','Helvetica, Arial, sans-serif');if(rot)t.setAttribute('transform',`rotate(${rot} ${x} ${y})`);
   it.txt.split('\n').forEach((l,i)=>{const s=document.createElementNS(NS,'tspan');s.setAttribute('x',x);s.setAttribute('dy',i?fs*1.2:0);s.textContent=l||' ';t.append(s)});t.style.whiteSpace='pre';return t}
  const e=document.createElementNS(NS,'path');e.setAttribute('d',dOf(p,it,g));e.setAttribute('fill','none');e.setAttribute('stroke',it.c);e.setAttribute('stroke-width',it.w*g.sc);e.setAttribute('stroke-linecap','round');e.setAttribute('stroke-linejoin','round');
  if(it.t==='hl'){e.setAttribute('stroke-opacity','.5');e.style.mixBlendMode='multiply'}return e};
 function renderAnn(p){let s=p.svg;if(!s){s=p.svg=document.createElementNS(NS,'svg');s.setAttribute('class','ann');p.el.append(s);bindAnn(p)}
  const g=geo(p);s.setAttribute('viewBox',`0 0 ${g.cw} ${g.ch}`);s.textContent='';p.ann.forEach(it=>s.append(mkEl(p,it,g)))}
 let HA=[],hi=0,er=false;const snap=()=>JSON.stringify(pages.map(p=>p.ann));HA=[snap()];
 const hasAnn=()=>pages.some(p=>p.ann.length);
 const updH=()=>{rd.querySelector('[data-a=undo]').disabled=hi<=0;rd.querySelector('[data-a=redo]').disabled=hi>=HA.length-1};
 const hpushA=()=>{HA.length=hi+1;HA.push(snap());hi++;updH()};
 const hgoA=d=>{const k=hi+d;if(k<0||k>=HA.length)return;hi=k;const a=JSON.parse(HA[k]);pages.forEach((p,i)=>{p.ann=a[i]||[];renderAnn(p)});updH()};
 /* round brush pointer: filled with the chosen colour, as big as the stroke it will draw at the current zoom */
 const dot=document.createElement('div');dot.className='brush';dot.hidden=true;rd.append(dot);
 const brush=(p,e)=>{const t=TS.tool;if(!t||t==='text'){dot.hidden=true;return}const d=t==='eraser'?20:Math.max(4,TS.sz[t]*geo(p).sc);
  dot.className='brush '+t;dot.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX}px;top:${e.clientY}px;--bc:${t==='eraser'?'transparent':TS.col[t]}`;dot.hidden=false};
 function bindAnn(p){const s=p.svg;let cur_=null,live=null,tail=null,raf=0;
  s.addEventListener('pointerenter',e=>brush(p,e));s.addEventListener('pointerdown',e=>brush(p,e));s.addEventListener('pointermove',e=>brush(p,e));
  s.addEventListener('pointerleave',()=>dot.hidden=true);['pointerup','pointercancel'].forEach(k=>s.addEventListener(k,e=>{if(e.pointerType!=='mouse')dot.hidden=true}));
  const nrm=e=>{const r=s.getBoundingClientRect();return iv(rot,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)};
  const eraseAt=e=>{const r=s.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top,g=geo(p);let hit=false;
   for(let k=p.ann.length-1;k>=0;k--){const it=p.ann[k];let ok=false;
    if(it.t==='text'){const b=s.children[k].getBoundingClientRect();ok=e.clientX>=b.left-4&&e.clientX<=b.right+4&&e.clientY>=b.top-4&&e.clientY<=b.bottom+4}
    else{const rad=Math.max(9,it.w*g.sc/2+6),pts=it.pts.map(q=>{const[x,y]=fw(rot,q[0],q[1]);return[x*g.cw,y*g.ch]});
     for(let j=0;j<pts.length&&!ok;j++){const a=pts[j],b=pts[j+1]||a,dx=b[0]-a[0],dy=b[1]-a[1],l2=dx*dx+dy*dy||1,t=Math.max(0,Math.min(1,((px-a[0])*dx+(py-a[1])*dy)/l2)),d=Math.hypot(px-a[0]-t*dx,py-a[1]-t*dy);if(d<=rad)ok=true}}
    if(ok){p.ann.splice(k,1);s.children[k].remove();hit=true}}
   if(hit)er=true};
  s.addEventListener('pointerdown',e=>{const t=TS.tool;if(!t||e.button>0)return;e.preventDefault();
   if(t==='text'){startText(p,e);return}
   s.setPointerCapture(e.pointerId);
   if(t==='eraser'){er=false;cur_='e';eraseAt(e);return}
   const g=geo(p);cur_={t,c:TS.col[t],w:TS.sz[t],pts:[nrm(e)]};live=mkEl(p,cur_,g);s.append(live)});
  s.addEventListener('pointermove',e=>{if(!cur_)return;if(cur_==='e'){eraseAt(e);return}
   const co=e.getCoalescedEvents?e.getCoalescedEvents():[];for(const ev of co.length?co:[e]){const raw=nrm(ev),l=cur_.pts[cur_.pts.length-1];tail=raw;const q=[l[0]+(raw[0]-l[0])*.55,l[1]+(raw[1]-l[1])*.55];if(Math.hypot(q[0]-l[0],q[1]-l[1])>=.0012)cur_.pts.push(q)}
   if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(cur_&&cur_!=='e')live.setAttribute('d',dOf(p,cur_,geo(p)))})});
  const end=()=>{if(!cur_)return;if(cur_==='e'){cur_=null;if(er){er=false;hpushA()}return}
   if(tail)cur_.pts.push(tail);tail=null;live.setAttribute('d',dOf(p,cur_,geo(p)));p.ann.push(cur_);cur_=null;live=null;hpushA()};
  s.addEventListener('pointerup',end);s.addEventListener('pointercancel',end)}
 function startText(p,e){const r=p.el.getBoundingClientRect(),g=geo(p),x=e.clientX-r.left,y=e.clientY-r.top,[fx,fy]=iv(rot,x/g.cw,y/g.ch);
  const ta=document.createElement('textarea');ta.className='anntx';ta.rows=1;ta.spellcheck=false;ta.placeholder=T('Type…','Escribe…');
  const fs=TS.sz.text*g.sc,c=TS.col.text;ta.style.cssText=`left:${x}px;top:${y}px;font-size:${fs}px;color:${c};transform:rotate(${rot}deg)`;
  let done=false;const fit=()=>{ta.style.height='auto';ta.style.height=ta.scrollHeight+'px';ta.style.width='40px';ta.style.width=Math.max(90,ta.scrollWidth+6)+'px'};
  const fin=ok=>{if(done)return;done=true;const v=ta.value.replace(/\s+$/,'');ta.remove();if(ok&&v.trim()){p.ann.push({t:'text',x:fx,y:fy,txt:v,c,s:TS.sz.text});renderAnn(p);hpushA()}};
  ta.addEventListener('input',fit);ta.addEventListener('blur',()=>fin(true));
  ta.addEventListener('keydown',ev=>{ev.stopPropagation();if(ev.key==='Escape'){fin(false)}else if(ev.key==='Enter'&&!ev.shiftKey){ev.preventDefault();fin(true)}});
  p.el.append(ta);fit();ta.focus()}
 const paintOpt=()=>{const t=TS.tool;opt.hidden=!t;rd.querySelectorAll('[data-a=pen],[data-a=hl],[data-a=text],[data-a=eraser]').forEach(b=>b.classList.toggle('on',b.dataset.a===t));if(!t)return;
  if(t==='eraser'){opt.innerHTML=`<span class="rdoh">${T('Drag over a drawing or text to erase it.','Pasa sobre un dibujo o texto para borrarlo.')}</span>`;return}
  const nm={pen:T('Pen','Lápiz'),hl:T('Highlighter','Resaltador'),text:T('Text','Texto')}[t];
  opt.innerHTML=`<b class="rdoh">${nm}</b><span class="rdsw">${COL[t].map(c=>`<button type="button" class="sw${c===TS.col[t]?' on':''}" data-c="${c}" style="--c:${c}" aria-label="${c}"></button>`).join('')}</span><span class="rdsz">${SZ[t].map(z=>`<button type="button" class="sz${z===TS.sz[t]?' on':''}" data-s="${z}" aria-label="${z}">${t==='text'?`<span style="font-size:${10+z/3}px">A</span>`:`<i style="${t==='hl'?`height:${Math.max(4,z/2.5)}px;width:20px;border-radius:2px`:`width:${z+3}px;height:${z+3}px`};background:${TS.col[t]}"></i>`}</button>`).join('')}</span>${t==='text'?`<span class="rdoh">${T('Click on the page to type. Enter to place.','Haz clic en la página y escribe. Enter para colocar.')}</span>`:''}`};
 opt.addEventListener('click',e=>{const c=e.target.closest('[data-c]'),z=e.target.closest('[data-s]');if(c)TS.col[TS.tool]=c.dataset.c;else if(z)TS.sz[TS.tool]=+z.dataset.s;else return;paintOpt()});
 const setTool=t=>{dot.hidden=true;TS.tool=TS.tool===t?null:t;if(TS.tool)sr.hidden=true;rd.dataset.tool=TS.tool||'';paintOpt()};
 addEventListener('keydown',e=>{if(!document.body.contains(rd)||e.target.closest&&e.target.closest('.rdsr'))return;const tg=e.target.tagName;if(/^(INPUT|TEXTAREA|SELECT)$/.test(tg))return;
  if((e.ctrlKey||e.metaKey)&&!e.altKey&&(e.key.toLowerCase()==='z'||e.key.toLowerCase()==='y')){e.preventDefault();e.stopImmediatePropagation();hgoA(e.key.toLowerCase()==='y'||e.shiftKey?1:-1)}
  else if(e.key==='Escape'&&TS.tool){setTool(TS.tool)}},true);
 /* export with drawings */
 async function exportPdf(){const B=await PL();const d=await B.PDFDocument.load(await f0.arrayBuffer(),{ignoreEncryption:true}),pp=d.getPages();
  for(const p of pages){if(!p.ann.length)continue;const pgx=pp[p.idx],cb=pgx.getCropBox(),W=cb.width,H=cb.height,R=((pgx.getRotation().angle%360)+360)%360,odd=R===90||R===270,dw=odd?H:W,dh=odd?W:H;
   const mp=(fx,fy)=>{let x,y;if(R===0){x=fx*W;y=(1-fy)*H}else if(R===90){x=fy*W;y=fx*H}else if(R===180){x=(1-fx)*W;y=fy*H}else{x=(1-fy)*W;y=(1-fx)*H}return[cb.x+x,cb.y+y]};
   const rgb=h=>B.rgb(parseInt(h.slice(1,3),16)/255,parseInt(h.slice(3,5),16)/255,parseInt(h.slice(5,7),16)/255);
   for(const it of p.ann){
    if(it.t==='text'){const k=3,lines=it.txt.split('\n'),cv=document.createElement('canvas'),x=cv.getContext('2d'),f=`${it.s*k}px Helvetica, Arial, sans-serif`;x.font=f;const wd=Math.ceil(Math.max(...lines.map(l=>x.measureText(l).width))+4),ht=Math.ceil(lines.length*it.s*1.2*k+it.s*.3*k);cv.width=wd;cv.height=ht;x.font=f;x.fillStyle=it.c;x.textBaseline='alphabetic';lines.forEach((l,i)=>x.fillText(l,0,it.s*.85*k+i*it.s*1.2*k));
     const bl=await new Promise(r=>cv.toBlob(r,'image/png')),im=await d.embedPng(await bl.arrayBuffer()),[ax,ay]=mp(it.x,it.y+ht/k/dh);pgx.drawImage(im,{x:ax,y:ay,width:wd/k,height:ht/k,rotate:B.degrees(R)})}
    else{const a=it.pts.map(q=>mp(q[0],q[1]));if(a.length===1)a.push([a[0][0]+.01,a[0][1]]);const dd=curve(a.map(q=>[q[0],-q[1]]),2);
     pgx.drawSvgPath(dd,{x:0,y:0,borderColor:rgb(it.c),borderWidth:it.w,borderOpacity:it.t==='hl'?.5:1,borderLineCap:B.LineCapStyle.Round,...(it.t==='hl'?{blendMode:B.BlendMode.Multiply}:{})})}}}
  return new Blob([await d.save()],{type:'application/pdf'})}
 rd.querySelector('#vdl').addEventListener('click',e=>{e.preventDefault();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  X.dlScreen(tl(),async()=>hasAnn()?{name:f0.name.replace(/\.pdf$/i,'')+'-annotated.pdf',blob:await exportPdf()}:{name:f0.name,blob:f0})});
 function tl(){return T('Download PDF','Descargar PDF')}
 async function printIt(){let u=url;if(hasAnn()){try{u=URL.createObjectURL(await exportPdf())}catch(x){}}
  const fr=document.createElement('iframe');fr.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';fr.src=u;fr.onload=()=>{try{fr.contentWindow.focus();fr.contentWindow.print()}catch(x){window.open(u,'_blank')}};document.body.append(fr);setTimeout(()=>fr.remove(),60000)}
 /* read aloud */
 const synth=window.speechSynthesis,rbtn=rd.querySelector('[data-a=ra]');let rTok=0,rOn=false,rPage=1,rK=0,rCh=[];
 const rst=rd.querySelector('#rstat'),rv=rd.querySelector('#rvoice'),rr=rd.querySelector('#rrate'),rpl=rd.querySelector('[data-a=rplay]');
 if(!synth||typeof SpeechSynthesisUtterance==='undefined'){rbtn.parentNode.remove()}
 else{
  const fillV=()=>{const vs=synth.getVoices();if(!vs.length||rv.options.length===vs.length)return;const lg=(navigator.language||'en').slice(0,2).toLowerCase(),keep=rv.value;rv.innerHTML=vs.map((v,i)=>`<option value="${i}">${esc(v.name)} (${esc(v.lang)})</option>`).join('');const k=vs.findIndex(v=>v.lang.toLowerCase().startsWith(lg));rv.value=keep||String(k>=0?k:0)};
  fillV();synth.addEventListener&&synth.addEventListener('voiceschanged',fillV);
  const chunk=t=>{const out=[];(t.match(/[^.!?।。]+[.!?।。]*\s*/g)||[]).forEach(s=>{while(s.length>180){let k=s.lastIndexOf(' ',180);if(k<60)k=180;out.push(s.slice(0,k));s=s.slice(k)}if(s.trim())out.push(s)});return out};
  const ui=()=>{rpl.innerHTML=svg(rOn?'pause':'play');rpl.setAttribute('aria-label',rOn?'Pause':'Play');rbtn.classList.toggle('on',rOn)};
  const say=(k,my)=>{if(my!==rTok)return;if(!document.body.contains(rd)||token!==G()){stopR();return}
   if(k>=rCh.length){if(rPage<n)playR(rPage+1);else stopR(T('Finished.','Terminado.'));return}
   rK=k;rst.textContent=T(`Page ${rPage} of ${n} · part ${k+1}/${rCh.length}`,`Página ${rPage} de ${n} · parte ${k+1}/${rCh.length}`);
   const u=new SpeechSynthesisUtterance(rCh[k]),vs=synth.getVoices(),v=vs[+rv.value];if(v){u.voice=v;u.lang=v.lang}u.rate=+rr.value||1;
   u.onend=()=>say(k+1,my);u.onerror=()=>{if(my===rTok)say(k+1,my)};synth.speak(u)};
  async function playR(i,k0=0){const my=++rTok;synth.cancel();rOn=true;rPage=i;ui();go(i);
   let tx='';try{tx=await text(i-1)}catch(x){}if(my!==rTok)return;rCh=chunk(tx);
   if(!rCh.length){rst.textContent=T(`Page ${i}: no readable text.`,`Página ${i}: sin texto legible.`);if(i<n)setTimeout(()=>{if(my===rTok)playR(i+1)},500);else stopR();return}
   say(k0,my)}
  function stopR(m){rTok++;rOn=false;try{synth.cancel()}catch(x){}ui();rst.textContent=m||''}
  const pauseR=()=>{rTok++;rOn=false;synth.cancel();ui();rst.textContent=T('Paused.','En pausa.')};
  ACT.ra={play:()=>{if(rOn)pauseR();else if(rCh.length&&rPage===cur&&rK<rCh.length&&rst.textContent.startsWith(T('Paused','En pausa')))playR2();else playR(cur)},prev:()=>playR(Math.max(1,(rOn?rPage:cur)-1)),next:()=>playR(Math.min(n,(rOn?rPage:cur)+1)),stop:()=>stopR()};
  const playR2=()=>{const my=++rTok;rOn=true;ui();say(rK,my)};
  const redo=()=>{if(rOn)playR(rPage,rK)};rv.addEventListener('change',redo);rr.addEventListener('change',redo);
  addEventListener('pagehide',()=>{try{synth.cancel()}catch(x){}});
 }
 function ACT(a,b){
  if(a==='find'){vmEl.hidden=raEl.hidden=true;return false}
  if(a==='view'){raEl.hidden=sr.hidden=true;vmEl.hidden=!vmEl.hidden;return true}
  if(a==='ra'){vmEl.hidden=sr.hidden=true;raEl.hidden=!raEl.hidden;return true}
  if(TOOLS.includes(a)){setTool(a);return true}
  if(a==='undo'){hgoA(-1);return true}if(a==='redo'){hgoA(1);return true}
  if(a==='prev'){step(-1);return true}if(a==='next'){step(1);return true}
  if(a==='vm'){setVm(b.dataset.v);vmEl.hidden=true;return true}
  if(a.startsWith('r')&&ACT.ra&&ACT.ra[a.slice(1)]){ACT.ra[a.slice(1)]();return true}
  return false}
 updH();
 const fsb=rd.querySelector('[data-a=fs]'),fsc=()=>{const on=document.fullscreenElement===rd||document.webkitFullscreenElement===rd;fsb.innerHTML=svg(on?'fsx':'fs');fsb.title=on?T('Exit full screen','Salir de pantalla completa'):T('Full screen','Pantalla completa');fsb.classList.toggle('on',on)};document.addEventListener('fullscreenchange',fsc);document.addEventListener('webkitfullscreenchange',fsc);

 layout();ths.children[0]&&ths.children[0].classList.add('cur');
}
X.V.viewer=viewer;
})();
