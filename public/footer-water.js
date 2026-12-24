(()=>{
const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const DROP='precision highp float;uniform sampler2D t;uniform vec2 c;uniform float r,s,a;varying vec2 v;void main(){vec4 i=texture2D(t,v);float d=max(0.,1.-length((c-v)*vec2(a,1.))/r);d=.5-cos(d*3.14159265)*.5;i.r+=d*s;gl_FragColor=i;}';
const STEP='precision highp float;uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){vec4 i=texture2D(t,v);float m=(texture2D(t,v-vec2(d.x,0.)).r+texture2D(t,v+vec2(d.x,0.)).r+texture2D(t,v-vec2(0.,d.y)).r+texture2D(t,v+vec2(0.,d.y)).r)*.25;i.g+=(m-i.r)*1.;i.g*=.939;i.r+=i.g;gl_FragColor=i;}';
const DRAW='precision highp float;uniform sampler2D w,k;uniform vec2 d;uniform float a,dk,gs,gl,gxp;uniform vec2 kd;uniform vec2 gp,gd;uniform vec3 bg,tx,c1,c2;varying vec2 v;void main(){vec2 v0=v,vv=v;float gw=0.;if(gs>0.){vec2 q=vec2(v.x*a,v.y)-gp;gw=exp(-dot(q,q)/(2.*gs*gs));vv=clamp(v-gw*vec2(gd.x/a,gd.y),0.,1.);}float h=texture2D(w,v0).r;vec2 g=vec2(texture2D(w,v+vec2(d.x,0.)).r-texture2D(w,v-vec2(d.x,0.)).r,texture2D(w,v+vec2(0.,d.y)).r-texture2D(w,v-vec2(0.,d.y)).r);vec3 n=normalize(vec3(-g*7.,1.));vec2 uv=vv;float m=smoothstep(.2,.8,(texture2D(k,uv+kd*vec2(.5,.5)).r+texture2D(k,uv+kd*vec2(-.5,.5)).r+texture2D(k,uv+kd*vec2(.5,-.5)).r+texture2D(k,uv-kd*.5).r)*.25);vec3 base=mix(bg,tx,m);float act=gl*exp(-pow((v.x-gxp)*a,2.)/4.);vec3 tint=mix(c1,c2,v.x);float lit=clamp(act+gw*(.55+min(length(gd)*1.2,.4)),0.,1.);vec3 col=mix(base,tint,m*lit*.85);float sp=pow(max(dot(n,normalize(vec3(-.4,.6,.7))),0.),40.);float sh=(n.x+n.y)*.5;col+=dk>.5?vec3(.75,.88,1.)*sp*.1*m:vec3(0.);gl_FragColor=vec4(col,1.);}';

function init(box){
 if(box.querySelector('canvas.water'))return;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const cv=document.createElement('canvas');cv.className='water';cv.setAttribute('aria-hidden','true');
 const gl=cv.getContext('webgl',{alpha:false,antialias:false,preserveDrawingBuffer:false});if(!gl)return;
 let T=gl.UNSIGNED_BYTE;const eh=gl.getExtension('OES_texture_half_float'),ef=gl.getExtension('OES_texture_float');gl.getExtension('OES_texture_half_float_linear');gl.getExtension('EXT_color_buffer_half_float');gl.getExtension('WEBGL_color_buffer_float');
 const W=512,H=102;
 const mk=ty=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,ty,null);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,ok:gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE}};
 let A=null,B=null;
 for(const ty of [eh&&eh.HALF_FLOAT_OES,ef&&gl.FLOAT]){if(!ty)continue;const a=mk(ty),b=mk(ty);if(a.ok&&b.ok){A=a;B=b;T=ty;break}}
 if(!A)return;
 const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return gl.getShaderParameter(s,gl.COMPILE_STATUS)?s:null};
 const pr=fs=>{const p=gl.createProgram(),a=sh(gl.VERTEX_SHADER,VS),b=sh(gl.FRAGMENT_SHADER,fs);if(!a||!b)return null;gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);return gl.getProgramParameter(p,gl.LINK_STATUS)?p:null};
 const pD=pr(DROP),pS=pr(STEP),pR=pr(DRAW);if(!pD||!pS||!pR)return;
 const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const use=p=>{gl.useProgram(p);const l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0)};
 const U=(p,n)=>gl.getUniformLocation(p,n);
 const kt=gl.createTexture();const tc=document.createElement('canvas');
 let asp=5,bounds=[];let held=false,gx=0,gy=0,gsig=0,Dx=0,Dy=0,Vx=0,Vy=0,tgx=0,tgy=0,px=0,py=0;
 function paintText(){const dpr=Math.min(Math.max(devicePixelRatio||1,2),4),w=Math.min(4096,Math.max(64,Math.round(box.clientWidth*dpr))),h=Math.max(16,Math.round(w/asp)),ht=h*138/200;const S=Math.max(1,Math.min(2,4096/w));cv.width=w;cv.height=h;tc.width=Math.round(w*S);tc.height=Math.round(h*S);const x=tc.getContext('2d');x.scale(S,S);x.imageSmoothingEnabled=true;x.fillStyle='#000';x.fillRect(0,0,w,h);const word='UNIFICARPDF';x.font='900 100px Inter,"Arial Black",system-ui,sans-serif';const mH=x.measureText('H');const cap=mH.actualBoundingBoxAscent||72;const fs=100*(ht*.96)/cap;x.font='900 '+fs+'px Inter,"Arial Black",system-ui,sans-serif';const tw=x.measureText(word).width;let ac=0;bounds=[...word].map(ch=>{const lw=x.measureText(ch).width;const o=[ac/tw,(ac+lw)/tw];ac+=lw;return o});x.save();x.translate(0,h+ht*.04);x.scale(w/tw,1);x.fillStyle='#fff';x.fillText(word,0,0);x.restore();gl.bindTexture(gl.TEXTURE_2D,kt);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tc)}
 const rgb=s=>{const m=(s||'').match(/[\d.]+/g)||[0,0,0];return[m[0]/255,m[1]/255,m[2]/255]};
 function colours(){const f=document.getElementById('foot'),cs=getComputedStyle(f);const bg=rgb(cs.backgroundColor);const chip=cs.getPropertyValue('--y-chip').trim();const tx=chip.startsWith('#')?hex(chip):(chip?rgb(chip):[.95,.95,.95]);const dark=(bg[0]*.3+bg[1]*.59+bg[2]*.11)<.5;return{bg,tx,dark,c1:dark?[.557,.792,.902]:[.353,.663,.812],c2:dark?[.847,.706,.91]:[.741,.518,.816]}}
 function hex(h){h=h.replace('#','');if(h.length==3)h=h.split('').map(c=>c+c).join('');return[parseInt(h.slice(0,2),16)/255,parseInt(h.slice(2,4),16)/255,parseInt(h.slice(4,6),16)/255]}
 function drop(x,y,r,s){gl.bindFramebuffer(gl.FRAMEBUFFER,B.f);gl.viewport(0,0,W,H);use(pD);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,A.t);gl.uniform1i(U(pD,'t'),0);gl.uniform2f(U(pD,'c'),x,y);gl.uniform1f(U(pD,'r'),r);gl.uniform1f(U(pD,'s'),s);gl.uniform1f(U(pD,'a'),W/H*0+asp);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);[A,B]=[B,A];glowE=Math.min(1,glowE+.45);glowX=x;wake()}
 function step(){gl.bindFramebuffer(gl.FRAMEBUFFER,B.f);gl.viewport(0,0,W,H);use(pS);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,A.t);gl.uniform1i(U(pS,'t'),0);gl.uniform2f(U(pS,'d'),1/W,1/H);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);[A,B]=[B,A]}
 function draw(){const c=colours();gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);use(pR);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,A.t);gl.uniform1i(U(pR,'w'),0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,kt);gl.uniform1i(U(pR,'k'),1);gl.uniform2f(U(pR,'d'),1/W,1/H);gl.uniform1f(U(pR,'a'),asp);gl.uniform1f(U(pR,'dk'),c.dark?1:0);gl.uniform1f(U(pR,'gs'),gsig);gl.uniform2f(U(pR,'kd'),1/tc.width,1/tc.height);gl.uniform1f(U(pR,'gl'),glowE);gl.uniform1f(U(pR,'gxp'),glowX);gl.uniform2f(U(pR,'gp'),gx*asp,gy);gl.uniform2f(U(pR,'gd'),Dx,Dy);gl.uniform3fv(U(pR,'bg'),c.bg);gl.uniform3fv(U(pR,'tx'),c.tx);gl.uniform3fv(U(pR,'c1'),c.c1);gl.uniform3fv(U(pR,'c2'),c.c2);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 let raf=0,until=0,vis=true,acc=0,glowE=0,glowX=.5;
 function frame(now){raf=0;if(!cv.isConnected)return;
 if(gsig>0){if(held){Dx+=(tgx-Dx)*.28;Dy+=(tgy-Dy)*.28;Vx=Vy=0}else{Vx+=-.085*Dx-.075*Vx;Vy+=-.085*Dy-.075*Vy;Dx+=Vx;Dy+=Vy;if(Math.hypot(Dx,Dy)<4e-4&&Math.hypot(Vx,Vy)<4e-4){Dx=Dy=Vx=Vy=0;gsig=0}}}
 {const L=Math.hypot(Dx,Dy),M=gsig*.92;if(L>M&&gsig>0){Dx*=M/L;Dy*=M/L}}
 glowE*=.965;acc+=2.5;while(acc>=1){step();acc-=1}draw();if(vis&&(now<until||gsig>0||glowE>.01))raf=requestAnimationFrame(frame)}
 function wake(){until=performance.now()+7000;if(!raf&&vis)raf=requestAnimationFrame(frame)}
 box.appendChild(cv);box.classList.add('gl');
 asp=5;
 const redo=()=>{paintText();draw()};
 redo();(document.fonts&&document.fonts.ready||Promise.resolve()).then(()=>{redo()});
 new ResizeObserver(redo).observe(box);addEventListener('resize',redo);
 [matchMedia('(prefers-color-scheme:dark)')].forEach(m=>m.addEventListener&&m.addEventListener('change',()=>{draw();wake()}));
 new MutationObserver(()=>{draw();wake()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
 let lx=-1,ly=-1,lt=0;
 const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height]};
 const R=()=>100/Math.max(60,cv.getBoundingClientRect().height);
 const lim=(x,m)=>Math.max(-m,Math.min(m,x));
 cv.addEventListener('pointermove',e=>{const[x,y]=pos(e);if(held){px=x;py=y;tgx=(x-gx)*asp;tgy=y-gy;const L=Math.hypot(tgx,tgy),M=gsig*.8;if(L>M){tgx*=M/L;tgy*=M/L}wake();return}const now=performance.now();if(now-lt<28)return;const dx=(x-lx)*asp,dy=y-ly,sp=lx<0?0:Math.min(1,Math.hypot(dx,dy)/.6);lx=x;ly=y;lt=now;drop(x,y,R(),.1)});
 cv.addEventListener('pointerleave',()=>{lx=-1});
 cv.addEventListener('pointerdown',e=>{const[x,y]=pos(e);const i=bounds.findIndex(b=>x>=b[0]&&x<=b[1]);const lw=i>=0?(bounds[i][1]-bounds[i][0])*asp:.4;held=true;gx=x;gy=y;gsig=Math.max(.2,lw*.62);tgx=tgy=Dx=Dy=Vx=Vy=0;try{cv.setPointerCapture(e.pointerId)}catch(_){}cv.classList.add('held');drop(x,y,R(),.1);wake();e.preventDefault()});
 const release=()=>{if(!held)return;held=false;cv.classList.remove('held');const m=Math.hypot(Dx,Dy);drop(Math.max(0,Math.min(1,gx+Dx/asp)),Math.max(0,Math.min(1,gy+Dy)),.45,Math.min(.4,.1+m*.45));wake()};
 cv.addEventListener('pointerup',release);cv.addEventListener('pointercancel',release);
 new IntersectionObserver(es=>{es.forEach(en=>{const was=vis;vis=en.isIntersecting;if(vis&&!was)wake();if(vis&&!box.dataset.hi){box.dataset.hi='1';setTimeout(()=>drop(.5,.5,.55,.16),350)}})},{threshold:.3}).observe(box);
}
const run=()=>{try{const b=document.querySelector('#foot .fbig');if(b)init(b)}catch(e){console.warn(e)}};
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run();
})();