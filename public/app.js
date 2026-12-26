(()=>{
const U=window.__U,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],de=document.documentElement,small=matchMedia('(max-width:720px)');
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem('pd-'+k));return v===null||v===undefined?d:v}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem('pd-'+k,JSON.stringify(v))}catch(e){}};
const ids=U.tools.map(t=>t.id),byId=Object.fromEntries(U.tools.map(t=>[t.id,t]));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const link=t=>`<a class="side-link" href="${t.href}" title="${esc(t.n)}">${U.icons[t.id]||''}<span>${esc(t.n)}</span></a>`;

/* ---------- sidebar ---------- */
const app=$('#app'),nb=$('.nb');
function sidebar(open,keep){app.classList.toggle('shut',!open);app.classList.remove('peek');nb.classList.toggle('open',open);$('#panel').setAttribute('aria-expanded',open);$('#logo').setAttribute('aria-expanded',open);if(keep&&!small.matches)save('side',open)}
const initial=()=>sidebar(!small.matches&&load('side',!matchMedia('(max-width:1023px)').matches)!==false);
const peek=on=>app.classList.toggle('peek',on);
function drawer(on){if(on){app._was=app.classList.contains('shut');app.classList.remove('shut','peek')}else if(app._was!==undefined){app.classList.toggle('shut',app._was);app._was=undefined}app.classList.toggle('drawer',on);$('#panel').setAttribute('aria-expanded',on)}
$('#panel').onclick=$('#logo').onclick=()=>de.classList.contains('working')?drawer(!app.classList.contains('drawer')):sidebar(app.classList.contains('shut'),true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&app.classList.contains('drawer')&&!document.querySelector('.proc:not([hidden]),.zv')){drawer(false)}});
new MutationObserver(()=>{if(!de.classList.contains('working')&&app.classList.contains('drawer'))drawer(false)}).observe(de,{attributes:true,attributeFilter:['class']});
$('#side').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!small.matches&&app.classList.contains('shut'))peek(true)});
$('#side').addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')peek(false)});
$('#shade').onclick=()=>app.classList.contains('drawer')?drawer(false):sidebar(false);
let shutG=load('grp',['Optimise','Convert','Security','Tiny']);if(!Array.isArray(shutG))shutG=[];
$$('#side .box').forEach(bx=>{const g=bx.querySelector('.grp'),k=g.dataset.grp,hasOn=!!bx.querySelector('.side-link.on');const open=hasOn||!shutG.includes(k);bx.classList.toggle('closed',!open);g.setAttribute('aria-expanded',open)});
$('#side').addEventListener('click',e=>{const b=e.target.closest('[data-grp]');if(!b)return;const rail=app.classList.contains('shut')&&!app.classList.contains('peek')&&!small.matches;
 if(rail){b.parentNode.classList.add('closed');sidebar(true,true)}
 const open=b.parentNode.classList.toggle('closed')===false;b.setAttribute('aria-expanded',open);shutG=shutG.filter(x=>x!==b.dataset.grp);if(!open)shutG.push(b.dataset.grp);save('grp',shutG)});
small.addEventListener('change',initial);initial();
$('#side').addEventListener('click',e=>{if(e.target.closest('a.side-link')){if(app.classList.contains('drawer'))drawer(false);else if(small.matches)sidebar(false)}});

/* ---------- search ---------- */
const sbtn=$('#sbtn');
function searching(on){nb.classList.toggle('searching',on);sbtn.innerHTML=on?U.I.back:U.I.search;sbtn.setAttribute('aria-expanded',on);if(on)$('#q').focus();else{$('#q').value='';$('#hits').hidden=true}}
sbtn.onclick=()=>searching(!nb.classList.contains('searching'));
function hits(){const q=$('#q').value.trim().toLowerCase(),box=$('#hits');box.hidden=!q;if(!q)return;
 const m=U.tools.filter(t=>(t.id+' '+t.n+' '+t.d).toLowerCase().includes(q));box.innerHTML=m.map(link).join('')||`<p>${esc(U.s.nohit)}</p>`}
