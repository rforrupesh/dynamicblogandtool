(()=>{
const X=window.__tools;const{ST,ID,T,esc,$,get,pjDoc,renderPage,files,sortable,PL}=X;const{G,pv,dpr,HI,hpush,hreset,histBtns,drag,clamp}=X.V;
const MODE={reorder:'order',delete:'del',rotate:'rot',split:'sel',reverse:'rev',first:'first',oddeven:'oe',blank:'slot'};
/* ---------- big preview with overlays ---------- */
async function big(doc,token){
 const n=doc.numPages;ST.bp.page=ID==='sign'?n-1:0;
 const nav=document.createElement('div');nav.className='pvbar';const lab=document.createElement('span');lab.className='pvinfo';
 const prev=document.createElement('button'),next=document.createElement('button');[prev,next].forEach(b=>{b.type='button';b.className='yb sm'});prev.textContent='←';next.textContent='→';
 prev.setAttribute('aria-label',T('Previous page','Página anterior'));next.setAttribute('aria-label',T('Next page','Página siguiente'));
 nav.append(prev,lab,next);histBtns(nav);let restoreBig=()=>{};const hint=document.createElement('span');hint.className='pvinfo';nav.append(hint);
 hint.textContent={sign:T('Draw your signature below, then drag it into place.','Dibuja tu firma abajo y arrástrala a su lugar.'),crop:T('Drag the edges to crop. Values update on the right.','Arrastra los bordes para recortar.'),watermark:T('Drag the text to place it.','Arrastra el texto para colocarlo.'),numbers:T('Preview of the page number.','Vista previa del número de página.')}[ID]||'';
 const bp=document.createElement('div');bp.className='bp';const cv=document.createElement('canvas');bp.append(cv);pv.append(nav,bp);
 let PW=1,PH=1,Wc=1,Hc=1;const ov=document.createElement('div');ov.className='ov';bp.append(ov);
 async function show(i){ST.bp.page=i;lab.textContent=T(`Page ${i+1} of ${n}`,`Página ${i+1} de ${n}`);prev.disabled=i===0;next.disabled=i===n-1;
  const Wmax=Math.min(pv.clientWidth||520,560);const page=await doc.getPage(i+1);const v1=page.getViewport({scale:1});const sc=(Wmax*dpr)/v1.width;const vp=page.getViewport({scale:sc});
  cv.width=Math.ceil(vp.width);cv.height=Math.ceil(vp.height);const ctx=cv.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,cv.width,cv.height);await page.render({canvasContext:ctx,viewport:vp}).promise;
  PW=v1.width;PH=v1.height;Wc=Wmax;Hc=Wmax*PH/PW;bp.style.width=Wc+'px';cv.style.width='100%';cv.style.height='auto';place()}
 prev.onclick=()=>show(ST.bp.page-1);next.onclick=()=>show(ST.bp.page+1);
 let place=()=>{};
 if(ID==='sign'){
  let sg=null,img=null;
  place=()=>{if(sg){img.style.left=sg.x*100+'%';img.style.top=sg.y*100+'%';img.style.width=sg.w*100+'%'}};
  const mk=()=>{ov.innerHTML='';img=new Image();img.src=sg.url;img.className='sigov';img.draggable=false;const rz=document.createElement('span');rz.className='rz';const wrap=document.createElement('div');wrap.className='sigbox';wrap.append(img,rz);ov.append(wrap);img=wrap;
   drag(wrap,(dx,dy,s)=>{sg.x=clamp(s.x+dx/Wc,0,1-sg.w);sg.y=clamp(s.y+dy/Hc,0,1-sg.w*sg.ar*Wc/Hc);place()},()=>({x:sg.x,y:sg.y}),hpush);
   drag(rz,(dx,dy,s)=>{sg.w=clamp(s.w+dx/Wc,.08,Math.min(.9,1-sg.x));place()},()=>({w:sg.w}),hpush);place()};
  restoreBig=()=>{sg=ST.sig;if(sg)mk();else ov.innerHTML=''};
  const pad=document.getElementById('o-pad');
  const refresh=()=>{const x=pad.getContext('2d'),d=x.getImageData(0,0,pad.width,pad.height).data;let a=pad.width,b=0,c=pad.height,e=0;
   for(let yy=0;yy<pad.height;yy++)for(let xx=0;xx<pad.width;xx++)if(d[(yy*pad.width+xx)*4+3]>10){a=Math.min(a,xx);b=Math.max(b,xx);c=Math.min(c,yy);e=Math.max(e,yy)}
   if(b<a)return;const cc=document.createElement('canvas');cc.width=b-a+8;cc.height=e-c+8;cc.getContext('2d').drawImage(pad,a-4,c-4,cc.width,cc.height,0,0,cc.width,cc.height);
   const url=cc.toDataURL('image/png'),ar=cc.height/cc.width;const keep=sg;sg=ST.sig={url,ar,x:keep?keep.x:.55,y:keep?keep.y:.8,w:keep?keep.w:.3};ST.sig=sg;mk();hpush()};
  pad.addEventListener('pointerup',()=>setTimeout(refresh,0));
  document.getElementById('padclear').addEventListener('click',()=>{sg=null;ST.sig=null;ov.innerHTML='';hpush()});
 }
 if(ID==='crop'){
  const inp=['t','r','b','l'].map(k=>document.getElementById('o-'+k));const M={t:0,r:0,b:0,l:0};
  const box=document.createElement('div');box.className='cropbox';ov.append(box);ov.classList.add('clip');
  const mm2f=(k,v)=>(k==='t'||k==='b')?v/25.4*72/PH:v/25.4*72/PW,f2mm=(k,f)=>(k==='t'||k==='b')?f*PH*25.4/72:f*PW*25.4/72;
  const readInputs=()=>['t','r','b','l'].forEach(k=>M[k]=clamp(mm2f(k,+document.getElementById('o-'+k).value||0),0,.45));
  place=()=>{readInputs();box.style.inset=`${M.t*100}% ${M.r*100}% ${M.b*100}% ${M.l*100}%`};
  ['t','r','b','l'].forEach(k=>{const h=document.createElement('span');h.className='ch ch-'+k;box.append(h);
   drag(h,(dx,dy,s)=>{const d=k==='t'?dy/Hc:k==='b'?-dy/Hc:k==='l'?dx/Wc:-dx/Wc;M[k]=clamp(s[k]+d,0,.45);document.getElementById('o-'+k).value=f2mm(k,M[k]).toFixed(0);place()},()=>({...M}),hpush)});
  restoreBig=()=>place();
  inp.forEach(i=>{i.addEventListener('input',place);i.addEventListener('change',hpush)});
 }
 if(ID==='watermark'){
  const el=document.createElement('div');el.className='wmov';ov.append(el);
  place=()=>{const size=+get('size')||60,op=+get('op')||.3,ang=+get('angle')||0;el.textContent=get('text')||' ';
   el.style.fontSize=size*(Wc/PW)+'px';el.style.opacity=Math.min(1,op*1.6);el.style.left=ST.wm.cx*100+'%';el.style.top=ST.wm.cy*100+'%';el.style.transform=`translate(-50%,-50%) rotate(${-ang}deg)`};
  drag(el,(dx,dy,s)=>{ST.wm.cx=clamp(s.x+dx/Wc,0,1);ST.wm.cy=clamp(s.y+dy/Hc,0,1);place()},()=>({x:ST.wm.cx,y:ST.wm.cy}),hpush);restoreBig=()=>place();
  ['text','size'].forEach(k=>document.getElementById('o-'+k).addEventListener('input',place));['op','angle'].forEach(k=>document.getElementById('o-'+k).addEventListener('change',place));
 }
 if(ID==='numbers'){
  const el=document.createElement('div');el.className='numov';ov.append(el);
  place=()=>{const pos=get('pos'),fmt=get('fmt'),st=+get('start')||1;const k=Wc/PW;el.textContent=fmt==='of'?T(`${ST.bp.page+st} of ${n+st-1}`,`${ST.bp.page+st} de ${n+st-1}`):String(ST.bp.page+st);el.style.fontSize=11*k+'px';
   el.style.left=el.style.right=el.style.top=el.style.bottom='auto';el.style.transform='';
   if(pos.endsWith('c')){el.style.left='50%';el.style.transform='translateX(-50%)'}else if(pos.endsWith('r'))el.style.right=36*k+'px';else el.style.left=36*k+'px';
   if(pos.startsWith('b'))el.style.bottom=28*k+'px';else el.style.top=(38-11)*k+'px'};
  ['pos','fmt'].forEach(k=>document.getElementById('o-'+k).addEventListener('change',place));document.getElementById('o-start').addEventListener('input',place);
 }
 await show(ST.bp.page);
 if(ID==='crop')place();
 HI.restore=restoreBig;hreset();
 addEventListener('keydown',e=>{if(!document.body.contains(bp)||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;if(e.key==='ArrowLeft'&&!prev.disabled)prev.click();if(e.key==='ArrowRight'&&!next.disabled)next.click()})}

X.V.big=big;
})();
