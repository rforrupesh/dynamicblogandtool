/* automatic tooltips: icon-only or cut-off controls, worked out at hover time */
(()=>{const tip=document.getElementById('tip'),SEL='button,a[href],summary,select,input,[role=button]';
let cur=null,held=null,timer=0,hide=0;
const shown=el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){if(!n.textContent.trim())continue;const p=n.parentElement,cs=getComputedStyle(p),r=p.getBoundingClientRect();
  if(parseFloat(cs.fontSize)>0&&cs.visibility!=='hidden'&&+cs.opacity>0&&r.width>2&&r.height>2)return true}return false};
const cut=el=>[el,...el.querySelectorAll('*')].some(x=>{const c=getComputedStyle(x);return(c.textOverflow==='ellipsis'&&x.scrollWidth>x.clientWidth+1)||(+c.webkitLineClamp>0&&x.scrollHeight>x.clientHeight+1)});
const label=el=>(el.getAttribute('title')||el.dataset.title||el.getAttribute('aria-label')||el.textContent||'').trim().replace(/\s+/g,' ');
function off(){clearTimeout(timer);clearTimeout(hide);tip.hidden=true;
 if(cur&&cur.dataset.title){if(!cur.hasAttribute('title'))cur.title=cur.dataset.title;delete cur.dataset.title}cur=null}
function on(el){off();if(!el||el.id==='fab'||el.id==='totop'||el.matches('input,select'))return;
 if(el.matches('summary')&&el.parentElement.open)return;
 const t=label(el);if(!t)return;
 if(shown(el)&&!cut(el)){if(el.title===t&&t===el.textContent.trim()){cur=el;el.dataset.title=t;el.removeAttribute('title')}return}
 cur=el;if(el.title){el.dataset.title=el.title;el.removeAttribute('title')}
 timer=setTimeout(()=>{if(!el.isConnected)return off();if(el.classList.contains('copied'))return;if(shown(el)&&!cut(el))return;tip.textContent=t;tip.hidden=false;
  const r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight,W=document.documentElement.clientWidth,z=parseFloat(getComputedStyle(document.documentElement).zoom)||1;
  let x=r.left+r.width/2-w*z/2,y=r.bottom+8;
  if(r.right<=90*z){x=r.right+8;y=r.top+r.height/2-h*z/2}
  else if(y+h*z>innerHeight-4)y=r.top-h*z-8;
  x=Math.max(8,Math.min(x,W-w*z-8));tip.style.left=x/z+'px';tip.style.top=y/z+'px'},300)}
addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const el=e.target.closest(SEL);if(el!==cur)on(el)});
addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))on(e.target.closest(SEL))});
addEventListener('focusout',off);
addEventListener('pointerdown',e=>{off();held=null;if(e.pointerType!=='touch')return;const el=e.target.closest(SEL);
 if(el)timer=setTimeout(()=>{on(el);if(cur){held=el;hide=setTimeout(off,1800)}},200)});
addEventListener('pointerup',e=>{if(e.pointerType==='touch'&&!held)off()});
addEventListener('pointercancel',off);
addEventListener('click',e=>{if(held&&held.contains(e.target)){e.preventDefault();e.stopPropagation()}held=null},true);
addEventListener('scroll',off,{passive:true,capture:true});
addEventListener('hashchange',off);
addEventListener('keydown',e=>{if(e.key==='Escape')off()});
})();