$('#q').oninput=$('#q').onfocus=hits;
$('#q').onkeydown=e=>{if(e.key==='Enter'){const a=$('#hits a');if(a&&!$('#hits').hidden)location.href=a.href}};

/* ---------- favourites ---------- */
let favs=load('fav',[]);favs=Array.isArray(favs)?favs.filter(x=>ids.includes(x)):[];
function menus(){$('#mfav').innerHTML=favs.map(id=>link(byId[id])).join('')||`<p>${esc(U.s.nofav)}</p>`;
 $$('[data-fav]').forEach(b=>{const on=favs.includes(b.dataset.fav);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.innerHTML=on?U.I.starf:U.I.star})}
menus();

/* ---------- theme ---------- */
const osDark=matchMedia('(prefers-color-scheme:dark)');
let pref=load('theme','system');if(!['system','light','dark'].includes(pref))pref='system';
function theme(){
 if(pref==='system')delete de.dataset.theme;else de.dataset.theme=pref;
 const d=(pref==='system'?(osDark.matches?'dark':'light'):pref)==='dark';de.setAttribute('data-bs-theme',d?'dark':'light');
 const n={system:U.s.sys,light:U.s.light,dark:U.s.dark},ti={system:U.I.display,light:U.I.sun,dark:U.I.moon};
 const b=$('#bdark'),label=U.s.themeLbl+n[pref];b.innerHTML=ti[pref];b.title=label;b.setAttribute('aria-label',label);
 const opts=cls=>['system','light','dark'].map(k=>`<button class="${cls}${cls&&k===pref?' on':''}" data-mode="${k}" aria-pressed="${k===pref}">${ti[k]} <span>${n[k]}</span></button>`).join('');
 $('#mtheme').innerHTML=opts('side-link');$('#fseg').innerHTML=opts('')}
osDark.addEventListener('change',theme);theme();

/* ---------- global clicks ---------- */
const closeMenus=except=>$$('details.dd').forEach(d=>{if(d!==except)d.open=false});
document.addEventListener('click',e=>{
 closeMenus(e.target.closest('details.dd'));
 if(!e.target.closest('.find'))$('#hits').hidden=true;
 if(nb.classList.contains('searching')&&(!e.target.closest('.nb')||e.target.closest('#hits a')))setTimeout(()=>searching(false));
 const md=e.target.closest('[data-mode]');if(md){pref=md.dataset.mode;save('theme',pref);closeMenus();theme();return}
 const f=e.target.closest('[data-fav]');if(f){e.preventDefault();const id=f.dataset.fav;favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];save('fav',favs);menus();return}
 const c=e.target.closest('[data-chip]');if(c){$$('.chip').forEach(x=>x.classList.toggle('on',x===c));$$('.grid .wrap').forEach(w=>w.hidden=c.dataset.chip!=='All'&&w.dataset.g!==c.dataset.chip)}
 const fl=e.target.closest('[data-filter]');if(fl){filterPosts(fl.dataset.filter)}
 const cp=e.target.closest('[data-copy]');if(cp)copyLink(cp);
 const toc=e.target.closest('[data-toc]');if(toc){e.preventDefault();document.getElementById(toc.dataset.toc)?.scrollIntoView({behavior:'smooth'});if(!matchMedia('(min-width:961px)').matches)toc.closest('details').open=false}
},true);
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='b'){e.preventDefault();if(!de.classList.contains('working'))$('#logo').click()}
 if(e.key==='Escape'){searching(false);closeMenus();$('#hits').hidden=true;if(small.matches)sidebar(false)}});
document.addEventListener('pointerdown',e=>{
 const t=e.target.closest('.side-link,.nbtn,button.grp,.chip,.tool,.btn,.yb,[role=tab],.sptabs button,.seg button,.rdb,.rdvm button,.rdra button');if(!t||t.disabled)return;
 if(getComputedStyle(t).position==='static')t.style.position='relative';t.style.overflow='hidden';
 const r=t.getBoundingClientRect(),d=2*Math.hypot(r.width,r.height),x=document.createElement('span');
 x.className='ripple';x.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;
 t.append(x);setTimeout(()=>x.remove(),550)});

