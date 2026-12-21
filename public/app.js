let products=[],settings={},cat='All',cart=JSON.parse(localStorage.getItem('tl_cart')||'[]');
const $=s=>document.querySelector(s),money=n=>'₦'+Number(n).toLocaleString('en-NG');
const saveCart=()=>localStorage.setItem('tl_cart',JSON.stringify(cart));
const eff=p=>{let x=+p.price||0;if(settings.saleActive&&+settings.salePercent>0)x*=1-(+settings.salePercent)/100;return Math.round(x)};
async function load(){const opt={cache:'no-store'};const [p,s]=await Promise.all([fetch('/api/products',{...opt}).then(r=>r.json()),fetch('/api/settings',{...opt}).then(r=>r.json())]);products=p;settings=s;apply();renderCats();render();}
const HERO_FONTS={'Inter Bold':{f:"'Inter',sans-serif",w:800},'Space Grotesk':{f:"'Space Grotesk',sans-serif",w:600},Inter:{f:"'Inter',sans-serif",w:400},'Bebas Neue':{f:"'Bebas Neue',sans-serif",w:400},'Playfair Display':{f:"'Playfair Display',serif",w:700}};
function apply(){$('#announce').textContent=settings.announcement;{const t=(settings.heroTitle||'TWEEDLINE');const w=t.replace(/ /g,'');let a,b;if(t.includes(' ')){const i=t.indexOf(' ');a=t.slice(0,i);b=t.slice(i+1).replace(/ /g,'<br>');}else{const h=Math.ceil(w.length/2);a=w.slice(0,h);b=w.slice(h);}$('#heroTitle').innerHTML=settings.heroFont==='Inter Bold'?a+'<br><span class="hl">'+b+'</span>':a+'<br>'+b;}$('#heroSub').textContent=settings.heroSub;
const hv=document.querySelector('.hero-visual');
(function heroPan(){const pan=$('#heroPan');const layers=(Array.isArray(settings.heroPan)&&settings.heroPan.length)?settings.heroPan:(settings.heroImage?[{img:settings.heroImage,label:'The Collection'}]:[]);const fi=$('#femmeImg');if(fi&&settings.heroImage)fi.src=settings.heroImage;if(!layers.length){hv.style.display='none';return}hv.style.display='';
const cap=$('#heroCaption');
if(!pan.children.length||pan.dataset.sig!==layers.map(l=>l.img).join('|')){pan.dataset.sig=layers.map(l=>l.img).join('|');const slots=['big','sm1','sm2'];pan.innerHTML=slots.map((s,k)=>`<div class="hp-cell hp-slot--${s}">${layers.map((l,i)=>`<img class="hp-layer${i===k?' is-on':''}" src="${l.img}" alt="${l.label}"${i?' loading="lazy"':''}>`).join('')}</div>`).join('');if(cap)cap.textContent=layers[0].label}
if(pan._t)clearInterval(pan._t);
if(layers.length>1){let slot=0;const cells=[...pan.children];pan._t=setInterval(()=>{if(document.hidden||matchMedia('(prefers-reduced-motion:reduce)').matches)return;slot=(slot+1)%layers.length;cells.forEach((c,k)=>{const imgs=c.querySelectorAll('.hp-layer');imgs.forEach((im,i)=>im.classList.toggle('is-on',i===(k+slot)%layers.length))});if(cap)cap.textContent=layers[slot].label},3800)}})();
const hf=HERO_FONTS[settings.heroFont];if(hf){$('#heroTitle').style.fontFamily=hf.f;$('#heroTitle').style.fontWeight=hf.w;$('#heroTitle').dataset.font=settings.heroFont;const it=$('#introTag');const bw=document.querySelector('.bil-word');if(it)it.style.fontFamily=hf.f;if(bw){bw.style.fontFamily=hf.f;bw.style.fontWeight=hf.w}}
const it=$('#introTag');if(it&&settings.introTag)it.textContent=settings.introTag.toUpperCase();
$('#aboutText').textContent=settings.about;$('#footAbout').textContent=settings.about;$('#shipNote').textContent=settings.shippingNote;$('#payNote').textContent=settings.paymentNote;$('#shipNote2').textContent=settings.shippingNote;const pdw=document.querySelector('#payDeliveryWrap');if(pdw)pdw.style.display=settings.payOnDelivery?'flex':'none';
const soc=(Array.isArray(settings.socials)?settings.socials:[]).filter(s=>s.visible!==false&&s.url&&s.name);
$('#socials').innerHTML=soc.length?soc.map(s=>`<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`).join('<br>'):'<a href="#contact">Follow us</a>';
$('#contact').textContent=settings.contactEmail||'';$('#yr').textContent=new Date().getFullYear();document.title=settings.storeName+' — '+settings.tagline;const sn=settings.storeName||'TWEEDLINE',tg=settings.tagline||'Timeless Confidence';['#brandTop','#brandFoot','#brandCopy','#introBrand'].forEach(s=>{const el=$(s);if(el)el.textContent=sn});['#brandTopTag','#brandFootTag'].forEach(s=>{const el=$(s);if(el)el.textContent=tg});}
function renderCats(){const cats=['All',...new Set(products.map(p=>p.category))];$('#chips').innerHTML=cats.map(c=>`<button class="chip ${c===cat?'on':''}" onclick="cat='${c.replace(/'/g,"\\'")}';shown=12;renderCats();render()">${c}</button>`).join('')}
let shown=12;
function render(){const list=products.filter(p=>cat==='All'||p.category===cat);const vis=list.slice(0,shown);
 $('#grid').innerHTML=list.length?vis.map(p=>{const off=p.compareAt>p.price?Math.round((1-p.price/p.compareAt)*100):0;return `<article class="card rv">
 <div class="ph"><img src="${p.image}" alt="${p.name}" loading="lazy">${p.badge?`<span class="badge">${p.badge}</span>`:''}${p.stock<=0?'<span class="soldout">Sold out</span>':''}</div>
 <div class="b"><h3>${p.name}</h3><div class="meta">${p.category} · ${p.color||''} · ${p.stock>0?p.stock+' in stock':'Sold out'}</div>
 <div class="price">${money(eff(p))}${(p.compareAt>p.price?p.compareAt:p.price)>eff(p)?`<s>${money(p.compareAt>p.price?p.compareAt:p.price)}</s>`:''}</div>${settings.saleActive&&+settings.salePercent>0?`<div class="save">Sale — ${settings.salePercent}% off</div>`:off?`<div class="save">Save ${off}%</div>`:''}
 <div class="meta" style="margin:10px 0">One size fits all</div>
 <button class="btn" ${p.stock<=0?'disabled':''} onclick="add('${p.id}')">${p.stock<=0?'Sold out':'Add to bag'}</button></div></article>`}).join('')+(list.length>shown?`<div class="loadmore"><button class="btn btn--ghost" onclick="shown+=12;render()">Load more (${list.length-shown} left)</button></div>`:''):'<p>No pieces in this category yet.</p>';renderCart();}
