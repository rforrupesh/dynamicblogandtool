/* Page previews: thumbnails you can drag, click or rotate, and big previews you can drop things on. */
(()=>{
const X=window.__tools;if(!X)return;
const{ST,ID,T,esc,$,get,pjDoc,renderPage,files,sortable,PL}=X;
const MODE={reorder:'order',delete:'del',rotate:'rot',split:'sel',reverse:'rev',first:'first',oddeven:'oe',blank:'slot'};

const BIG=['sign','crop','watermark','numbers'];
const LJ={};const chunk=n=>LJ[n]||(LJ[n]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=__u('v-'+n+'.min.js?v=__BUILD__');s.onload=ok;s.onerror=()=>{delete LJ[n];no(new Error(T('Could not load the tool code. Check your connection and try again.','No se pudo cargar el código. Revisa tu conexión e inténtalo de nuevo.')))};document.head.append(s)}));
window.__zoom=(...a)=>chunk('zoom').then(()=>window.__zoomImpl(...a));
if(!(ID in MODE)&&!BIG.includes(ID)&&ID!=='viewer')return;
const pv=document.createElement('div');pv.id='pv';pv.className='pv';$('#list').after(pv);document.documentElement.classList.add('pvtool');
document.documentElement.dataset.view=ID in MODE?'grid':ID==='viewer'?'viewer':'big';
let gen=0;
const dpr=Math.min(devicePixelRatio||1,2);
const setStatus=(m,err)=>{const s=$('#status');s.textContent=m;s.classList.toggle('err',!!err)};

/* ---------- undo / redo ---------- */
const HI={s:[],i:-1,restore:null,undo:null,redo:null};
const snap=()=>JSON.stringify({sp:[ST.spMode,ST.ranges,ST.skipTxt,ST.skipInv],pg:ST.pg,slot:ST.slot,sig:ST.sig,wm:ST.wm,crop:['t','r','b','l'].map(k=>{const e=document.getElementById('o-'+k);return e?e.value:null})});
function hsync(){if(HI.undo)HI.undo.disabled=HI.i<=0;if(HI.redo)HI.redo.disabled=HI.i>=HI.s.length-1}
function hpush(){const j=snap();if(HI.s[HI.i]===j)return;HI.s=HI.s.slice(0,HI.i+1);HI.s.push(j);if(HI.s.length>100)HI.s.shift();HI.i=HI.s.length-1;hsync()}
function hreset(){HI.s=[];HI.i=-1;hpush()}
function hgo(d){const k=HI.i+d;if(k<0||k>=HI.s.length)return;HI.i=k;const o=JSON.parse(HI.s[k]);if(o.sp&&o.sp[0]){[ST.spMode,ST.ranges,ST.skipTxt,ST.skipInv]=o.sp}ST.pg=o.pg;ST.slot=o.slot;ST.sig=o.sig;ST.wm=o.wm;o.crop.forEach((v,j)=>{const e=document.getElementById('o-'+'trbl'[j]);if(e&&v!==null)e.value=v});if(HI.restore)HI.restore();hsync()}
function histBtns(bar){const u=document.createElement('button'),r=document.createElement('button');
 [u,r].forEach(b=>{b.type='button';b.className='yb sm icon'});u.textContent='↶';r.textContent='↷';u.title=T('Undo (Ctrl+Z)','Deshacer (Ctrl+Z)');r.title=T('Redo (Ctrl+Y)','Rehacer (Ctrl+Y)');u.setAttribute('aria-label',u.title);r.setAttribute('aria-label',r.title);
 u.onclick=()=>hgo(-1);r.onclick=()=>hgo(1);bar.prepend(u,r);HI.undo=u;HI.redo=r;hsync()}
addEventListener('keydown',e=>{const t=e.target;if(t&&/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))return;
 if((e.ctrlKey||e.metaKey)&&!e.altKey){const k=e.key.toLowerCase();if(k==='z'){e.preventDefault();hgo(e.shiftKey?1:-1)}else if(k==='y'){e.preventDefault();hgo(1)}}});

/* ---------- shared: drag helper ---------- */
function drag(el,fn,start,end){el.addEventListener('pointerdown',e=>{if(e.button>0)return;e.preventDefault();e.stopPropagation();el.setPointerCapture(e.pointerId);const s={x:e.clientX,y:e.clientY};const st=start&&start();
 const mv=ev=>fn(ev.clientX-s.x,ev.clientY-s.y,st,ev);const up=()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);if(end)end()};
 el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)})}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

X.V={G:()=>gen,pv,dpr,setStatus,HI,hsync,hpush,hreset,hgo,histBtns,drag,clamp,clearCache:()=>{}};
const VN=ID in MODE?'grid':ID==='viewer'?'viewer':'big';
const warm=()=>{chunk(VN).catch(()=>{})};{const d=document.getElementById('drop'),f=document.getElementById('file');['pointerenter','touchstart','focusin','dragenter'].forEach(e=>d&&d.addEventListener(e,warm,{once:true,passive:true}));f&&f.addEventListener('click',warm,{once:true});if('requestIdleCallback' in window)requestIdleCallback(()=>{if(!/^(1|true)$/.test(String(navigator.connection&&navigator.connection.saveData)))warm()},{timeout:4000})}
window.__view={async onFiles(){
 const token=++gen;X.V.clearCache();pv.innerHTML='';document.querySelectorAll('.wr .split').forEach(e=>e.remove());ST.pg=[];ST.sig=null;ST.wm={cx:.5,cy:.5};ST.slot=1;const f=files();if(!f.length)return;
 let doc;try{doc=await pjDoc(f[0])}catch(e){if(token===gen)setStatus(e.message,true);return}
 if(token!==gen)return;ST.doc=doc;
 {const wr=$('.wr');const old=wr.querySelector('.pfile');if(old)old.remove();const tt=wr.querySelector('.ptitle');if(tt)tt.remove();const th=document.createElement('div');th.className='ptitle';th.textContent=(document.querySelector('h1')||{}).firstChild?.textContent.trim()||'';wr.prepend(th);const c=document.createElement('div');c.className='pfile';const kb=f[0].size>1048576?(f[0].size/1048576).toFixed(1)+' MB':Math.max(1,Math.round(f[0].size/1024))+' KB';c.innerHTML=`<div class="fi"><b title="${esc(f[0].name)}">${esc(f[0].name)}</b><small>${doc.numPages} ${T('pages','páginas')} · ${kb}</small></div><button type="button" class="yb sm" id="chg" title="${T('Change file','Cambiar archivo')}">↻ ${T('Change','Cambiar')}</button>`;th.after(c);c.querySelector('#chg').onclick=()=>$('#file').click()}
 try{await chunk(VN)}catch(err){if(token===gen)setStatus(err.message,true);return}if(token!==gen)return;await X.V[VN](doc,token)}};
})();

