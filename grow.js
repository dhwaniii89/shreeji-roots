/* Everything grows. One small WebGL engine draws every picture on the site from the ground up:
   plants and trees unfold from their stem, heaps are poured, pots and beds rise, and then the wind moves them. */
window.Grow=(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const MAPS=new Set(['home','soilcut','soilcut0','unit','unit0','growbags','pots','blackgold','vermiwash','cocoblock','tools']),SWAY=new Set(['home','soilcut','growbags']);
const PAL={"blackgold": {"c": ["#ddd5ca", "#928f80", "#453c32", "#35332a", "#261910"], "t": 0.135, "b": 0.874, "x": 0.499}, "castorkhali": {"c": ["#c4baa9", "#a89984", "#8a7860", "#64533c", "#3c2f20"], "t": 0.302, "b": 0.773, "x": 0.499}, "cinder": {"c": ["#693f30", "#5a3528", "#4c2d22", "#3d241c", "#2c1811"], "t": 0.285, "b": 0.798, "x": 0.501}, "cocoblock": {"c": ["#cb9a6b", "#ba814e", "#a26532", "#91531c", "#7b4314"], "t": 0.29, "b": 0.687, "x": 0.452}, "cocopeat": {"c": ["#9f6431", "#8f5625", "#814b1f", "#6f3e18", "#552c0f"], "t": 0.308, "b": 0.756, "x": 0.515}, "gravel": {"c": ["#c2baad", "#b4ab9d", "#aaa193", "#a39a8b", "#8e8475"], "t": 0.287, "b": 0.813, "x": 0.502}, "growbags": {"c": ["#d7cab5", "#686c4e", "#313b22", "#2b351c", "#252613"], "t": 0.16, "b": 0.74, "x": 0.352}, "leca": {"c": ["#d08b62", "#c4784d", "#be6b3e", "#b4683c", "#a25529"], "t": 0.292, "b": 0.798, "x": 0.51}, "neemcompost": {"c": ["#6f602e", "#554521", "#47351b", "#382615", "#24170d"], "t": 0.318, "b": 0.769, "x": 0.516}, "neemkhali": {"c": ["#b19354", "#a28343", "#937434", "#7f6125", "#594113"], "t": 0.252, "b": 0.781, "x": 0.5}, "orgomix": {"c": ["#85653a", "#785a32", "#6c502c", "#5d4424", "#432f18"], "t": 0.318, "b": 0.774, "x": 0.513}, "perlite": {"c": ["#e5e3df", "#e1dfdb", "#dfddd8", "#dbd9d4", "#d0cdc7"], "t": 0.316, "b": 0.79, "x": 0.51}, "pots": {"c": ["#da946e", "#ce7f53", "#c26b39", "#b3551a", "#613215"], "t": 0.313, "b": 0.763, "x": 0.346}, "pottingmix": {"c": ["#cfcac2", "#81756b", "#4f3b2e", "#3c2719", "#25160d"], "t": 0.306, "b": 0.768, "x": 0.517}, "pottingsoil": {"c": ["#724923", "#603c1d", "#523319", "#442a14", "#311c0d"], "t": 0.308, "b": 0.766, "x": 0.518}, "ricehusk": {"c": ["#d9bb92", "#ceab7a", "#c39b65", "#b0864b", "#8f6428"], "t": 0.31, "b": 0.768, "x": 0.512}, "sand": {"c": ["#d7be9f", "#d5bb9c", "#d2b898", "#cdb391", "#c7ac88"], "t": 0.361, "b": 0.731, "x": 0.513}, "sarsokhali": {"c": ["#c4984a", "#b68832", "#a67920", "#916510", "#674306"], "t": 0.253, "b": 0.779, "x": 0.501}, "soilcut": {"c": ["#aa9c77", "#6d6936", "#544d1e", "#412913", "#1d190a"], "t": 0.073, "b": 0.908, "x": 0.346}, "tools": {"c": ["#8b6b51", "#412819", "#362014", "#2c1d14", "#22150d"], "t": 0.182, "b": 0.871, "x": 0.483}, "unit": {"c": ["#7b622f", "#433315", "#2e1c11", "#21150d", "#120b06"], "t": 0.095, "b": 0.82, "x": 0.5}, "vermicompost": {"c": ["#54341e", "#432919", "#372216", "#2b1b11", "#1e120b"], "t": 0.289, "b": 0.768, "x": 0.518}, "vermiculite": {"c": ["#d3b48c", "#caa87c", "#c09c6d", "#b18b59", "#8b6635"], "t": 0.319, "b": 0.781, "x": 0.51}, "vermiwash": {"c": ["#dad8cc", "#d7d4c9", "#c1b09e", "#955d32", "#3b2311"], "t": 0.135, "b": 0.874, "x": 0.499}, "woodash": {"c": ["#c6c2ba", "#c0bcb3", "#b9b4ac", "#ada9a0", "#716c64"], "t": 0.353, "b": 0.75, "x": 0.511}, "worms": {"c": ["#965d4c", "#472b1a", "#3b2215", "#301e13", "#23160e"], "t": 0.392, "b": 0.794, "x": 0.502}},of=n=>PAL[n]||PAL.vermicompost;
const FILE=location.protocol==='file:';let packed=null;
const pack=()=>packed??=new Promise((y,n)=>{const s=document.createElement('script');s.src='pics.js';s.onload=()=>y(window.PICS);s.onerror=n;document.head.append(s)});
const pic=async p=>{const src=FILE&&window.GL_OK!==false?(await pack().catch(()=>({})))[p]||p:p;return new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=src})};
const imgs={},get=p=>imgs[p]??=pic(p);