window.more=()=>{shown+=12;render()};
function add(id){const size='One Size';const ex=cart.find(c=>c.id===id&&c.size===size);if(ex){ex.qty++;saveCart();renderCart();const b=$('#fab');b.classList.remove('pop');b.offsetHeight;b.classList.add('pop');return}
cart.push({id,qty:1,size});saveCart();renderCart();if(!sessionStorage.getItem('tl_bagOpened')){sessionStorage.setItem('tl_bagOpened','1');$('#drawer').classList.add('open')}}
function renderCart(){$('#cartCount').textContent=cart.reduce((s,c)=>s+c.qty,0);$('#fabCount').textContent=cart.reduce((s,c)=>s+c.qty,0);
 $('#cartLines').innerHTML=cart.length?cart.map((c,i)=>{const p=products.find(x=>x.id===c.id);if(!p)return'';return `<div class="line"><span><b>${p.name}</b><br><small>${c.size} × ${c.qty}</small></span><span>${money(eff(p)*c.qty)} <button onclick="chg(${i},-1)" style="border:0;background:none">−</button><button onclick="chg(${i},1)" style="border:0;background:none">+</button><button onclick="chg(${i},-999)" style="border:0;background:none;color:#a33">✕</button></span></div>`}).join('')+`<div class="line"><b>Total</b><b>${money(cart.reduce((s,c)=>s+(products.find(x=>x.id===c.id)?eff(products.find(x=>x.id===c.id)):0)*c.qty,0))}</b></div>`:'<p class="meta">Your bag is empty.</p>';}