/* ---------- blog filter + toc ---------- */
function filterPosts(c){const g=$('#bgrid');if(!g)return;$$('#bchips .chip').forEach(x=>x.classList.toggle('on',x.dataset.filter===c));
 $$('#bgrid .post').forEach(p=>p.hidden=!!c&&p.dataset.cat!==c&&!(p.dataset.tags||'').split(',').includes(c))}
if($('#bgrid')){const t=new URLSearchParams(location.search).get('tag');if(t){const known=$$('#bchips .chip').some(x=>x.dataset.filter===t);if(!known){const b=document.createElement('button');b.className='chip';b.dataset.filter=t;b.textContent='#'+t;$('#bchips').append(b)}filterPosts(t)}}
(()=>{const mq=matchMedia('(min-width:961px)');const sync=()=>$$('details.sp-toc').forEach(d=>d.open=mq.matches);mq.addEventListener('change',sync);sync()})();
function copyLink(btn){const url=btn.dataset.copy;
 const done=()=>{if(!btn.dataset.icon)btn.dataset.icon=btn.innerHTML;clearTimeout(btn._t);
  btn.innerHTML='<svg width="1em" height="1em" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5"/></svg>';btn.dataset.say=U.s.copied;btn.classList.add('copied');
  btn._t=setTimeout(()=>{btn.innerHTML=btn.dataset.icon;btn.classList.remove('copied')},1600)};
 const manual=()=>{document.querySelector('.copybox')?.remove();const d=document.createElement('div');d.className='copybox';const i=document.createElement('input');i.readOnly=true;i.value=url;d.append(i);document.body.append(d);i.select();i.onblur=()=>d.remove()};
 try{navigator.clipboard.writeText(url).then(done,manual)}catch(e){manual()}}

/* ---------- Ask AI (word matching demo) ---------- */
const KW={jpg2pdf:/(jpe?g|photo|image|scan|foto|imagen|escane).*(pdf)|(pdf).*(jpe?g)/i,pdf2jpg:/pdf.*(jpe?g|photo|image|foto|imagen)/i,merge:/merge|join|combine|unir|juntar|combinar|fusion/i,split:/split|separate|extract|dividir|separar|extraer/i,rotate:/rotate|sideways|rotar|girar|torcid/i,compress:/compress|smaller|size|comprimir|peso|liviano|pesa/i,word:/word|docx?|edit/i,lock:/password|protect|lock|contrase|prote|clave/i};
const ai=$('#ai');if(ai)ai.addEventListener('submit',e=>{e.preventDefault();const q=$('#aiq').value.trim();if(!q)return;
 const order=['jpg2pdf','pdf2jpg','merge','split','rotate','compress','word','lock'],m=order.filter(id=>KW[id].test(q)).slice(0,2);
 $('#reply').innerHTML=m.length?`<span>${esc(U.s.try)}</span>`+m.map(id=>`<a class="btn btn-primary btn-sm" href="${byId[id].href}">${U.icons[id]} ${esc(byId[id].n)}</a>`).join(''):`<span>${esc(U.s.noai)}</span>`});

