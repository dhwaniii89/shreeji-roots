{
const $=i=>document.getElementById(i),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const esc=t=>String(t).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';');
const P=PRODUCTS,by=i=>P.find(p=>p.id===i),cat=i=>CATS.find(c=>c.id===i),catOf=p=>cat(p.cat),of=c=>P.filter(p=>p.cat===c);
const MANY=document.documentElement.dataset.build==='files'; // separate .html files, or one hosted page with a link per page
const url=r=>MANY?(r==='home'?'index.html':r.startsWith('product-')?'product.html?item='+r.slice(8):r+'.html'):'#'+r;
const wa=t=>`https://wa.me/${COUNTRY}${PHONE}?text=`+encodeURIComponent(t);
const BASE=(()=>{let b=window.SITE_URL||'';if(!b)try{const u=new URL(location.href);if(/^https?:$/.test(u.protocol)&&!/claude/.test(u.hostname))b=u.origin+u.pathname.replace(/[^/]*$/,'')}catch(e){}return b&&!b.endsWith('/')?b+'/':b})();
/* the photo and page of a product, as links WhatsApp shows in the chat */
const refs=p=>BASE?`\n\nProduct photo: ${BASE}img/share/${p.id}.jpg\nProduct page: ${BASE}${MANY?'product.html?item='+p.id:'#product-'+p.id}`:'';
const ask=(p,s)=>wa(p.soon?`Hello Shreeji Roots, I’m interested in ${p.name}. Please let me know when it will be available.`+refs(p):`Hello Shreeji Roots, I’m interested in ${p.name}${s?` (${s})`:''}. Please share the price, available quantity / pack sizes and delivery details.`+refs(p));
const WA=document.querySelector('svg.wa').outerHTML,SOON='<span class="soon">Coming Soon</span>',OUT='<span class="go-r" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M8.500 7H17v8.500"/></svg></span>';
const bloom=(i,alt='',cls='')=>`<span class="bloom ${cls}" data-g="${i}"><img class="real" src="img/${i}.webp" alt="${alt}" loading="lazy"></span>`;
const btn=(p,cls='',s)=>`<a class="cta ${cls}" data-p="${p.id}" href="${esc(ask(p,s))}" target="_blank" rel="noopener" aria-label="Enquire about ${esc(p.name)} on WhatsApp">${WA}${p.soon?'Ask when it’s in':'Enquire'}</a>`;
const sub=p=>p.kind||catOf(p).name;

/* ---------- header ---------- */
const bar=$('bar'),menu=$('menu'),panel=$('panel');
const shut=v=>{panel.toggleAttribute('data-shut',v);menu.setAttribute('aria-expanded',!v)};
menu.onclick=()=>shut(menu.getAttribute('aria-expanded')==='true');
addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hasAttribute('data-shut')){shut(true);menu.focus()}});
addEventListener('pointerdown',e=>{if(!panel.contains(e.target)&&!menu.contains(e.target))shut(true)});
const subs=CATS.map(c=>`<a class="sub-a" href="${url(c.slug)}">${esc(c.name)}</a>`).join('');
$('dropc').innerHTML=`<a href="${url('products')}">All products</a>`+subs.replace(/class="sub-a" /g,'');
panel.querySelector('[data-r=products]').insertAdjacentHTML('afterend',subs);
$('fcat').insertAdjacentHTML('beforeend',`<a href="${url('products')}">All products</a>`+subs.replace(/class="sub-a" /g,''));

/* ---------- the growing scene at the top of every page (see grow.js) ---------- */
const live={sk:null};document.addEventListener('visibilitychange',()=>live.sk?.wake());
const openScene=(root,o)=>{live.sk=new Grow.Scene(root,{disc:'rgba(206,188,150,.75)',...o})};
/* [picture, centre x, ground y, width, starts after, takes] on a 1500 x 940 table, back to front */
const SETS={products:[['growbags',1090,645,715,0,2.3],['pots',470,650,700,.25,1.6],['cocoblock',790,800,640,.7,1.2],['vermicompost',330,900,600,.95,1.7],['perlite',1180,905,580,1.25,1.7]],
fert:[['blackgold',1060,650,620,0,1.7],['vermiwash',830,610,540,.25,1.7],['neemkhali',420,740,680,.5,1.7],['vermicompost',760,920,740,.9,1.8],['woodash',1240,890,480,1.25,1.6]],
media:[['cocoblock',480,620,720,0,1.3],['ricehusk',1080,640,640,.3,1.7],['vermiculite',330,860,520,.65,1.6],['pottingmix',780,920,740,.95,1.8],['leca',1230,880,500,1.3,1.6]],
garden:[['growbags',900,745,825,0,2.4],['pots',420,900,640,.5,1.6],['tools',1200,920,560,.95,1.7]],
worm:[['worms',760,900,1240,0,2.2]],
contact:[['growbags',980,725,805,0,2.4],['tools',440,820,640,.5,1.7],['vermicompost',1010,920,660,.95,1.8]]};
const openSet=(root,k,o={})=>openScene(root,{items:SETS[k],frame:[1500,940],leaves:/products|garden|contact/.test(k),...o});

