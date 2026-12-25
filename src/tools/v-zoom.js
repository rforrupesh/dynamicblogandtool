(()=>{
const X=window.__tools;const{ST,ID,T,esc,$,get,pjDoc,renderPage,files,sortable,PL}=X;
/* ---- per-page zoom lightbox ---- */
function openZoom(k0,doc=ST.doc,pgs=ST.pg,ed=null){
 if(!doc||k0<0)return;let k=k0,Z=1,fit=1,px=0,py=0,cv=null,tk=0,deb=0;
 const o=document.createElement('div');o.className='zv';o.innerHTML=`<div class="zvb"><span class="zt"></span><span class="zs"></span>${ed?`<button type="button" class="yb sm icon" data-a="rotp" title="${T('Rotate page (R)','Girar página (R)')}" aria-label="${T('Rotate page','Girar página')}"><svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M8 3a5 5 0 1 0 4.546 2.914.5.5 0 0 1 .908-.417A6 6 0 1 1 8 2z"/><path d="M8 4.466V.534a.25.25 0 0 1 .41-.192l2.36 1.966c.12.1.12.284 0 .384L8.41 4.658A.25.25 0 0 1 8 4.466"/></svg></button><button type="button" class="yb sm icon dng" data-a="delp" title="${T('Delete / restore page (Del)','Eliminar / restaurar página (Supr)')}" aria-label="${T('Delete page','Eliminar página')}"><svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/><path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/></svg></button>`:''}<button type="button" class="yb sm icon" data-a="out" aria-label="Zoom out">−</button><b class="zp">100%</b><button type="button" class="yb sm icon" data-a="in" aria-label="Zoom in">+</button><button type="button" class="yb sm" data-a="fit">Fit</button><button type="button" class="yb sm icon" data-a="x" aria-label="Close">✕</button></div><div class="zst"></div><button type="button" class="zn l" data-a="prev" aria-label="Previous">‹</button><button type="button" class="zn r" data-a="next" aria-label="Next">›</button>`;
 document.body.append(o);const st=o.querySelector('.zst'),pp=o.querySelector('.zp'),zt=o.querySelector('.zt');
 const W=()=>st.clientWidth,H=()=>st.clientHeight;
 const place=()=>{if(!cv)return;const w=cv._w*Z,h=cv._h*Z;const mx=Math.max(0,(w-W())/2),my=Math.max(0,(h-H())/2);px=Math.max(-mx,Math.min(mx,px));py=Math.max(-my,Math.min(my,py));
  cv.style.width=w+'px';cv.style.height=h+'px';cv.style.transform=`translate3d(${(W()-w)/2+px}px,${(H()-h)/2+py}px,0)`;pp.textContent=Math.round(Z/fit*100)+'%'};
 async function draw(sharp){const my=++tk,p=pgs[k];const pg=await doc.getPage(p.i+1);const rot=((pg.rotate||0)+(p.rot||0))%360;const v1=pg.getViewport({scale:1,rotation:rot});
  fit=Math.min(W()/v1.width,H()/v1.height)*.96;if(!cv){Z=fit}
  const dpr=Math.min(devicePixelRatio||1,2),want=Math.min(4096/Math.max(v1.width,v1.height),Z*dpr*(sharp?1:.6));const vp=pg.getViewport({scale:want,rotation:rot});
  const c=document.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);await pg.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;if(my!==tk)return;
  c._w=v1.width;c._h=v1.height;if(cv)cv.replaceWith(c);else st.append(c);cv=c;c.className='zc';if(!c._set){c._set=1}place()}
 const isd=()=>{const d=!!(ed&&pgs[k].del);o.classList.toggle('isdel',d);const zs=o.querySelector('.zs');if(zs)zs.textContent=d?T('Deleted – will be removed','Eliminada – se quitará'):''};const load=async()=>{isd();o.querySelectorAll('.zn').forEach(b=>{b.hidden=pgs.length<2;b.disabled=b.dataset.a==='prev'?k===0:k===pgs.length-1});zt.textContent=T(`Page ${pgs[k].i+1} of ${pgs.length}`,`Página ${pgs[k].i+1} de ${pgs.length}`);cv=null;st.textContent='';px=py=0;await draw(true)};
 const setZ=(nz,cx,cy)=>{nz=Math.max(fit*.5,Math.min(fit*8,nz));if(!cv)return;const r=nz/Z;const ox=cx-W()/2,oy=cy-H()/2;px=ox-(ox-px)*r;py=oy-(oy-py)*r;Z=nz;place();clearTimeout(deb);deb=setTimeout(()=>draw(true),160)};
 const close=()=>{tk++;removeEventListener('keydown',key,true);o.classList.add('out');setTimeout(()=>o.remove(),140)};
 const go=d=>{const n=k+d;if(n<0||n>=pgs.length)return;k=n;load()};
 const rotP=()=>{if(!ed)return;ed.rot(k);st.textContent='';cv=null;px=py=0;draw(true)},delP=()=>{if(!ed)return;ed.del(k);isd()};
 const key=e=>{if(e.key==='Escape'){e.stopPropagation();close()}else if(e.key==='ArrowLeft')go(-1);else if(e.key==='ArrowRight')go(1);else if(ed&&(e.key==='r'||e.key==='R'))rotP();else if(ed&&(e.key==='Delete'||e.key==='Backspace'))delP();else if(e.key==='+'||e.key==='=')setZ(Z*1.25,W()/2,H()/2);else if(e.key==='-')setZ(Z/1.25,W()/2,H()/2);else if(e.key==='0'){Z=fit;px=py=0;place();draw(true)}else return;e.preventDefault()};
 addEventListener('keydown',key,true);
 o.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b){if(e.target===st&&!moved)close();return}const a=b.dataset.a;if(a==='x')close();else if(a==='prev')go(-1);else if(a==='next')go(1);else if(a==='rotp'){rotP()}else if(a==='delp'){delP()}else if(a==='in')setZ(Z*1.3,W()/2,H()/2);else if(a==='out')setZ(Z/1.3,W()/2,H()/2);else if(a==='fit'){Z=fit;px=py=0;place();draw(true)}});
 st.addEventListener('wheel',e=>{e.preventDefault();const r=st.getBoundingClientRect();setZ(Z*Math.exp(-e.deltaY*.0016),e.clientX-r.left,e.clientY-r.top)},{passive:false});
 st.addEventListener('dblclick',e=>{const r=st.getBoundingClientRect();if(Z>fit*1.2){Z=fit;px=py=0;place();draw(true)}else setZ(fit*2.5,e.clientX-r.left,e.clientY-r.top)});
 const ptr=new Map();let moved=false,d0=0,z0=1,sx=0,sy=0,multi=false;
 st.addEventListener('pointerdown',e=>{st.setPointerCapture(e.pointerId);ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;if(ptr.size===1){sx=e.clientX;sy=e.clientY;multi=false}if(ptr.size===2){multi=true;const[a,b]=[...ptr.values()];d0=Math.hypot(a.x-b.x,a.y-b.y);z0=Z}});
 st.addEventListener('pointermove',e=>{const q=ptr.get(e.pointerId);if(!q)return;const dx=e.clientX-q.x,dy=e.clientY-q.y;
  if(ptr.size===2){q.x=e.clientX;q.y=e.clientY;const[a,b]=[...ptr.values()],r=st.getBoundingClientRect();setZ(z0*Math.hypot(a.x-b.x,a.y-b.y)/d0,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);moved=true;return}
  if(Math.abs(dx)+Math.abs(dy)>2)moved=true;q.x=e.clientX;q.y=e.clientY;px+=dx;py+=dy;place()});
 const end=e=>{const dx=e.clientX-sx;if(e.type==='pointerup'&&!multi&&ptr.size===1&&Z<=fit*1.05&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(e.clientY-sy)*1.5)go(dx<0?1:-1);ptr.delete(e.pointerId);setTimeout(()=>{moved=false},0)};st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
 addEventListener('resize',()=>{if(o.isConnected)load()},{once:true});
 load()}
window.__zoomImpl=openZoom;
})();