function chg(i,d){if(d===-999)cart.splice(i,1);else{cart[i].qty+=d;if(cart[i].qty<1)cart.splice(i,1)}saveCart();renderCart();}
$('#openCart').onclick=()=>$('#drawer').classList.add('open');$('#fab').onclick=()=>$('#drawer').classList.add('open');$('#closeCart').onclick=()=>$('#drawer').classList.remove('open');
$('#drawer').addEventListener('click',e=>{if(e.target.id==='drawer')$('#drawer').classList.remove('open')});
$('#checkout').onsubmit=async e=>{e.preventDefault();if(!cart.length)return;
 const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({items:cart,promo:$('#coPromo').value.trim()||undefined,payOnDelivery:$('#coPayDelivery').checked,customer:{name:$('#coName').value,email:$('#coEmail').value,phone:$('#coPhone').value,address:$('#coAddr').value}})});
 if(!r.ok)return;const o=await r.json();cart=[];saveCart();renderCart();sessionStorage.removeItem('tl_bagOpened');
 const payDel=$('#coPayDelivery').checked;if(settings.hasPaystack&&!payDel){const m=$('#orderMsg');m.style.display='block';m.textContent='Redirecting to Paystack to pay '+money(o.total)+'…';
 const pr=await fetch('/api/paystack/init',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:o.code})});
 const pj=await pr.json();if(pj.authorization_url){e.target.reset();$('#promoMsg').textContent='';sessionStorage.setItem('tl_last_order',o.code);location.href=pj.authorization_url;return}
 m.innerHTML=m.textContent+` Could not start payment: ${pj.error||'unknown error'}. Order <a href="/order/${o.code}">${o.code}</a> was saved — you can pay from the order page later.`;load();return}
 e.target.reset();$('#promoMsg').textContent='';load();location.href='/thanks.html?code='+encodeURIComponent(o.code)};
const cdCheckbox=document.querySelector('#coPayDelivery');if(cdCheckbox){cdCheckbox.addEventListener('change',()=>{const ph=document.querySelector('#coPhone');const ta=document.querySelector('#coAddr');if(cdCheckbox.checked){if(ph)ph.required=true;if(ta)ta.required=true;}else{if(ph)ph.required=false;if(ta)ta.required=false;}});}
$('#coPromo').addEventListener('change',async e=>{const code=e.target.value.trim();const m=$('#promoMsg');if(!code){m.textContent='';return}
const sub=cart.reduce((s,c)=>{const p=products.find(x=>x.id===c.id);return s+(p?eff(p)*c.qty:0)},0);
const r=await fetch('/api/promo/validate',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code,subtotal:sub})}).then(r=>r.json());
m.textContent=r.ok?`✓ ${r.code} applied — you save ${money(r.discount)}`:'✕ '+r.error;m.style.color=r.ok?'#3a7d44':'#a33';});
$('#newsForm').onsubmit=async e=>{e.preventDefault();await fetch('/api/newsletter',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:$('#newsEmail').value})});$('#newsMsg').textContent="You're on the list — welcome to TWEEDLINE.";e.target.reset();};
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
function watch(){document.querySelectorAll('.rv:not(.in)').forEach(el=>io.observe(el))}
document.querySelectorAll('.split,.news,.headrow,.trust').forEach(el=>el.classList.add('rv'));
if(!matchMedia('(hover:none)').matches)document.addEventListener('mousemove',e=>{const c=e.target.closest('.card');document.querySelectorAll('.card').forEach(el=>{if(el===c){const r=el.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/r.width,y=(e.clientY-r.top-r.height/2)/r.height;el.style.transform=`translateY(-6px) rotateX(${(-y*7).toFixed(1)}deg) rotateY(${(x*9).toFixed(1)}deg)`}else if(el.style.transform)el.style.transform=''})});
addEventListener('scroll',()=>{const h=$('#heroPan');if(h)h.style.transform=`translateY(${(scrollY*.12).toFixed(0)}px)`;const fab=$('#fab');if(fab)fab.classList.toggle('show',scrollY>400)},{passive:true});
const _intro=$('#intro');if(_intro){setTimeout(()=>{_intro.classList.add('brand-intro-loader--complete');setTimeout(()=>_intro.remove(),700)},matchMedia('(prefers-reduced-motion:reduce)').matches?0:2900)}
/* gyroscope tilt removed on request — no motion permission prompts on iOS; mouse/scroll 3D remains */
const _render=render;render=()=>{_render();watch()};
fetch('/api/promos/active').then(r=>r.json()).then(ps=>{if(!Array.isArray(ps)||!ps.length)return;const el=document.createElement('div');el.className='promoCard';const x=document.createElement('button');x.className='pcX';x.textContent='×';const t=document.createElement('div');t.className='pcT';t.textContent='Promo live';const c=document.createElement('div');c.className='pcC';c.textContent=ps.map(p=>p.code+(p.type==='percent'?' — '+p.value+'% off':' — ₦'+p.value+' off')).join('  ·  ');const h=document.createElement('div');h.className='pcH';h.textContent='Type it in your bag at checkout';el.append(x,t,c,h);document.body.appendChild(el);x.onclick=()=>el.remove();setTimeout(()=>el.classList.add('show'),700);});
load();