/* ---------- back to top ---------- */
(()=>{const fab=$('#fab');if(!fab)return;let queued=false,timer;
 const UP='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
 const say=()=>{clearTimeout(timer);fab.classList.add('say');fab.hidden=false;timer=setTimeout(()=>{fab.classList.remove('say');later()},1400)};
 $('#foot').addEventListener('click',e=>{if(e.target.closest('#totop')){say();scrollTo({top:0,behavior:'smooth'})}});
 function place(){queued=false;const t=$('#totop');if(!t)return;const z=+getComputedStyle(de).zoom||1,r=t.getBoundingClientRect();
  const docked=r.bottom<=innerHeight-16,show=!docked&&scrollY>20;const label=t.dataset.label||(t.dataset.label=t.textContent.replace('↑','').trim());
  [t,fab].forEach(b=>{if(b.dataset.done!==label){b.innerHTML=UP+'<span>'+label+'</span>';b.dataset.done=label;b.title=label;b.setAttribute('aria-label',label)}});
  fab.hidden=scrollY<=20||!(show||fab.classList.contains('say'));t.style.visibility=docked?'':'hidden';
  if(show)fab.style.right=Math.max(16,(de.clientWidth-r.right)/z)+'px'}
 const later=()=>{if(!queued){queued=true;requestAnimationFrame(place)}};
 addEventListener('scroll',later,{passive:true});addEventListener('resize',later);new ResizeObserver(later).observe(document.body);
 fab.onclick=()=>{say();scrollTo({top:0,behavior:'smooth'})};later();
 document.addEventListener('click',e=>{const b=e.target.closest('#fab,#totop');if(!b)return;b.classList.remove('go');void b.offsetWidth;b.classList.add('go');setTimeout(()=>b.classList.remove('go'),1200)},true)})();
})();

/* single post: highlight the table-of-contents entry of the section being read */
(()=>{let wait=false;
  const spy=()=>{wait=false;
    const links=[...document.querySelectorAll('.sp-toc [data-toc]')];if(!links.length)return;
    const line=(parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav'))||60)+90;
    let cur=links[0];
    for(const a of links){const h=document.getElementById(a.dataset.toc);if(h&&h.getBoundingClientRect().top<=line)cur=a}
    links.forEach(a=>{const on=a===cur;a.classList.toggle('on',on);on?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current')});
    // phone: the closed bar shows the heading being read (empty until the first one is reached)
    const now=document.querySelector('.sp-now'),h=document.getElementById(cur.dataset.toc);
    if(now){const text=h&&h.getBoundingClientRect().top<=line?cur.textContent:'';if(now.textContent!==text)now.textContent=text}
  };
  // capture: also catches scrolling inside an inner container
  addEventListener('scroll',()=>{if(!wait){wait=true;requestAnimationFrame(spy)}},{capture:true,passive:true});
  spy();
})();

/* footer end reached: show the "back to top" text next to its icon */
(()=>{const end=document.querySelector('#foot .fend');if(!end||!window.IntersectionObserver)return;
new IntersectionObserver(es=>{for(const b of document.querySelectorAll('#totop,#fab'))b.classList.toggle('atend',es[es.length-1].isIntersecting)},{threshold:.6}).observe(end)})();

/* footer panel colour follows the logo: read the main colour of the logo image */
(()=>{const foot=document.querySelector('#foot'),img=document.querySelector('.logo-mark');if(!foot||!img)return;
const pick=()=>{try{const c=document.createElement('canvas');c.width=c.height=32;const x=c.getContext('2d');x.drawImage(img,0,0,32,32);const d=x.getImageData(0,0,32,32).data;let r=0,g=0,b=0,n=0;
 for(let i=0;i<d.length;i+=4){const hi=Math.max(d[i],d[i+1],d[i+2]),lo=Math.min(d[i],d[i+1],d[i+2]);if(d[i+3]<200||hi-lo<60)continue;const w=hi-lo;r+=d[i]*w;g+=d[i+1]*w;b+=d[i+2]*w;n+=w}
 if(n)foot.style.setProperty('--logo',`rgb(${Math.round(r/n)},${Math.round(g/n)},${Math.round(b/n)})`)}catch(e){}};
img.complete&&img.naturalWidth?pick():img.addEventListener('load',pick,{once:true})})();

/* social icons: ripple from the point that was pressed */
document.addEventListener('pointerdown',e=>{const a=e.target.closest&&e.target.closest('#foot .fsoc a');if(!a)return;
 const r=a.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height)*2.4;s.className='rip';
 s.style.cssText=`width:${d}px;height:${d}px;left:${e.clientX-r.left-d/2}px;top:${e.clientY-r.top-d/2}px`;a.appendChild(s);setTimeout(()=>s.remove(),600)});