/* ---------- pictures grow as they arrive ---------- */
const grow=(b,from=0)=>{b.classList.add('on');Grow.card(b,from)};
const seen=new IntersectionObserver(es=>{let k=0;for(const e of es)if(e.isIntersecting){const b=e.target;seen.unobserve(b);setTimeout(grow,120+k++*140,b)}},{threshold:.3});
const watch=root=>$$('.bloom',root).forEach(b=>{if(!b.closest('.lean')&&!b.classList.contains('on'))seen.observe(b)});
const again=b=>{if(b?.classList.contains('done')&&!calm)grow(b,.8)};
document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const a=e.target.closest?.('.pcard .pic,.nexts a,.xl a');if(a&&!a.contains(e.relatedTarget))again(a.querySelector('.bloom'))});
const words=h=>{h.setAttribute('aria-label',h.textContent);h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span class="w" aria-hidden="true" style="--i:${i}"><span>${esc(w)}</span></span>`).join(' ')};
const set=(root,s,t)=>{const e=root.querySelector(s);e.removeAttribute('aria-label');e.textContent=t};

/* ---------- product card ---------- */
const card=p=>`<li class="pcard" style="--c:${catOf(p).c}" data-in><a class="pic" href="${url('product-'+p.id)}" tabindex="-1" aria-hidden="true">${bloom(p.id)}${OUT}</a><h3><a href="${url('product-'+p.id)}">${esc(p.name)}</a></h3><div class="meta"><div>${esc(sub(p))}</div>${p.sizes?`<div>${p.sizes.join(' and ')}</div>`:''}${p.soon?SOON:'<div>Ask for price</div>'}</div><div class="acts">${btn(p,'small').replace('Ask when it’s in','Enquire')}<a class="cta small line" href="${url('product-'+p.id)}" aria-label="View details of ${esc(p.name)}">View Details</a></div></li>`;

/* ---------- statements fill in word by word ---------- */
const says=$$('.say').map(el=>{const tags=$$('.tag',el),t=el.firstChild,w=t.textContent.trim().split(' ');t.replaceWith(...w.flatMap(x=>{const i=document.createElement('i');i.textContent=x;return[i,' ']}));return{el,w:$$('i',el),tags,deep:el.closest('.deep')}});

/* ---------- pinned stage ---------- */
const stages=$$('.stage').map(el=>{const s={el,n:+el.dataset.n,now:-1,tabs:$$('.tabs button',el),sets:$$('[data-set]',el).map(x=>[...x.children])};
 s.go=i=>{if(i===s.now)return;s.now=i;s.tabs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));for(const set of s.sets)set.forEach((x,k)=>{x.classList.toggle('on',k===i);x.classList.toggle('past',k<i);if(x.closest('.lean')){const b=x.querySelector('.bloom');if(b&&k===i){const r=el.getBoundingClientRect();r.height&&r.top<innerHeight&&r.bottom>0?grow(b):b.classList.add('done')}}});el.querySelector('.cnt').textContent=`${i+1} of ${s.n}`;el.querySelector('.prog i').style.setProperty('--p',(i+1)/s.n)};
 s.tabs.forEach((b,i)=>b.onclick=()=>{if(calm){s.go(i);return}const top=el.getBoundingClientRect().top+scrollY,room=el.offsetHeight-innerHeight;scrollTo({top:top+room*(i+.5)/s.n,behavior:'smooth'})});s.go(0);return s});

/* ---------- featured products on a turning table ---------- */
const curve=$('curve');let bend=()=>{},glide=()=>{};
if(curve){
 const F=FEATURED.map(by),n=F.length;curve.innerHTML=F.map(p=>`<li data-in><a class="pan" style="--c:${catOf(p).c}" href="${url('product-'+p.id)}" aria-label="View ${esc(p.name)}" draggable="false">${bloom(p.id)}${OUT}</a></li>`).join('');
 const L=[...curve.children],A=L.map(l=>l.firstChild),capt=$('cap'),SPEED=.17;let now=-1,s=1,cw=0,ch=0,pos=0,vel=0,goal=null,dn=null,moved=0,hover=false,seen=false,raf=0,last=0;
 const meas=()=>{s=L[1].offsetLeft-L[0].offsetLeft||1;cw=curve.clientWidth;ch=A[0].offsetHeight},wrap=d=>((d%n)+n*1.5)%n-n/2;
 /* one endless ring: every card sits at its angle on the circle, so the loop never has a start or an end */
 bend=()=>{if(!cw)return;const Rx=Math.min(cw*.37,s*1.72),Ry=ch*.60;
  A.forEach((a,i)=>{const g=wrap(i-pos)*2*Math.PI/n,z=(Math.cos(g)+1)/2,k=.40+.60*z**1.1;a.style.transform=`translate3d(${(-i*s+Math.sin(g)*Rx).toFixed(1)}px,${(-(1-z)*Ry).toFixed(1)}px,0) scale(${k.toFixed(3)})`;a.style.setProperty('--fog',((1-z)*.62).toFixed(2));L[i].style.zIndex=Math.round(z*100)});
  const i=((Math.round(pos)%n)+n)%n;if(i!==now){now=i;const p=F[i];capt.innerHTML=`<div class="swap"><p>${esc(sub(p))}${p.sizes?`, ${esc(p.sizes.join(' and '))}`:''}</p><h3>${esc(p.name)}</h3></div><div class="prog"><i style="--p:${(i+1)/n}"></i></div><div class="acts">${btn(p,'small')}<a class="cta small line" href="${url('product-'+p.id)}" aria-label="View details of ${esc(p.name)}">View Details</a></div>`}};
 const step=t=>{raf=0;const dt=Math.min(.05,(t-(last||t))/1000);last=t;
  if(!dn){if(goal!=null){pos+=(goal-pos)*(calm?1:1-Math.exp(-dt*6));if(Math.abs(goal-pos)<.002){pos=goal;goal=null}}else{pos+=((calm?0:SPEED*(hover?.3:1))+vel)*dt;vel*=Math.exp(-dt*3)}}
  bend();if(seen&&!document.hidden)raf=requestAnimationFrame(step);else last=0};
 const run=()=>{if(!raf&&seen)raf=requestAnimationFrame(step)};
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;run()}).observe(curve);document.addEventListener('visibilitychange',run);
 const to=d=>{goal=Math.round(goal??pos)+d;vel=0;run()};
 $('prev').onclick=()=>to(-1);$('next').onclick=()=>to(1);$('prev').disabled=$('next').disabled=false;
 curve.addEventListener('keydown',e=>{if(/Arrow(Left|Right)/.test(e.key)){e.preventDefault();to(e.key==='ArrowLeft'?-1:1)}});
 curve.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hover=true});curve.addEventListener('pointerleave',()=>hover=false);curve.addEventListener('focusin',()=>hover=true);curve.addEventListener('focusout',()=>hover=false);
 // drag or swipe the ring
 curve.addEventListener('pointerdown',e=>{if(e.button)return;dn={x:e.clientX,p:pos,lx:e.clientX,lt:e.timeStamp};moved=0;goal=null;vel=0});
 addEventListener('pointermove',e=>{if(!dn)return;const d=e.clientX-dn.x;moved=Math.max(moved,Math.abs(d));if(moved>5){curve.classList.add('drag');pos=dn.p-d/s;const dt=Math.max(8,e.timeStamp-dn.lt)/1000;vel=cl(-(e.clientX-dn.lx)/s/dt,-4,4);dn.lx=e.clientX;dn.lt=e.timeStamp;run()}},{passive:true});
 const up=()=>{if(!dn)return;dn=null;vel*=.6;setTimeout(()=>curve.classList.remove('drag'),300)};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 curve.addEventListener('click',e=>{if(moved>5){e.preventDefault();e.stopPropagation();moved=0;return}const i=A.indexOf(e.target.closest('.pan'));if(i>=0&&i!==now&&e.detail){e.preventDefault();e.stopPropagation();goal=pos+wrap(i-pos);goal=Math.round(goal);vel=0;run()}},true);curve.addEventListener('dragstart',e=>e.preventDefault());
 new ResizeObserver(()=>{meas();bend()}).observe(curve);meas();bend();
}

/* ---------- expanding panels ---------- */
const acc=$('acc');
if(acc){acc.innerHTML=CATS.map((c,i)=>`<article class="cat${i?'':' open'}" style="--c:${c.c}"><button type="button" aria-expanded="${!i}" aria-label="${esc(c.name)}"></button><span class="side" aria-hidden="true">${esc(c.name)}</span>${bloom(c.pic)}<div class="in"><h3>${esc(c.name)}</h3><ul>${of(c.id).map(p=>`<li><a class="chip" href="${url('product-'+p.id)}">${esc(p.name)}${p.soon?SOON:''}</a></li>`).join('')}</ul><div class="ctas all"><a class="cta" href="${url(c.slug)}">View ${esc(c.name)}</a></div></div></article>`).join('');
 const cs=[...acc.children],openC=el=>{const was=cs.find(c=>c.matches('.open'));cs.forEach(c=>{const o=c===el;c.classList.toggle('open',o);if(o&&was!==c)grow(c.querySelector('.bloom'));c.firstChild.setAttribute('aria-expanded',o)})};
 cs.forEach(c=>{c.firstChild.onclick=()=>openC(c);let h;c.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&innerWidth>820)h=setTimeout(openC,130,c)});c.addEventListener('pointerleave',()=>clearTimeout(h))});
 new ResizeObserver(()=>acc.style.setProperty('--open',innerWidth>820?(acc.clientWidth-36)*5.4/8.4+'px':'auto')).observe(acc)}
$$('.count').forEach(e=>e.textContent=`${P.length} products across ${CATS.length} groups`);

/* ---------- forms: check, then hand over to WhatsApp ---------- */
$$('form.form').forEach(f=>{const body=f.innerHTML,msg={name:'Enter your name so we know who to reply to.',phone:'Enter a 10-digit mobile number, for example 98765 43210.'};
 const bad=i=>i.name==='name'?!i.value.trim():i.name==='phone'?!/^(\+?91|0)?[6-9]\d{9}$/.test(i.value.replace(/[\s-]/g,'')):false;
 const mark=i=>{const b=bad(i);i.setAttribute('aria-invalid',b);const e=$(i.id+'-e');if(e)e.textContent=b?msg[i.name]:'';return b};
 f.addEventListener('focusout',e=>{if(e.target.required&&e.target.value)mark(e.target)});f.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true')mark(e.target)});
 f.addEventListener('submit',e=>{e.preventDefault();const bads=$$('[required]',f).filter(mark);if(bads.length){bads[0].focus();return}
  const L={name:'Name',phone:'Phone',location:'Location',size:'Project size',product:'Interested in',message:'Message'};
  let text=`${f.dataset.say}\n`+$$('input,select,textarea',f).filter(i=>i.value.trim()).map(i=>`${L[i.name]}: ${i.value.trim()}`).join('\n');{const q=P.find(p=>p.name===f.querySelector('select[name=product]')?.value);if(q)text+=refs(q)}
  const link=wa(text),keep=$$('input,select,textarea',f).map(i=>[i.id,i.value]);
  f.innerHTML=`<div class="done" tabindex="-1"><svg class="ok" viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="26" opacity=".25"/><path d="M18 30l8 8 15-17"/></svg><h3>Your enquiry is ready</h3><p>Open WhatsApp and press send. It goes straight to Shreeji Roots.</p><blockquote>${esc(text)}</blockquote><a class="cta" href="${esc(link)}" target="_blank" rel="noopener">${WA}Send on WhatsApp</a><button type="button" class="textlink" style="margin:0;justify-self:start">Change my details</button></div>`;
  f.querySelector('.done').focus({preventScroll:true});{const b=f.getBoundingClientRect();if(b.top<80||b.bottom>innerHeight)f.scrollIntoView({block:'center',behavior:calm?'auto':'smooth'})};f.querySelector('button').onclick=()=>{f.innerHTML=body;keep.forEach(([i,v])=>{const e=i&&$(i);if(e)e.value=v})}})});
$$('select[name=product]').forEach(s=>s.insertAdjacentHTML('beforeend',P.map(p=>`<option>${esc(p.name)}</option>`).join('')));

$$('[data-cards]').forEach(u=>u.innerHTML=u.dataset.cards.split(',').map(i=>card(by(i))).join(''));

/* ---------- pages ---------- */
const listing=(root,base)=>{ // Products page and the four category pages share this
 const q=root.querySelector('input[type=search]'),soon=root.querySelector('.hide'),found=root.querySelector('.found'),out=root.querySelector('.out'),chips=root.querySelector('.filters');let cur=base;
 const draw=()=>{const t=q.value.trim().toLowerCase(),r=P.filter(p=>(!cur||p.cat===cur)&&(!t||p.name.toLowerCase().includes(t))&&!(soon.checked&&p.soon));
  if(chips)for(const b of chips.children)b.setAttribute('aria-pressed',b.dataset.f===cur);
  found.textContent=r.length?`${r.length} product${r.length>1?'s':''}`:'No products found';
  out.innerHTML=r.length?`<ul class="pgrid">${r.map(card).join('')}${base==='worm'?`<li class="xl"><a href="${url('consultancy')}"><h3>Planning a complete vermicomposting unit?</h3><span class="textlink">See our consultancy</span>${bloom('unit','','wide')}</a></li>`:''}</ul>`:`<div class="none"><b>No product matches “${esc(q.value.trim())}”</b>Check the spelling, try another category, or ask us if we can get it.<div class="ctas" style="margin-top:8px"><a class="cta" target="_blank" rel="noopener" href="${esc(wa(`Hello Shreeji Roots, do you have ${q.value.trim()}?`))}">${WA}Ask on WhatsApp</a><button type="button" class="cta line clr" style="margin-top:18px">Clear search</button></div></div>`;
  const c=out.querySelector('.clr');if(c)c.onclick=()=>{q.value='';if(!base)cur='';draw();q.focus()};watch(out)};
 q.oninput=draw;soon.onchange=draw;const fb=root.querySelector('.fbtn'),fold=root.querySelector('.fold');fb.onclick=()=>{const o=fold.classList.toggle('show');fb.setAttribute('aria-expanded',o)};
 if(chips){chips.innerHTML=[{id:'',name:'All'},...CATS].map(c=>`<button type="button" data-f="${c.id}">${esc(c.name)}</button>`).join('');chips.onclick=e=>{const b=e.target.closest('button');if(b){cur=b.dataset.f;draw()}}}
 draw()};
const PAGES={
 home(r){openScene(r,{home:true,deep:true,leaves:true,items:[['home',0,0,0,0,4.2]]})},
 products(r){openSet(r,'products');if(!r._x){r._x=1;listing(r,'')}},
 category(r,c){r.querySelector('.intro').style.setProperty('--bg',c.c);r.querySelector('.intro').dataset.bar=c.c;set(r,'h1',c.name);set(r,'.lead',c.intro);r.querySelector('.crumbs b').textContent=c.name;openSet(r,c.id,{disc:'rgba(255,250,242,.55)'});
  r.querySelector('input[type=search]').value='';r.querySelector('.hide').checked=false;r.querySelector('.chk').hidden=!of(c.id).some(p=>p.soon);r.querySelector('.fbtn').hidden=r.querySelector('.chk').hidden;r.querySelector('.tool').hidden=of(c.id).length<2;r.querySelector('label.lbl').textContent='Search in '+c.name;listing(r,c.id);
  r.querySelector('.nexts').innerHTML=CATS.filter(x=>x!==c).slice(0,2).map(x=>`<a href="${url(x.slug)}" style="--c:${x.c}" data-in><h3>${esc(x.name)}</h3>${bloom(x.pic)}</a>`).join('')},
 product(r,p){const c=catOf(p),L=P,i=L.indexOf(p),a=L[(i+L.length-1)%L.length],b=L[(i+1)%L.length],rel=of(p.cat).filter(x=>x!==p),pick=[...rel.slice(rel.findIndex(x=>P.indexOf(x)>i)),...rel].filter((x,k,s)=>s.indexOf(x)===k).slice(0,4);
  r.innerHTML=`<div class="track"><section class="item hold" data-bar="#f5ede1" style="--c:${c.c}" aria-label="${esc(p.name)}"><canvas aria-hidden="true"></canvas><div class="art" role="img" aria-label="Illustration of ${esc(p.name)}"></div><div class="info lift"><nav class="crumbs" aria-label="Breadcrumb"><a href="${url('products')}">Products</a><span aria-hidden="true">/</span><a href="${url(c.slug)}">${esc(c.name)}</a></nav><h1>${esc(p.name)}</h1>${p.soon?SOON:''}
   <p>${p.text?esc(p.text):p.kind?`${esc(p.kind)} from Shreeji Roots.`:`Part of our ${esc(c.name)} range.`} ${p.soon?'It isn’t in stock yet. Message us and ask when it’s expected.':'Message us for price, available quantity, pack sizes and delivery.'}</p>
   ${p.sizes?`<fieldset><legend>Pack size</legend>${p.sizes.map((s,k)=>`<label class="opt"><input type="radio" name="size" value="${esc(s)}"${k?'':' checked'}><span>${esc(s)}</span></label>`).join('')}</fieldset>`:''}
   <div class="ctas">${btn(p,'ask',p.sizes?.[0])}<a class="cta line" href="tel:+${COUNTRY}${PHONE}">Call 77780 88115</a></div>
   <dl class="facts"><div><dt>Category</dt><dd>${esc(c.name)}</dd></div><div><dt>Pack size</dt><dd>${p.sizes?p.sizes.join(' or '):'Ask us'}</dd></div><div><dt>Price</dt><dd>Ask for price</dd></div><div><dt>Availability</dt><dd>${p.soon?'Coming Soon':'Contact to confirm'}</dd></div></dl>
   ${p.cat==='worm'?`<a class="textlink" href="${url('consultancy')}">Setting up a unit? See our vermicomposting consultancy</a>`:''}</div></section></div>
   <section class="s more" data-bar="#ece1cf">${pick.length?`<div class="head"><h2>More in ${esc(c.name)}</h2><a class="textlink" href="${url(c.slug)}">See all ${of(c.id).length}</a></div><ul class="pgrid" style="margin:0">${pick.map(card).join('')}</ul>`:`<div class="head"><h2>For your worm beds</h2></div><ul class="pgrid" style="margin:0">${['vermicompost','vermiwash','tools','growbags'].map(x=>card(by(x))).join('')}</ul>`}
   <div class="pn"><a href="${url('product-'+a.id)}"><small>Previous</small>${esc(a.name)}</a><a href="${url('product-'+b.id)}" style="text-align:right"><small>Next</small>${esc(b.name)}</a></div></section>
   <div class="stick">${btn(p,'ask',p.sizes?.[0])}<a class="cta line" href="tel:+${COUNTRY}${PHONE}">Call</a></div>`;
  openScene(r,{items:[[p.id,0,0,0,0,2.2]],fit:.86,tall:.66,y:.54,disc:'rgba(255,250,242,.5)'});
  const sb=r.querySelector('.stick');sb.classList.add('off');new IntersectionObserver(([e])=>sb.classList.toggle('off',e.isIntersecting||e.boundingClientRect.top>0)).observe(r.querySelector('.info .ctas'));
  r.onchange=e=>{if(e.target.name==='size')$$('.ask',r).forEach(x=>x.href=ask(p,e.target.value))}},
 consultancy(r){openScene(r,{items:[['unit0',0,0,0,0,2.2],['unit',0,0,0,.2,3.8]],dur:3.8,deep:true,fit:.96,tall:.86,float:true,disc:'rgba(201,214,166,.16)'})},
 about(r){openScene(r,{items:[['soilcut0',0,0,0,0,2.4],['soilcut',0,0,0,.2,4.2]],dur:4.2,deep:true,leaves:true,fit:1,tall:.94,y:.535,cx:.43,sx:.05})},
 contact(r){openSet(r,'contact',{disc:'rgba(255,250,242,.5)'})}
};
const TITLES={home:'Shreeji Roots',products:'All products | Shreeji Roots',consultancy:'Vermicomposting Consultancy | Shreeji Roots',about:'About Us | Shreeji Roots',contact:'Contact | Shreeji Roots'};
let focusSearch=false,route='',cur=null;const spots={};
const toShop=(root,type)=>{const s=[...root.querySelectorAll('.tool,.out')].find(x=>x.offsetHeight),y=s.getBoundingClientRect().top+scrollY-110;scrollTo({top:y,behavior:type||calm?'instant':'smooth'});if(type)setTimeout(()=>root.querySelector('input[type=search]').focus({preventScroll:true}),80)};
const read=()=>{if(MANY){const d=document.documentElement.dataset.route;if(d==='product'){const id=new URLSearchParams(location.search).get('item');if(!by(id)){location.replace('products.html');return 'products'}return 'product-'+id}return d}return decodeURIComponent(location.hash.slice(1))||'home'};
const show=(r,top)=>{let v=r,arg,c=CATS.find(x=>x.slug===r),p=r.startsWith('product-')&&by(r.slice(8));if(c){v='category';arg=c}else if(p){v='product';arg=p}else if(!PAGES[r]||r==='category'||r==='product'){r=v='home'}
 live.sk?.kill();live.sk=null;route=r;const root=document.querySelector(`[data-view="${v}"]`);if(!root)return;cur=root;$$('[data-view]').forEach(x=>x.hidden=x!==root);document.body.classList.toggle('has-stick',v==='product');
 PAGES[v](root,arg);$$('.intro h1',root).forEach(words);watch(root);
 document.title=arg?`${arg.name} | Shreeji Roots`:TITLES[v];
 const nav=c||p?'products':r;$$('[data-r]').forEach(a=>a.dataset.r===nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.documentElement.style.scrollBehavior='auto';if(top!=null)scrollTo(0,top);if(focusSearch&&v==='products'){focusSearch=false;toShop(root,true)}document.documentElement.style.scrollBehavior='';paint()};
let click=null;document.addEventListener('click',e=>{const J=e.target.closest('[data-jump]');if(J){toShop(cur);return}const a=e.target.closest('a[href]');if(e.target.closest('.find'))focusSearch=true;if(!a||a.target==='_blank')return;shut(true);document.activeElement?.closest?.('.drop')&&document.activeElement.blur();
 const h=a.getAttribute('href');if(h[0]==='#'){click=[e.clientX||innerWidth/2,e.clientY||innerHeight*.3];if(decodeURIComponent(h.slice(1))===route){e.preventDefault();if(focusSearch&&route==='products'){focusSearch=false;toShop(cur,true)}else scrollTo({top:0,behavior:calm?'auto':'smooth'})}}});
if(!MANY){history.scrollRestoration='manual';addEventListener('hashchange',()=>{const r=read();if(r===route)return;spots[route]=lastY;const top=click?0:spots[r]||0,go=()=>show(r,top);
  document.documentElement.style.setProperty('--x',(click?.[0]??innerWidth/2)+'px');document.documentElement.style.setProperty('--y',(click?.[1]??innerHeight*.3)+'px');const byClick=click;click=null;
  if(document.startViewTransition&&!calm&&!document.hidden){const v=document.startViewTransition(go);for(const k of['ready','finished','updateCallbackDone'])v[k].catch(()=>{})}else go();if(byClick)setTimeout(()=>{const h=document.querySelector('[data-view]:not([hidden]) h1');if(h&&!/INPUT/.test(document.activeElement?.tagName)&&scrollY<9){h.tabIndex=-1;h.style.outline='none';h.focus({preventScroll:true})}},60)})}
else if(location.hash==='#search')focusSearch=true;

/* ---------- everything tied to scroll ---------- */
let lastY=0,tick=0;const talk=$$('.talk'),word=document.querySelector('.word'),foot=document.querySelector('footer');
const paint=()=>{tick=0;lastY=scrollY;const H=innerHeight,nogl=calm,home=route==='home',track=cur.querySelector('.track'),copy=cur.querySelector('.copy'),hold=cur.querySelector('.hold');
 const under=!!hold?.matches('.under')&&!calm,tall=under?Math.max(0,hold.offsetHeight-H):0,lift=under?hold.querySelector('.lift'):copy;if(under)hold.style.top=-tall+'px';
 const top=(-track.getBoundingClientRect().top-tall)/H;if(home&&!nogl||under){const l=cl((top-.10)/.34);lift.style.setProperty('--lift',l);lift.style.visibility=l>=1?'hidden':''}if(home)glide();
 for(const s of says){const b=(s.deep||s.el).getBoundingClientRect();if(!b.height||calm)continue;const p=s.deep?(nogl?1:cl((-b.top/H+.30)/1.02)):cl((H*.86-b.top)/(H*.36+b.height*.72)),n=s.w.length;if(p===s.p)continue;s.p=p;s.w.forEach((w,i)=>w.style.setProperty('--o',cl(p*(n+4)-i,0,4)/4));s.tags.forEach((t,i)=>t.style.setProperty('--o',cl((p-.30-i*.24)*9)))}
 for(const s of stages){const b=s.el.getBoundingClientRect();if(!b.height||b.bottom<0||b.top>H||calm)continue;const k=cl(-b.top/(b.height-H));s.el.style.setProperty('--s',k);if(!s.seen&&b.top<H*.55){s.seen=1;$$('.lean .on .bloom',s.el).forEach(x=>grow(x))}s.go(Math.min(s.n-1,Math.floor(k*s.n)))}
 for(const t of talk){const b=t.getBoundingClientRect();if(b.height)t.style.setProperty('--par',calm?0:((b.top+b.height/2-H/2)/H).toFixed(3))}
 {const b=foot.getBoundingClientRect();word.style.setProperty('--up',calm?1:cl((H-b.top)/b.height))}
 let d=(home&&!nogl||under)&&top>.84||under&&hold.matches('.dark'),solid=(home||under)&&!calm&&top>.2,col=solid?(top>.84?'#170e08':hold?.matches('.dark')?'#24401f':'#f5ede1'):'';
 for(const t of (cur._bars??=$$('[data-bar]',cur).concat($$('footer[data-bar]')))){if(under&&t===hold)continue;const b=t.getBoundingClientRect();if(b.height&&b.top<40&&b.bottom>40){d=t.dataset.tone==='dark';solid=!(t===hold&&b.top>-30);col=t.dataset.bar}}
 {const q=cur.querySelector('.track .deep'),b=q?.getBoundingClientRect();if(b&&b.bottom<H-6&&b.bottom>40){d=true;solid=true;col='#170e08'}}
 for(const g of $$('.edge',cur)){const b=g.getBoundingClientRect();if(b.top<40&&b.top+b.width*.052>40){d=true;solid=true;col='#170e08'}g.style.setProperty('--fall',cl(1-b.top/H))}
 bar.classList.toggle('dark',d);bar.classList.toggle('solid',solid);if(col)bar.style.setProperty('--bar',col);};
const ask4=()=>{tick||=requestAnimationFrame(paint)};addEventListener('scroll',ask4,{passive:true});addEventListener('resize',ask4);
/* ---------- WhatsApp enquiry with the product photo ----------
   A wa.me link can carry text only, so on phones that can share files the photo goes through the
   phone's share menu (pick WhatsApp, then the Shreeji Roots chat). Elsewhere the message carries a link to the photo. */
{const canFiles=(()=>{try{return !!(matchMedia('(pointer:coarse)').matches&&navigator.canShare&&navigator.canShare({files:[new File([new Blob(['x'],{type:'image/jpeg'})],'t.jpg',{type:'image/jpeg'})]}))}catch(e){return false}})();
 if(canFiles){const dlg=document.createElement('dialog');dlg.className='wsh';dlg.setAttribute('aria-labelledby','wsh-t');document.body.append(dlg);let file=null,text='',href='';
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  document.addEventListener('click',e=>{const a=e.target.closest?.('a[data-p]');if(!a||e.defaultPrevented)return;const p=by(a.dataset.p);if(!p)return;e.preventDefault();
   href=a.href;text=new URL(href).searchParams.get('text').replace(/\n*Product photo: \S+/,'')+`\n\nShreeji Roots WhatsApp: +${COUNTRY} ${PHONE.replace(/(\d{5})(\d{5})/,'$1 $2')}`;file=null;
   const src=`img/share/${p.id}.jpg`;fetch(src).then(r=>r.ok?r.blob():Promise.reject()).then(b=>{file=new File([b],`${p.id}.jpg`,{type:'image/jpeg'})}).catch(()=>{});
   dlg.innerHTML=`<form method="dialog" class="wsh-in"><img src="${src}" alt="${esc(p.name)}"><h3 id="wsh-t">Enquire about ${esc(p.name)}</h3><p>Send the photo with your message: tap the button, choose <b>WhatsApp</b>, then the <b>Shreeji Roots</b> chat (+${COUNTRY} ${PHONE.replace(/(\d{5})(\d{5})/,'$1 $2')}).</p><button type="button" class="cta" data-go>${WA}Send photo on WhatsApp</button><a class="cta line" href="${esc(href)}" target="_blank" rel="noopener">Open chat without photo</a><button class="x" aria-label="Close">×</button></form>`;
   dlg.querySelector('[data-go]').onclick=async()=>{if(!file){location.href=href;return}try{await navigator.share({files:[file],text,title:p.name});dlg.close()}catch(err){if(err.name!=='AbortError')location.href=href}};
   dlg.showModal()},true)}}
show(read(),MANY?null:0);
}