/* ---- engine ---- */
const cv=document.createElement('canvas');cv.width=cv.height=16;let gl=calm?null:cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:false}),U={},ok=false;window.GL_OK=!!gl;
const VS='attribute vec2 a;varying vec2 v;uniform vec4 Q;void main(){v=a;vec2 p=Q.xy+a*Q.zw;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0,1);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D I,M;uniform float P,T,mode,amp,m,asp;uniform vec2 base;uniform vec3 sun;uniform vec4 gust;
vec4 tx(vec2 u){if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return vec4(0.);return texture2D(I,u);}
float tm(vec2 u){u=clamp(u,0.,1.);return texture2D(M,vec2(u.x,clamp(u.y*.5,.002,.496))).r;}
float fx(vec2 u){u=clamp(u,0.,1.);return texture2D(M,vec2(u.x,clamp(.5+u.y*.5,.504,.998))).r;}
void main(){vec2 u=(v-.5)*(1.+2.*m)+.5;vec4 c;
 if(mode<.5){ // a heap: the same slope at every size, always the real grains
  float s=max(P,.03);vec2 q=base+(u-base)/s;vec4 a=tx(q),b=tx(u);c=mix(a,vec4(b.rgb/max(b.a,.01)*a.a,a.a),smoothstep(.6,.95,b.a));
 }else{
  float f=fx(u)*amp;vec2 d=vec2(sin(T*1.25+u.x*5.+u.y*3.)+.45*sin(T*2.9+u.x*23.+u.y*17.),.28*sin(T*2.1+u.x*19.))*.010*f;
  vec2 gd=(u-gust.xy)*vec2(1.,1./asp);float g=exp(-dot(gd,gd)*14.);d+=gust.zw*g*f;
  vec2 q=u-d;float t=tm(q),e=.013;vec2 G=vec2(tm(q+vec2(e,0.))-tm(q-vec2(e,0.)),tm(q+vec2(0.,e*asp))-tm(q-vec2(0.,e*asp)));float L=length(G);G=L>.002?G/L:vec2(0.,-1.);
  float w=.15,a=clamp((P*(1.+w)-t)/w,0.,1.),k=1.-(1.-a)*(1.-a)*(1.-a);
  vec2 ce=floor(q*vec2(230.,230./asp));float h=fract(sin(dot(ce,vec2(12.99,78.23)))*43758.5);c=tx(q+G*(1.-k)*.05)*smoothstep(.0,.10,a-h*.42*(1.-a));
  float gr=clamp((c.g-max(c.r,c.b))*7.,0.,1.);c.rgb=mix(c.rgb,c.a*min(vec3(.62,.74,.34)*(.30+1.25*c.g/max(c.a,.01)),vec3(.66,.80,.40)),gr*(1.-k)*.75); // new leaves open light, then deepen
 }
 vec2 l=(u-sun.xy)*vec2(1.,1./asp);c.rgb*=1.+sun.z*(.30*exp(-dot(l,l)*9.)-.05);c.rgb=min(c.rgb,vec3(c.a));gl_FragColor=c;}`;
if(gl)try{const S=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},p=gl.createProgram();gl.attachShader(p,S(gl.VERTEX_SHADER,VS));gl.attachShader(p,S(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('link');gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 for(const k of['Q','I','M','P','T','mode','amp','m','asp','base','sun','gust'])U[k]=gl.getUniformLocation(p,k);gl.uniform1i(U.I,0);gl.uniform1i(U.M,1);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);ok=true}catch(e){console.error(e);gl=null}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;API.ok=false;document.documentElement.classList.add('nogrow');live.forEach(f=>f())});const live=new Set();
if(!ok)document.documentElement.classList.add('nogrow');
const texOf=async(p,pre)=>{const go=i=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pre);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);return{t,i}};
 const i=await get(p);try{return go(i)}catch(e){const d=(await pack())[p];const j=await new Promise((y,n)=>{const x=new Image();x.onload=()=>y(x);x.onerror=n;x.src=d});return go(j)}};
const sets={},tex=n=>sets[n]??=Promise.all([texOf(`img/${n}.webp`,true),MAPS.has(n)?texOf(`map/${n}.webp`,false):0]).then(([a,b])=>({n,a:a.t,b:b&&b.t,i:a.i,w:a.i.width,h:a.i.height,map:!!b}));
/* draw one picture into a 2D context at x,y,w,h (CSS px, context already scaled by dpr) */
const M=.07;
const put=(c,s,x,y,w,h,o,d)=>{const X=w*(1+2*M),Y=h*(1+2*M),pw=Math.max(2,Math.round(X*d)),ph=Math.max(2,Math.round(Y*d));if(cv.width<pw||cv.height<ph){cv.width=Math.max(cv.width,pw);cv.height=Math.max(cv.height,ph)}
 gl.viewport(0,cv.height-ph,pw,ph);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,cv.height-ph,pw,ph);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,s.a);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,s.b||s.a);
 const p=of(s.n);gl.uniform4f(U.Q,0,0,1,1);gl.uniform1f(U.P,o.p);gl.uniform1f(U.T,o.t||0);gl.uniform1f(U.mode,s.map?1:0);gl.uniform1f(U.amp,o.amp??1);gl.uniform1f(U.m,M);gl.uniform1f(U.asp,w/h);gl.uniform2f(U.base,p.x,p.b-.12);gl.uniform3f(U.sun,...(o.sun||[0,0,0]));gl.uniform4f(U.gust,...(o.gust||[0,0,0,0]));
 gl.drawArrays(gl.TRIANGLE_STRIP,0,4);c.drawImage(cv,0,0,pw,ph,x-w*M,y-h*M,X,Y)};

/* ---- falling grains for anything that is poured ---- */
class Pour{constructor(n){this.p=of(n);this.a=[];this.e=0}
 step(c,dt,x,y,w,h,pr,on){const P=this.p,cx=x+w*P.x,by=y+h*(P.b-.12),top=by-(by-(y+h*P.t))*pr,u=w/400;
  if(on){this.e+=dt*130;while(this.e>1){this.e--;this.a.push({x:cx+(Math.random()-.5)*w*.07,y:y+h*(.02-.16*Math.random()),v:h*(.5+.4*Math.random()),s:(1.6+Math.random()*3)*u,r:Math.random()*6,k:P.c[Math.random()*5|0],hit:0,l:1})}}
  this.a=this.a.filter(g=>{if(!g.hit){g.v+=h*3.4*dt;g.y+=g.v*dt;g.r+=dt*7;if(g.y>top+h*.02){g.hit=1;g.vx=(Math.random()-.5)*w*.9*(.3+pr);g.v=h*.12}}else{g.x+=g.vx*dt;g.y+=Math.abs(g.vx)*.52*dt+g.v*dt*.2;g.r+=g.vx*dt*.1;g.l-=dt*2.6}if(g.l<=0)return false;c.globalAlpha=Math.min(1,g.l*2);c.fillStyle=g.k;c.beginPath();for(let i=0;i<5;i++){const t=g.r+i*1.257,q=g.s*(1+.3*Math.sin(i*2.4));c[i?'lineTo':'moveTo'](g.x+Math.cos(t)*q,g.y+Math.sin(t)*q)}c.fill();return true});c.globalAlpha=1;return this.a.length}}

/* ---- a picture in the page (cards, panels, carousel) ---- */
const cards=new WeakMap();
const card=(el,from=0)=>{if(!ok){el.classList.add('done');return}const n=el.dataset.g;let k=cards.get(el);if(k?.run&&from>0)return;if(!k){k={};cards.set(el,k)}const id=k.id=(k.id||0)+1;
 tex(n).then(s=>{if(k.id!==id||!el.isConnected)return;let c=el.querySelector('canvas');if(!c){c=document.createElement('canvas');el.append(c)}const x=c.getContext('2d'),pour=s.map?null:new Pour(n);let t=0,last=performance.now();const dur=s.map?(n==='unit'?2.6:1.9):1.5;k.run=true;
  const under=n==='unit'?'unit0':n==='soilcut'?'soilcut0':0;let us=null;if(under)tex(under).then(q=>us=q);
  const f=now=>{if(k.id!==id)return;if(!el.isConnected||!ok){k.run=false;el.classList.add('done');return}const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;const W=el.clientWidth,H=el.clientHeight;if(!W){k.run=false;el.classList.add('done');return}
   const d=Math.min(devicePixelRatio||1,2),pad=.16*H;if(c.width!==Math.round(W*d)||c.height!==Math.round((H+pad)*d)){c.width=Math.round(W*d);c.height=Math.round((H+pad)*d);c.style.height=H+pad+'px';c.style.top=-pad+'px'}
   x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H+pad);const r=Math.min(W/s.w,H/s.h),w=s.w*r,h=s.h*r,X=(W-w)/2,Y=H-h+pad,p=cl(t/dur),e=from+(1-from)*(s.map?mix(p,1-(1-p)**2,.6):1-(1-p)**2.2);
   if(us&&e<1)put(x,us,X,Y,w,h,{p:cl(e*2.2),t:0,amp:0},d);put(x,s,X,Y,w,h,{p:e,t:t,amp:SWAY.has(n)?1.4*Math.max(0,1-t/(dur+1)):0},d);
   const n2=pour?pour.step(x,dt,X,Y,w,h,Math.max(e,.05),p<.8):0;
   el.classList.add('live');if(p<1||n2||SWAY.has(n)&&t<dur+1)requestAnimationFrame(f);else{k.run=false;el.classList.remove('live');el.classList.add('done')}};
  el.classList.remove('done');requestAnimationFrame(f)}).catch(e=>{console.error(e);el.classList.add('done')})};

/* ---- roots: grown once from a seed, then drawn as far as you have scrolled ---- */
const rootsOf=(W,V)=>{let s=11;const R=()=>(s=s*16807%2147483647)/2147483647,g=()=>(R()+R()+R()-1.5)*1.1,out=[],st=Math.max(9,Math.min(W,V)*.016),far=Math.hypot(W*.62,V*.5)*1.02,deepest=V*(W<600?.25:V<520?.18:.30);
 const go=(x,y,a,len,r,t0,dep)=>{const n=Math.ceil(len/st);let h=a;for(let i=0;i<n;i++){h+=g()*.20;h+=(Math.PI/2-h)*(dep?.018:.022);
   if(y>deepest*.7)h+=(Math.PI/2-h)*-.06*(y/deepest);
   const nx=x+Math.cos(h)*st,ny=y+Math.sin(h)*st,t=t0+(i*st)/far,k=1-i/n;out.push([x,y,nx,ny,r*(.25+.75*k),t,dep]);x=nx;y=ny;if(y>deepest||Math.abs(x)>W*.62)return;
   if(dep<3&&i>1&&R()<(dep===0?.20:.11))go(x,y,h+(R()<.5?-1:1)*(.45+.55*R()),len*(.22+.30*R())*(1-i/n*.4),r*(.5+.12*R())*k+.35,t+st/far,dep+1)}};
 const L=[-.05,.16,.34,.62,.9,1.1,1.32,-0.2];const A=[.10,.30,.62,1.0,1.42,1.75,2.15,2.52,2.84,3.04],br=Math.max(3.2,Math.min(W,V)*.0088);A.forEach((a,i)=>go(0,0,a+g()*.05,far*(.72+.3*R()),br*(i===4||i===5?1.25:.72+.4*R()),0,0));return out.sort((a,b)=>a[5]-b[5])};

/* ---- the opening of every page ---- */
class Scene{
 constructor(root,o){Object.assign(this,{o,t:0,dead:false,sun:0,ptr:{x:0,y:0,vx:0,vy:0,on:0,g:0,lx:null},px:0,py:0,fly:[],e:0,sc:0,soft:1,slow:0});this.track=root.querySelector('.track');this.box=root.querySelector('.hold,.hero');this.art=root.querySelector('.art');this.cv=this.box.querySelector('canvas');this.c=this.cv.getContext('2d');this.hint=root.querySelector('.hint');this.off=new AbortController();const s={signal:this.off.signal};
  this.track.addEventListener('pointermove',e=>this.move(e),s);this.track.addEventListener('pointerleave',()=>{this.ptr.on=0;this.ptr.lx=null},s);this.box.addEventListener('pointerdown',e=>{if(e.target.closest('a,button,input,label'))return;this.move(e);const p=this.ptr;p.vx+=(Math.random()<.5?-1:1)*900;p.g=1;this.burst(7)},s);
  const load=ok?Promise.all(o.items.map(i=>tex(i[0]))):Promise.all(o.items.map(i=>get(`img/${i[0]}.webp`).then(i=>({i,w:i.width,h:i.height,map:true}))));
  Promise.all([load,o.home?Promise.all([get('img/foliage.webp'),get('img/leaf.webp')]):get('img/leaf.webp').then(l=>[0,l]),o.deep&&!calm?get('img/soil.webp'):0]).then(([L,x,soil])=>{if(this.dead)return;this.L=L.map((s,i)=>({s,i:o.items[i],pour:s.map||!ok?null:new Pour(s.n)}));[this.foliage,this.leaf]=x;this.soil=soil;this.ready=true;addEventListener('scroll',()=>this.wake(),{passive:true,signal:this.off.signal});this.ro=new ResizeObserver(()=>{this.size();this.draw(0)});this.ro.observe(this.box);this.io=new IntersectionObserver(e=>{this.vis=e.at(-1).isIntersecting;this.wake()});this.io.observe(this.box)}).catch(e=>{console.error(e);this.track.classList.add('plain')})}
 kill(){this.dead=true;cancelAnimationFrame(this.raf);this.ro?.disconnect();this.io?.disconnect();this.off.abort()}
 burst(n){if(calm||!this.U)return;const p=this.ptr;for(let i=0;i<n;i++)this.leafAt(p.x+(Math.random()-.5)*this.U*.12,p.y+(Math.random()-.5)*this.U*.12,p.vx*.25,-60)}
 leafAt(x,y,vx=0,vy=0){if(this.fly.length<26)this.fly.push({x,y,vx,vy,r:Math.random()*6,s:.6+Math.random()*.8,p:Math.random()*6,l:0,m:4+Math.random()*3})}
 move(e){this.lastMove=performance.now();this.wake();const g=this.box.getBoundingClientRect(),p=this.ptr,x=e.clientX-g.left,y=e.clientY-g.top,n=performance.now();if(p.lx!=null&&n>p.n){const dt=Math.max(8,n-p.n)/1000;p.vx=mix(p.vx,cl((x-p.lx)/dt,-2600,2600),.35);p.vy=mix(p.vy,cl((y-p.ly)/dt,-2600,2600),.35);this.e+=Math.hypot(x-p.lx,y-p.ly);const R=this.hit(x,y);if(this.o.leaves&&R&&this.e>150){this.e=0;this.leafAt(x,y,p.vx*.16,p.vy*.06-20)}}p.lx=p.x=x;p.ly=p.y=y;p.n=n;p.on=1}
 hit(x,y){const[a,b,c,d]=this.R||[0,0,0,0];return x>a+c*.08&&x<a+c*.92&&y>b&&y<b+d*.62}
 size(){const W=this.W=this.box.clientWidth,H=this.H=this.box.clientHeight,o=this.o;if(!W||!H)return;const V=this.V=innerHeight;this.d=Math.min(devicePixelRatio||1,W<820?1.3:1.5)*this.soft;this.cv.width=Math.round(W*this.d);this.cv.height=Math.round(H*this.d);
  if(o.home){const tall=W/H<1.05,r=1195/1670;let w,x,y;if(tall){w=Math.min(W*1.42,H*.56/r);x=(W-w)*.62;y=H*.95-w*r}else{w=Math.min(W*.635,H*.87/r);x=W*.988-w;y=H*.955-w*r}this.R=[x,y,w,w*r];this.D=[x+w*.492,y+w*r*.567,w*.28];const f=tall?W*.5:W*.225;this.F=[W*(tall?.56:.772),H-f*200/640*.97,f,f*200/640]}
  else{const g=this.box.getBoundingClientRect(),a=this.art.getBoundingClientRect(),aw=a.width,ah=a.height,ax=a.left-g.left,ay=a.top-g.top,[fw,fh]=o.frame||[this.L[0].s.w,this.L[0].s.h],r=fw/fh,w=Math.min(aw*(o.fit||.94),ah*(o.tall||.80)*r),h=w/r,x=ax+(aw-w)/2+w*(o.sx||0),y=ay+ah*(o.y||.53)-h/2;this.R=[x,y,w,h];this.D=[x+w*(o.cx||.53),y+h*.5,h*.43]}
  this.U=Math.min(this.R[2],this.R[3]*1.35);if(this.soil)this.ground()}
 /* the ground below the page: a strip of soil with a grassy, uneven top */
 ground(){const W=this.W,V=this.V,d=Math.min(this.d,1.25),top=this.gt=Math.round(Math.min(150,V*.17)),c=this.G=document.createElement('canvas');c.width=W*d;c.height=(V*1.28+top)*d;const x=c.getContext('2d');x.scale(d,d);let s=5;const R=()=>(s=s*16807%2147483647)/2147483647,yat=q=>top*.62+Math.sin(q/W*5+1)*top*.13+Math.sin(q/W*13)*top*.05+Math.sin(q*.09)*2+Math.sin(q*.031)*4;this.yat=yat;
  x.beginPath();x.moveTo(0,V*2);for(let q=0;q<=W+6;q+=6)x.lineTo(q,yat(q)+(R()-.5)*5);x.lineTo(W+6,V*2);x.closePath();x.save();x.clip();const q=Math.max(W/this.soil.width,V*1.28/this.soil.height)*.82,sw=this.soil.width*q,sh=this.soil.height*q;for(let yy=0;yy<V*1.28+top;yy+=sh)for(let xx=0,f=0;xx<W;xx+=sw,f++){x.save();x.translate(f%2?xx+sw:xx,yy);x.scale(f%2?-1:1,1);x.drawImage(this.soil,0,0,sw,sh);x.restore()}
  const g=x.createLinearGradient(0,0,0,V*1.28+top);g.addColorStop(0,'rgba(70,40,18,.10)');g.addColorStop(.16,'rgba(28,16,8,.42)');g.addColorStop(.45,'rgba(20,11,5,.70)');g.addColorStop(1,'rgba(23,14,8,.94)');x.fillStyle=g;x.fillRect(0,0,W,V*1.28+top);x.restore();
  const n=W*1.5;x.lineCap='round';for(let i=0;i<n;i++){const a=R()*W,h=(7+R()*R()*30)*Math.min(1.25,.62+W/2600),b=yat(a)+4+R()*5,l=(R()-.5)*h*.8,z=i/n;x.strokeStyle=['#22380f','#2f4a17','#3f6120','#54782c','#6e9440'][Math.min(4,z*3.2+R()*2|0)];x.lineWidth=1.1+R()*1.5;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+l*.2,b-h*.6,a+l,b-h);x.stroke()}
  this.roots=rootsOf(W,V)}
 draw(dt){const{c,W,H,o,V}=this;if(!W||!this.R||!this.cv.width)return;this.t+=dt;const t=this.t,p=this.ptr,[x,y,w,h]=this.R,k=1-Math.exp(-dt*4);
  const box=this.track.getBoundingClientRect(),over=Math.max(0,H-V),gone=-box.top-(o.deep?over:0);this.tgt=calm?0:gone/V;this.end??=.35+Math.max(...this.L.map(l=>(l.i[4]||0)+(l.i[5]||o.dur||2)))+1.5;this.live=this.t<this.end||performance.now()-(this.lastMove||0)<1500;this.sc+=(this.tgt-this.sc)*(dt?1-Math.exp(-dt*11):1);const sc=this.sc;
  // wind follows the hand and dies down by itself
  p.vx*=Math.exp(-dt*2.6);p.vy*=Math.exp(-dt*2.6);p.g+=((p.on?1:0)-p.g)*k;const par=calm||!p.on?[0,0]:[p.x/W-.5,p.y/H-.5];this.px+=(par[0]-this.px)*k;this.py+=(par[1]-this.py)*k;
  if(this.hint)this.hint.style.visibility=sc>.08?'hidden':'';
  const camE=o.deep&&!calm?sm(.06,1.12,sc):0,cam=camE*V*1.14;
  c.setTransform(this.d,0,0,this.d,0,0);c.clearRect(0,0,W,H);c.save();if(cam)c.translate(0,-cam*.96);
  const bob=calm||!o.float?0:Math.sin(t*.8)*V*.008;
  if(camE<.86||!o.deep){
   // the sun comes up behind, and follows the page
   const[sx,sy,sr]=this.D,s=calm?1:1-(1-cl((t-.05)/1.7))**3,set=o.deep?0:cl(sc*1.2)*.5,lx=sx-this.px*W*.016,ly=sy+(1-s)*h*.62+set*h*.35-this.py*H*.012;c.globalAlpha=cl(s*1.5);c.fillStyle=o.disc;c.beginPath();c.arc(lx,ly,sr*(.86+.14*s),0,7);c.fill();c.globalAlpha=1;
   if(o.home){c.fillStyle='rgba(231,222,201,.8)';c.globalAlpha=cl(t-.2)*.8;c.globalCompositeOperation='destination-over';c.beginPath();c.arc(W*.44,H*1.06,this.U*.42*(calm?1:sm(0,1.6,t)),0,7);c.fill();c.globalCompositeOperation='source-over';c.globalAlpha=1}
   const n=this.L.length;this.L.forEach((l,i)=>{const[nm,cx,by,iw,dl=0,du]=l.i,q=o.frame?w/o.frame[0]:0,lw=o.frame?iw*q:w,lh=lw*l.s.h/l.s.w,X=(o.frame?x+cx*q-lw/2:x)-this.px*W*(.004+.010*i/n),Y=(o.frame?y+by*q-lh:y)+bob-this.py*H*(.003+.008*i/n),pr=calm||!ok?1:cl((t-.35-dl)/(du||o.dur||2)),e=l.s.map?pr:1-(1-pr)**2.1;
     if(pr<=0)return;if(nm.endsWith('0')&&this.t>.35+(o.dur||2)+.6)return;
     const sway=SWAY.has(nm)&&this.live;if(!ok||!sway&&pr>=1&&p.g<.02&&!l.pour?.a.length){c.drawImage(l.s.i,X,Y,lw,lh);return}
     const sun=[(p.x-X)/lw,(p.y+cam*.96-Y)/lh,p.g*1.1];put(c,l.s,X,Y,lw,lh,{p:e,t,amp:sway?1:0,sun,gust:[sun[0],sun[1],cl(p.vx/2600,-1,1)*.055,cl(p.vy/2600,-1,1)*.025]},this.d);
     if(l.pour)l.pour.step(c,dt,X,Y,lw,lh,Math.max(e,.05),pr>0&&pr<.82)});
   if(o.home){const[a,b,f,g]=this.F,s=calm?1:1-(1-cl((t-.9)/1.8))**3;c.save();c.translate(a+f*.5,b+g);c.rotate(calm?0:Math.sin(t*.9)*.006+cl(p.vx/2600,-1,1)*.02);c.scale(.8+.2*s,s);c.drawImage(this.foliage,-f*.5-this.px*W*.02,-g,f,g);c.restore()}}
  c.restore();
  // leaves the wind has taken
  if(!calm&&this.leaf){if(0)this.leafAt(x+w*(.45+.4*Math.random()),y+h*(.12+.3*Math.random()),(Math.random()-.3)*40,0);const z=this.U*.052;this.fly=this.fly.filter(f=>{f.l+=dt;f.vx+=(Math.sin(f.l*2.2+f.p)*38-f.vx*.7)*dt;f.vy+=(52-f.vy*.9)*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.r+=(f.vx*.012+.5)*dt;if(f.l>f.m)return false;c.save();c.translate(f.x,f.y-cam*.9);c.rotate(f.r);c.scale(f.s,f.s*(.35+.65*Math.abs(Math.cos(f.l*2+f.p))));c.globalAlpha=cl(f.l*4)*cl((f.m-f.l)*1.2);c.drawImage(this.leaf,-z/2,-z*.4,z,z*.8);c.restore();return true})}
  if(o.deep&&!calm&&sc>.02&&this.G)this.below(sc,camE,cam,dt)}
 /* the journey down: a seed falls, the ground comes up, and roots spread as you scroll */
 below(sc,e,cam,dt){const{c,W,H,V,gt,t}=this,off=H-V,gy=off+V*1.03-cam*1.0+(1-e)*0,top=gy-gt*.62;c.drawImage(this.G,0,top,W,V*1.28+gt);
  const sx=W*(W<820?.5:.5),rest=gy+V*.245,q=cl((sc-.10)/.62),land=this.yat(sx)-gt*.62+gy,fy=q<1?mix(off-V*.06,Math.max(land,0),q*q):0,inn=sm(.70,.86,sc),yy=q<1?fy:mix(land,rest,inn);
  // roots
  const g=cl((sc-.80)/1.15),ease=g*1.12;if(g>0){c.save();c.translate(sx,rest);c.lineCap='round';c.lineJoin='round';const B={};for(const r of this.roots){if(r[5]>ease)break;const a=cl((ease-r[5])*7),wd=r[4]*(.35+.65*a);const k=Math.max(1,Math.round(wd*2))+(r[6]>1?100:0);(B[k]??=[]).push(a<.14?[r[0],r[1],mix(r[0],r[2],a/.14),mix(r[1],r[3],a/.14)]:r)}
   for(const pass of[0,1,2])for(const k in B){const n=+k,f=n>100,wd=(f?n-100:n)/2;if(pass===2&&wd<2.2)continue;c.strokeStyle=pass===0?'rgba(10,5,2,.55)':pass===1?(f?'#8d734e':'#bfa274'):'rgba(240,222,184,.55)';c.lineWidth=pass===0?wd+2.4:pass===1?wd:wd*.32;const s=pass===0?1.6:pass===2?-wd*.18:0;c.beginPath();for(const r of B[k]){c.moveTo(r[0]+s,r[1]+s);c.lineTo(r[2]+s,r[3]+s)}c.stroke()}c.restore()}
  // seed, then its shoot
  if(q>0){c.save();c.translate(sx+(q<1?Math.sin(q*9)*10*(1-q):0),yy);c.rotate(q<1?q*9:0.4);const z=Math.max(9,Math.min(W,V)*.016)*(1-.0*g);c.fillStyle='#3a2413';c.beginPath();c.ellipse(0,0,z*.72,z,0,0,7);c.fill();c.fillStyle='#a9764a';c.beginPath();c.ellipse(-z*.12,-z*.12,z*.54,z*.82,0,0,7);c.fill();c.fillStyle='rgba(255,236,205,.55)';c.beginPath();c.ellipse(-z*.26,-z*.36,z*.14,z*.30,.3,0,7);c.fill();c.restore();
   const sp=cl((sc-.92)/.5);if(sp>0){const hh=(rest-land+V*.075)*(1-(1-sp)**2);c.strokeStyle='#8fae58';c.lineWidth=Math.max(2.6,V*.0052);c.lineCap='round';c.beginPath();c.moveTo(sx,rest-6);c.quadraticCurveTo(sx+6*Math.sin(t),rest-hh*.5,sx,rest-hh);c.stroke();const lf=cl((sp-.55)/.45)*V*.045;for(const s of[-1,1]){c.save();c.translate(sx,rest-hh);c.rotate(s*(.5+.05*Math.sin(t*1.3)));c.fillStyle=s<0?'#7fa64a':'#9cc062';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(s*lf*.9,-lf*.9,s*lf*1.2,-lf*.1);c.quadraticCurveTo(s*lf*.6,lf*.35,0,0);c.fill();c.restore()}}}
  // a lantern under the hand, and a quiet middle for the words
  const p=this.ptr,a=sm(.75,1.2,sc);if(a>0){const G=c.createRadialGradient(W/2,off+V*.5,0,W/2,off+V*.5,Math.min(W*.62,V*.9));G.addColorStop(0,`rgba(18,10,5,${.62*a})`);G.addColorStop(.55,`rgba(18,10,5,${.42*a})`);G.addColorStop(1,'rgba(18,10,5,0)');c.fillStyle=G;c.fillRect(0,off+V*.12,W,V);
   if(p.g>.02){const L=c.createRadialGradient(p.x,p.y,0,p.x,p.y,V*.42);L.addColorStop(0,`rgba(255,206,140,${.17*a*p.g})`);L.addColorStop(1,'rgba(255,206,140,0)');c.globalCompositeOperation='lighter';c.fillStyle=L;c.fillRect(0,off,W,V);c.globalCompositeOperation='source-over'}
   const z=sm(1.25,1.9,sc),D=c.createLinearGradient(0,off+V*.72,0,off+V);D.addColorStop(0,'rgba(23,14,8,0)');D.addColorStop(1,`rgba(23,14,8,${z})`);c.fillStyle=D;c.fillRect(0,off+V*.72,W,V*.28+1)}}
 wake(){if(calm||this.raf||!this.vis||this.dead||!this.ready)return;this.idle=0;let last=performance.now();const f=n=>{this.raf=0;if(this.dead)return;const raw=(n-last)/1000;this.draw(Math.min(.05,raw));last=n;if(this.t>1){this.slow=raw>.027?this.slow+1:Math.max(0,this.slow-.5);if(this.slow>14&&this.soft>.5){this.soft*=.8;this.slow=0;this.size()}}const busy=this.live||this.fly.length||Math.abs((this.tgt||0)-this.sc)>.0006||this.L.some(l=>l.pour?.a.length);this.idle=busy?0:(this.idle||0)+1;if(this.vis&&!document.hidden&&this.idle<12)this.raf=requestAnimationFrame(f)};this.raf=requestAnimationFrame(f)}
}
const API={ok,calm,card,Scene};return API;
})();
