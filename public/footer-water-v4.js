(()=>{
const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const DROP='precision highp float;uniform sampler2D t;uniform vec2 c;uniform float r,s,a;varying vec2 v;void main(){vec4 i=texture2D(t,v);float d=max(0.,1.-length((c-v)*vec2(a,1.))/r);d=.5-cos(d*3.14159265)*.5;i.r+=d*s;gl_FragColor=i;}';
const STEP='precision highp float;uniform sampler2D t;uniform vec2 d;varying vec2 v;void main(){vec4 i=texture2D(t,v);float m=(texture2D(t,v-vec2(d.x,0.)).r+texture2D(t,v+vec2(d.x,0.)).r+texture2D(t,v-vec2(0.,d.y)).r+texture2D(t,v+vec2(0.,d.y)).r)*.25;i.g+=(m-i.r)*1.;i.g*=.945;i.r+=i.g;vec2 e=smoothstep(vec2(0.),vec2(.04,.2),min(v,1.-v));float ab=mix(.86,1.,e.x*e.y);i.r*=ab;i.g*=ab;gl_FragColor=i;}';
const DRAW='precision highp float;uniform sampler2D w,k;uniform vec2 d;uniform float a,dk,gl,gxp;uniform vec2 kd;uniform vec3 bg,tx,c1,c2;varying vec2 v;float H(vec2 u){vec2 p=u/d-.5,f=fract(p),b=(floor(p)+.5)*d;return mix(mix(texture2D(w,b).r,texture2D(w,b+vec2(d.x,0.)).r,f.x),mix(texture2D(w,b+vec2(0.,d.y)).r,texture2D(w,b+d).r,f.x),f.y);}void main(){vec2 v0=v,vv=v;vec2 g=vec2(H(v+vec2(d.x*1.5,0.))-H(v-vec2(d.x*1.5,0.)),H(v+vec2(0.,d.y*1.5))-H(v-vec2(0.,d.y*1.5)))*.7;vec2 eg=smoothstep(vec2(0.),vec2(.07,.3),min(v,1.-v));g*=eg.x*eg.y;vec3 n=normalize(vec3(-g*30.,1.));vec2 uv=clamp(vv-clamp(g*1.3,-.06,.06)*vec2(2./a,1.),0.,1.);float m=smoothstep(.2,.8,(texture2D(k,uv+kd*vec2(.5,.5)).r+texture2D(k,uv+kd*vec2(-.5,.5)).r+texture2D(k,uv+kd*vec2(.5,-.5)).r+texture2D(k,uv-kd*.5).r)*.25);vec3 base=tx;float act=gl*exp(-pow((v.x-gxp)*a,2.)/4.);vec3 tint=mix(c1,c2,v.x);float wv=clamp(length(g)*22.,0.,1.);float lit=clamp(wv+act,0.,1.);vec3 col=base;float sp=pow(max(dot(n,normalize(vec3(-.4,.6,.7))),0.),40.);float sh=(n.x+n.y)*.5;float sp2=pow(max(dot(n,normalize(vec3(.5,.35,.75))),0.),60.);float sl=smoothstep(.04,.3,length(n.xy));vec2 cell=floor(vec2(v.x*a,v.y)*70.+n.xy*9.);float tw=step(.965,fract(sin(dot(cell,vec2(12.9898,78.233)))*43758.5453));vec2 cp=fract(vec2(v.x*a,v.y)*70.+n.xy*9.)-.5;tw*=smoothstep(.5,.05,length(cp));col*=1.-(1.-dk)*wv*.22;col=mix(col,vec3(1.),clamp((sp*.6+sp2*.7)*sl+tw*wv*1.2,0.,1.));gl_FragColor=vec4(col*m,m);}';

function init(box){
 if(box.querySelector('canvas.water'))return;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const cv=document.createElement('canvas');cv.className='water';cv.setAttribute('aria-hidden','true');
 const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:false});if(!gl)return;
 let T=gl.UNSIGNED_BYTE;const eh=gl.getExtension('OES_texture_half_float'),ef=gl.getExtension('OES_texture_float');gl.getExtension('OES_texture_half_float_linear');gl.getExtension('EXT_color_buffer_half_float');gl.getExtension('WEBGL_color_buffer_float');
 const W=512,H=102;
 const mk=ty=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,ty,null);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,ok:gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE}};
 let A=null,B=null,lin=false;
 for(const ty of [eh&&eh.HALF_FLOAT_OES,ef&&gl.FLOAT]){if(!ty)continue;const a=mk(ty),b=mk(ty);if(a.ok&&b.ok){A=a;B=b;T=ty;lin=!!gl.getExtension(ty===gl.FLOAT?'OES_texture_float_linear':'OES_texture_half_float_linear');break}}
 if(!A)return;
 if(lin)for(const o of [A,B]){gl.bindTexture(gl.TEXTURE_2D,o.t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)}
 const sh=(ty,src)=>{const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);return gl.getShaderParameter(s,gl.COMPILE_STATUS)?s:null};
 const pr=fs=>{const p=gl.createProgram(),a=sh(gl.VERTEX_SHADER,VS),b=sh(gl.FRAGMENT_SHADER,fs);if(!a||!b)return null;gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);return gl.getProgramParameter(p,gl.LINK_STATUS)?p:null};
 const pD=pr(DROP),pS=pr(STEP),pR=pr(DRAW);if(!pD||!pS||!pR)return;
 const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
 const use=p=>{gl.useProgram(p);const l=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0)};
 const U=(p,n)=>gl.getUniformLocation(p,n);
 const kt=gl.createTexture();const tc=document.createElement('canvas');
 let asp=5;
 function paintText(){const dpr=Math.min(Math.max(devicePixelRatio||1,2),4),w=Math.min(4096,Math.max(64,Math.round(box.clientWidth*dpr))),h=Math.max(16,Math.round(w/asp)),ht=h*138/200;const S=Math.max(1,Math.min(2,4096/w));cv.width=w;cv.height=h;tc.width=Math.round(w*S);tc.height=Math.round(h*S);const x=tc.getContext('2d');x.scale(S,S);x.imageSmoothingEnabled=true;x.fillStyle='#000';x.fillRect(0,0,w,h);const word='UNIFICARPDF';x.font='900 100px Inter,"Arial Black",system-ui,sans-serif';const mH=x.measureText('H');const cap=mH.actualBoundingBoxAscent||72;const fs=100*(ht*.96)/cap;x.font='900 '+fs+'px Inter,"Arial Black",system-ui,sans-serif';const tw=x.measureText(word).width;x.save();x.translate(w*.025,h+ht*.04);x.scale(w*.95/tw,1);x.fillStyle='#fff';x.fillText(word,0,0);x.restore();gl.bindTexture(gl.TEXTURE_2D,kt);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tc)}
 const rgb=s=>{const m=(s||'').match(/[\d.]+/g)||[0,0,0];return[m[0]/255,m[1]/255,m[2]/255]};
 function colours(){const f=document.getElementById('foot'),cs=getComputedStyle(f);const bg=rgb(cs.backgroundColor);const chip=cs.getPropertyValue('--y-chip').trim();const tx=chip.startsWith('#')?hex(chip):(chip?rgb(chip):[.95,.95,.95]);const dark=(bg[0]*.3+bg[1]*.59+bg[2]*.11)<.5;return{bg,tx,dark,c1:dark?[.557,.792,.902]:[.353,.663,.812],c2:dark?[.847,.706,.91]:[.741,.518,.816]}}
 function hex(h){h=h.replace('#','');if(h.length==3)h=h.split('').map(c=>c+c).join('');return[parseInt(h.slice(0,2),16)/255,parseInt(h.slice(2,4),16)/255,parseInt(h.slice(4,6),16)/255]}
 function drop(x,y,r,s){gl.bindFramebuffer(gl.FRAMEBUFFER,B.f);gl.viewport(0,0,W,H);use(pD);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,A.t);gl.uniform1i(U(pD,'t'),0);gl.uniform2f(U(pD,'c'),x,y);gl.uniform1f(U(pD,'r'),r);gl.uniform1f(U(pD,'s'),s);gl.uniform1f(U(pD,'a'),W/H*0+asp);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);[A,B]=[B,A];glowE=Math.min(1,glowE+.45);glowX=x;wake()}
 function step(){gl.bindFramebuffer(gl.FRAMEBUFFER,B.f);gl.viewport(0,0,W,H);use(pS);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,A.t);gl.uniform1i(U(pS,'t'),0);gl.uniform2f(U(pS,'d'),1/W,1/H);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);[A,B]=[B,A]}
 function draw(){const c=colours();gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);use(pR);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,A.t);gl.uniform1i(U(pR,'w'),0);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,kt);gl.uniform1i(U(pR,'k'),1);gl.uniform2f(U(pR,'d'),1/W,1/H);gl.uniform1f(U(pR,'a'),asp);gl.uniform1f(U(pR,'dk'),c.dark?1:0);gl.uniform2f(U(pR,'kd'),1/tc.width,1/tc.height);gl.uniform1f(U(pR,'gl'),glowE);gl.uniform1f(U(pR,'gxp'),glowX);gl.uniform3fv(U(pR,'bg'),c.bg);gl.uniform3fv(U(pR,'tx'),c.tx);gl.uniform3fv(U(pR,'c1'),c.c1);gl.uniform3fv(U(pR,'c2'),c.c2);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
 let raf=0,until=0,vis=true,acc=0,glowE=0,glowX=.5;
 function frame(now){raf=0;if(!cv.isConnected)return;
 glowE*=.965;acc+=2.5;while(acc>=1){step();acc-=1}draw();if(vis&&(now<until||glowE>.01))raf=requestAnimationFrame(frame)}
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
 cv.addEventListener('pointermove',e=>{const[x,y]=pos(e);const now=performance.now();if(now-lt<28)return;const dx=(x-lx)*asp,dy=y-ly,sp=lx<0?0:Math.min(1,Math.hypot(dx,dy)/.6);lx=x;ly=y;lt=now;drop(x,y,R()*.8,.09+sp*.09)});
 cv.addEventListener('pointerleave',()=>{lx=-1});
 cv.addEventListener('pointerdown',e=>{const[x,y]=pos(e);drop(x,y,R(),.55);setTimeout(()=>drop(x,y,R()*.8,-.22),110);setTimeout(()=>drop(x,y,R()*.7,.14),230)});
 new IntersectionObserver(es=>{es.forEach(en=>{const was=vis;vis=en.isIntersecting;if(vis&&!was)wake();if(vis&&!box.dataset.hi){box.dataset.hi='1';setTimeout(()=>drop(.5,.5,.55,.16),350)}})},{threshold:.3}).observe(box);
}
const run=()=>{try{const b=document.querySelector('#foot .fbig');if(b)init(b)}catch(e){console.warn(e)}};
new MutationObserver(run).observe(document.body,{childList:true,subtree:true});run();
})();