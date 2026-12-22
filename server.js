const http=require('http'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const PORT=process.env.PORT||3000, ROOT=__dirname, PUB=path.join(ROOT,'public'), DATA=path.join(ROOT,'data','db.json');
function pickDataDir(){const cands=[process.env.DATA_DIR,process.env.RENDER?'/data':null,path.join(ROOT,'data')].filter(Boolean);
 for(const c of cands){try{fs.mkdirSync(c,{recursive:true});fs.accessSync(c,fs.constants.W_OK);return c}catch(e){}}
 return path.join(ROOT,'data')}
const DATA_DIR=pickDataDir();
const DATA_FILE=path.join(DATA_DIR,'db.json');
if(process.env.RENDER) console.log('[TWEEDLINE] data dir:',DATA_DIR);
const ADMIN_EMAIL=process.env.ADMIN_EMAIL||'admin@tweedline.com';
const ADMIN_PASSWORD=process.env.ADMIN_PASSWORD||'admin123';
const SECRET=process.env.ADMIN_SECRET||crypto.randomBytes(32).toString('hex');
if(!process.env.ADMIN_PASSWORD) console.warn('[TWEEDLINE] WARNING: set ADMIN_PASSWORD env before going live (default admin123)');
fs.mkdirSync(DATA_DIR,{recursive:true});
function seed(){ if(fs.existsSync(DATA_FILE)) return JSON.parse(fs.readFileSync(DATA_FILE,'utf8')); if(fs.existsSync(DATA)) return JSON.parse(fs.readFileSync(DATA,'utf8'));
 const SEED=path.join(ROOT,'data','seed.json'); if(fs.existsSync(SEED)){const d=JSON.parse(fs.readFileSync(SEED,'utf8'));d.orders=[];fs.writeFileSync(DATA_FILE,JSON.stringify(d,null,2));return d;}
 const img=id=>`https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=80`;
 const db={settings:{storeName:'TWEEDLINE',tagline:'Timeless Confidence',announcement:'Introducing “The Tweed Femme” — now live. Complimentary shipping on orders over $150.',heroTitle:'TWEED FEMME',heroSub:'Designed for the woman who embraces timeless confidence.',heroImage:img('photo-1490481651871-ab68de25d43d'),about:'TWEEDLINE creates considered tailoring in rich tweeds and timeless silhouettes — made to be worn, loved and lived in, season after season.',currency:'$',contactEmail:'hello@tweedline.com',phone:'',instagram:'https://instagram.com/',tiktok:'https://tiktok.com/',paymentNote:'Cards accepted at checkout (connect Stripe/PayPal in your host dashboard), or pay on delivery where available.',shippingNote:'Dispatched in 2–4 business days. Free shipping over $150.',payOnDelivery:true},
 products:[
  {id:'p1',name:'The Tweed Femme Jacket',category:'Jackets',price:189,compareAt:240,stock:24,badge:'Bestseller',color:'Sunshine Yellow',sizes:['XS','S','M','L','XL'],description:'Our signature fitted tweed jacket — covered buttons, flap pockets and a sculpted peplum waist. Timeless confidence, in sunshine yellow.',image:img('photo-1490481651871-ab68de25d43d'),featured:true},
  {id:'p2',name:'Ivory Bouclé Blazer',category:'Jackets',price:210,compareAt:260,stock:18,badge:'New',color:'Ivory',sizes:['XS','S','M','L'],description:'Soft bouclé blazer with gold-tone detailing. Layer it over everything.',image:img('photo-1539533018447-63fcce2678e3'),featured:true},
  {id:'p3',name:'Camel Wool Coat',category:'Coats',price:265,compareAt:320,stock:12,badge:'',color:'Camel',sizes:['S','M','L','XL'],description:'Longline camel wool coat with a clean, elegant drape.',image:img('photo-1539109136881-3be0616acf4b'),featured:true},
  {id:'p4',name:'Noir Studio Dress',category:'Dresses',price:145,compareAt:185,stock:30,badge:'New',color:'Black',sizes:['XS','S','M','L','XL'],description:'A studio-black dress that moves from day to evening effortlessly.',image:img('photo-1595777457583-95e059d581b8'),featured:false},
  {id:'p5',name:'Cream Knit Ensemble',category:'Knitwear',price:120,compareAt:150,stock:22,badge:'',color:'Cream',sizes:['S','M','L'],description:'Cloud-soft cream knit set — comfort, elevated.',image:img('photo-1496747611176-843222e1e57c'),featured:true},
  {id:'p6',name:'Heritage Check Skirt',category:'Skirts',price:95,compareAt:120,stock:26,badge:'',color:'Brown Check',sizes:['XS','S','M','L'],description:'Heritage-check tweed skirt with a flattering high waist.',image:img('photo-1583496661160-fb5886a13d44'),featured:false},
  {id:'p7',name:'Atelier Silk Blouse',category:'Tops',price:88,compareAt:110,stock:40,badge:'',color:'Champagne',sizes:['XS','S','M','L','XL'],description:'Fluid champagne silk blouse, tailored at the cuff.',image:img('photo-1594633312681-425c7b97ccd1'),featured:false},
  {id:'p8',name:'Signature Tweed Trouser',category:'Trousers',price:135,compareAt:170,stock:19,badge:'Low stock',color:'Espresso',sizes:['S','M','L','XL'],description:'Espresso tweed trouser with a tapered, polished leg.',image:img('photo-1509631179647-0177331693ae'),featured:false}],
 orders:[],subscribers:[]};
 fs.writeFileSync(DATA_FILE,JSON.stringify(db,null,2)); return db;}
let db=seed();
if(db.settings&&!('payOnDelivery' in db.settings))db.settings.payOnDelivery=true;
const _cm={'Men\'s Shirts':'Shirts',"Women's Jackets":'Ladies'};if(Array.isArray(db.products))db.products.forEach(p=>{if(_cm[p.category])p.category=_cm[p.category];});
if(!db.promos)db.promos=[];
const hash=(s,salt)=>crypto.createHash('sha256').update(salt+s).digest('hex');
if(!db.admins||!db.admins.length){const salt=crypto.randomBytes(8).toString('hex');db.admins=[{id:'root',email:ADMIN_EMAIL,salt,hash:hash(ADMIN_PASSWORD,salt),createdAt:new Date().toISOString()}]}
const save=()=>fs.writeFileSync(DATA_FILE,JSON.stringify(db,null,2));
if(db.settings&&db.settings.heroTitle==='TWEEDLADY'){db.settings.heroTitle='TWEEDLINE';save();}
const _newHeroPan=[{img:'/img/tl-01.jpg',label:'The Collection'},{img:'/img/tl-02.jpg',label:'The Collection'},{img:'/img/tl-03.jpg',label:'The Collection'},{img:'/img/tl-04.jpg',label:'The Collection'},{img:'/img/tl-05.jpg',label:'The Collection'},{img:'/img/tl-06.jpg',label:'The Collection'},{img:'/img/tl-07.jpg',label:'The Collection'}];
if(Array.isArray(db.settings?.heroPan)&&db.settings.heroPan.some(p=>/\/img\/cell-/.test(String(p?.img||'')))){db.settings.heroPan=_newHeroPan;save();}
const _oldSig=['/img/tl-01.jpg','/img/tl-02.jpg','/img/tl-03.jpg'];
if(!Array.isArray(db.settings?.signatureImages)||db.settings.signatureImages.some(x=>/\/img\/cell-/.test(String(x)))||JSON.stringify(db.settings.signatureImages)===JSON.stringify(_oldSig)){db.settings.signatureImages=['/img/tl-08.jpg','/img/tl-09.jpg','/img/tl-10.jpg'];save();}
const effPrice=p=>{let x=+p.price||0;if(db.settings.saleActive&&+db.settings.salePercent>0)x*=1-(+db.settings.salePercent)/100;return Math.round(x)};
const tokens=new Map();
function token(adminId){const t=crypto.randomBytes(24).toString('hex');tokens.set(t,{exp:Date.now()+8*3600e3,adminId});return t}
const authed=req=>{const h=(req.headers.authorization||'').replace('Bearer ','');const v=tokens.get(h);return v&&v.exp>Date.now()?v.adminId:false};
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.json':'application/json'};
function send(res,code,body,type='application/json'){const ct=type.startsWith('text/html')&&typeof body==='string'?type.replace('text/html','text/html; charset=utf-8'):type;res.writeHead(code,{'Content-Type':ct,'X-Content-Type-Options':'nosniff','Cache-Control':'no-cache, no-store, must-revalidate'});res.end(typeof body==='string'||Buffer.isBuffer(body)?body:JSON.stringify(body))}
function body(req){return new Promise(r=>{let d='';req.on('data',c=>{d+=c;if(d.length>9e6)req.destroy()});req.on('end',()=>{try{r(d?JSON.parse(d):{})}catch{r({})}})})}
const id=()=>'id'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const sendMail=(to,subject,text)=>new Promise(r=>{const from=(db.settings.contactEmail||'shop@tweedline.ng').replace(/[^a-zA-Z0-9@._-]/g,'');
 const rq=require('https').request({hostname:'api.mailchannels.net',path:'/tx/v1/send',method:'POST',headers:{'Content-Type':'application/json'}},rs=>{rs.on('data',()=>{});rs.on('end',()=>r(true))});
 rq.on('error',()=>r(false));
 rq.end(JSON.stringify({personalizations:[{to:[{email:to}]}],from:{email:from,name:'TWEEDLINE'},subject,content:[{type:'text/plain',value:text}]}));
 setTimeout(()=>r(false),12000)});
const handler=async(req,res)=>{
 const u=new URL(req.url,'http://x'),p=u.pathname;
 try{
  if(p.startsWith('/api/')||p==='/pay/done'){
   if(req.method==='GET'&&p==='/api/products')return send(res,200,db.products);
   if(req.method==='GET'&&p==='/api/settings'){const {paystackKey,...pub}=db.settings;return send(res,200,{...pub,hasPaystack:!!(paystackKey||process.env.PAYSTACK_SECRET_KEY)})}
   if(req.method==='POST'&&p==='/api/newsletter'){const b=await body(req);if(b.email&&!db.subscribers.find(s=>s.email===b.email)){db.subscribers.push({id:id(),email:b.email,at:new Date().toISOString()});save()}return send(res,200,{ok:true})}
   if(req.method==='GET'&&p==='/api/promos/active')return send(res,200,db.promos.filter(x=>x.active).map(x=>({code:x.code,type:x.type,value:x.value})));
if(req.method==='POST'&&p==='/api/promo/validate'){const b=await body(req);const pr=db.promos.find(x=>x.code.toUpperCase()===String(b.code||'').trim().toUpperCase()&&x.active);
 if(!pr)return send(res,200,{ok:false,error:'Invalid or inactive code'});
 const sub=+b.subtotal||0,d=pr.type==='percent'?sub*(+pr.value||0)/100:+pr.value;
 return send(res,200,{ok:true,code:pr.code,discount:Math.round(Math.min(d,sub)*100)/100});}
 if(req.method==='GET'&&p.startsWith('/api/order/')){const code=decodeURIComponent(p.split('/')[3]||'');const o=db.orders.find(x=>x.code.toUpperCase()===code.toUpperCase());if(!o)return send(res,404,{error:'Order not found'});
 const {customer,items,subtotal,discount,promo,total,status,at}=o;
 return send(res,200,{code,status,items,customer:{name:customer.name,email:customer.email,...(customer.phone?{phone:customer.phone}:{}),...(customer.address?{address:customer.address}:{})},subtotal,discount,promo,total,at});}
 if(req.method==='POST'&&p==='/api/orders'){const b=await body(req);if(!b.items?.length)return send(res,400,{error:'Cart is empty'});
 if(b.payOnDelivery){if(!b.customer?.phone||!String(b.customer.phone).trim())return send(res,400,{error:'Phone number is required for payment on delivery'});if(!b.customer?.address||!String(b.customer.address).trim())return send(res,400,{error:'Delivery address is required for payment on delivery'})}
     const sub=b.items.reduce((s,i)=>{const pr=db.products.find(x=>x.id===i.id);return s+(pr?effPrice(pr)*i.qty:0)},0);
 let disc=0,promoCode=null;
 if(db.settings.saleActive&&+db.settings.salePercent>0)disc+=sub*(+db.settings.salePercent)/100;
 if(b.promo){const pr=db.promos.find(x=>x.code.toUpperCase()===String(b.promo).trim().toUpperCase()&&x.active);if(pr){disc+=pr.type==='percent'?sub*(+pr.value||0)/100:+pr.value;promoCode=pr.code}}
 disc=Math.min(disc,sub);
     const o={id:id(),code:'TL-'+Math.floor(1000+Math.random()*9000),at:new Date().toISOString(),status:'New',customer:b.customer||{},items:b.items.map(i=>({...i,price:effPrice(db.products.find(x=>x.id===i.id)||{}),name:db.products.find(x=>x.id===i.id)?.name||'Item'})),subtotal:Math.round(sub*100)/100,discount:Math.round(disc*100)/100,promo:promoCode,total:Math.round((sub-disc)*100)/100};
     db.orders.unshift(o);save();
 if(o.customer?.email)sendMail(o.customer.email,`Order ${o.code} received — TWEEDLINE`,`Hi${o.customer.name?' '+o.customer.name.split(' ')[0]:''},\n\nThank you for shopping with TWEEDLINE!\nWe have received your order ${o.code}.\n\nItems:\n${o.items.map(i=>`  • ${i.name} × ${i.qty} — ₦${i.price.toLocaleString('en-NG')}`).join('\n')}\n\nTotal: ₦${o.total.toLocaleString('en-NG')}${o.discount?` (you saved ₦${o.discount.toLocaleString('en-NG')})`:''}\n\nWe will be in touch to confirm your delivery. You can follow your order anytime at ${`http://${req.headers.host}/order/${o.code}`}.\n\nTimeless confidence,\nThe TWEEDLINE team`);
 return send(res,201,o)}
 const pay=pth=>new Promise(r=>{const key=db.settings.paystackKey||process.env.PAYSTACK_SECRET_KEY||'';if(!key)return r({status:false,message:'Paystack secret key not set'});
 const rq=require('https').request({hostname:'api.paystack.co',path:pth,method:'GET',headers:{Authorization:'Bearer '+key}},rs=>{let d='';rs.on('data',c=>d+=c);rs.on('end',()=>{try{r(JSON.parse(d))}catch{r({status:false,message:'Bad Paystack response'})}})});
 rq.on('error',e=>r({status:false,message:e.message}));rq.end()});
 const payPost=data=>new Promise(r=>{const key=db.settings.paystackKey||process.env.PAYSTACK_SECRET_KEY||'';if(!key)return r({status:false,message:'Paystack secret key not set'});
 const body=JSON.stringify(data);const rq=require('https').request({hostname:'api.paystack.co',path:'/transaction/initialize',method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json','Content-Length':Buffer.byteLength(body)}},rs=>{let d='';rs.on('data',c=>d+=c);rs.on('end',()=>{try{r(JSON.parse(d))}catch{r({status:false,message:'Bad Paystack response'})}})});
 rq.on('error',e=>r({status:false,message:e.message}));rq.write(body);rq.end()});
 if(req.method==='POST'&&p==='/api/paystack/init'){const b=await body(req);const o=db.orders.find(x=>x.code===String(b.code||'').trim());
 if(!o)return send(res,404,{error:'Order not found'});if(!+o.total)return send(res,400,{error:'Nothing to pay'});
 const ref=o.code+'-'+crypto.randomBytes(3).toString('hex').toUpperCase();
 const r2=await payPost({email:o.customer.email||'customer@example.com',amount:Math.round(o.total*100),reference:ref,channels:['card','bank','bank_transfer','ussd','apple_pay','qr'],callback_url:`${req.headers['x-forwarded-proto']||'http'}://${req.headers.host}/pay/done`,metadata:{order:o.code}});
 if(!r2.status)return send(res,400,{error:r2.message||'Paystack error'});
 return send(res,200,{authorization_url:r2.data.authorization_url,access_code:r2.data.access_code,reference:r2.data.reference})}
 if(p==='/pay/done'){const ref=String(u.searchParams.get('reference')||'').trim();
 const r2=ref?await pay('/transaction/verify/'+encodeURIComponent(ref)):{status:false};
 const ok=r2.status&&r2.data&&r2.data.status==='success';
 const o=db.orders.find(x=>ref.toUpperCase()===x.code.toUpperCase()||ref.toUpperCase().startsWith(x.code.toUpperCase()+'-'));
 if(o){o.status=ok?'Paid':'Payment failed';o.paystack={reference:ref,status:(r2.data&&r2.data.status)||null,at:new Date().toISOString()};
 if(ok&&!o.stockDeducted){o.stockDeducted=true;o.items.forEach(i=>{const pr=db.products.find(x=>x.id===i.id);if(pr)pr.stock=Math.max(0,pr.stock-i.qty)})}
 save();
 if(o.customer?.email)sendMail(o.customer.email,ok?`Payment received — order ${o.code} confirmed`:`Payment not completed — order ${o.code}`,ok?`Hi${o.customer.name?' '+o.customer.name.split(' ')[0]:''},\n\nGreat news — your payment for order ${o.code} was successful.\nTotal paid: ₦${o.total.toLocaleString('en-NG')}\n\nYour pieces are being prepared and will ship within 2–4 business days.\n\nTimeless confidence,\nThe TWEEDLINE team`:`Hi${o.customer.name?' '+o.customer.name.split(' ')[0]:''},\n\nYour payment for order ${o.code} did not go through. No money has been taken.\n\nYou can try paying again from your order page: http://${req.headers.host}/order/${o.code}\n\nQuestions? Reply to this email or contact us.\n\nThe TWEEDLINE team`)}
 const dest=o?`/thanks.html?code=${encodeURIComponent(o.code)}`:'/?paid=0';
 return send(res,200,`<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="3;url=${dest}"><body style="font-family:Inter,sans-serif;background:#faf6ef;color:#3b2113;display:grid;place-items:center;min-height:90vh;margin:0;text-align:center"><div><h1 style="font-size:1.6rem">${ok?'Payment received':'Payment not completed'}</h1><p>${o?`Order ${o.code} — ${ok?'marked paid':'not marked paid'}. Taking you to your order…`:'No matching order found.'}</p></div></body>`,'text/html')}
   if(req.method==='POST'&&p==='/api/admin/login'){const b=await body(req);const a=db.admins.find(x=>x.email.toLowerCase()===String(b.email||'').trim().toLowerCase());if(a&&hash(b.password||'',a.salt)===a.hash)return send(res,200,{token:token(a.id),adminId:a.id,email:a.email});return send(res,401,{error:'Invalid email or password'})}
   const myId=authed(req);
if(!myId)return send(res,401,{error:'Admin login required'});
if(p==='/api/admins'&&req.method==='GET')return send(res,200,db.admins.map(x=>({id:x.id,email:x.email,createdAt:x.createdAt})));
if(req.method==='POST'&&p==='/api/admins'){const b=await body(req);const email=String(b.email||'').trim().toLowerCase();
if(!email||!b.password||String(b.password).length<6)return send(res,400,{error:'Email and a password of 6+ characters are required'});
if(db.admins.find(x=>x.email.toLowerCase()===email))return send(res,400,{error:'That email is already an admin'});
const salt=crypto.randomBytes(8).toString('hex');const na={id:id(),email,salt,hash:hash(b.password,salt),createdAt:new Date().toISOString()};
db.admins.push(na);save();return send(res,201,{id:na.id,email:na.email})}
const am=p.match(/^\/api\/admins\/([\w-]+)$/);
if(am&&(req.method==='PUT'||req.method==='DELETE')){const i=db.admins.findIndex(x=>x.id===am[1]);if(i<0)return send(res,404,{error:'Admin not found'});
if(req.method==='DELETE'){if(db.admins.length<=1)return send(res,400,{error:'Cannot remove the last admin'});db.admins.splice(i,1);save();return send(res,200,{ok:true})}
const b=await body(req);
if(b.password){if(String(b.password).length<6)return send(res,400,{error:'Password must be 6+ characters'});db.admins[i].salt=crypto.randomBytes(8).toString('hex');db.admins[i].hash=hash(b.password,db.admins[i].salt)}
if(b.email){const e2=String(b.email).trim().toLowerCase();if(db.admins.some((x,j)=>j!==i&&x.email.toLowerCase()===e2))return send(res,400,{error:'Email already in use'});db.admins[i].email=e2}
save();return send(res,200,{ok:true})}
   if(p==='/api/admin/data')return send(res,200,db);
   if(req.method==='POST'&&p==='/api/products'){const b=await body(req);const pr={...b,id:id(),price:+b.price||0,compareAt:+b.compareAt||0,stock:+b.stock||0,sizes:Array.isArray(b.sizes)?b.sizes:String(b.sizes||'').split(',').map(s=>s.trim()).filter(Boolean)};db.products.unshift(pr);save();return send(res,201,pr)}
   const m=p.match(/^\/api\/products\/([\w-]+)$/);
   if(m&&(req.method==='PUT'||req.method==='DELETE')){const i=db.products.findIndex(x=>x.id===m[1]);if(i<0)return send(res,404,{error:'Not found'});
     if(req.method==='DELETE'){db.products.splice(i,1);save();return send(res,200,{ok:true})}
     const b=await body(req);db.products[i]={...db.products[i],...b,price:+b.price||0,compareAt:+b.compareAt||0,stock:+b.stock||0,sizes:Array.isArray(b.sizes)?b.sizes:String(b.sizes||'').split(',').map(s=>s.trim()).filter(Boolean)};save();return send(res,200,db.products[i])}
   const mo=p.match(/^\/api\/orders\/([\w-]+)$/);
   if(mo&&(req.method==='PATCH'||req.method==='DELETE')){const i=db.orders.findIndex(x=>x.id===mo[1]);if(i<0)return send(res,404,{error:'Not found'});
     if(req.method==='DELETE'){db.orders.splice(i,1);save();return send(res,200,{ok:true})}
     const b=await body(req);db.orders[i]={...db.orders[i],status:b.status||db.orders[i].status};save();return send(res,200,db.orders[i])}
   if(req.method==='PUT'&&p==='/api/settings'){const b=await body(req);db.settings={...db.settings,...b};save();return send(res,200,db.settings)}
 if(req.method==='POST'&&p==='/api/upload'){const b=await body(req);const m=/^data:image\/(jpeg|png|webp);base64,(.+)$/.exec(b.data||'');
 if(!m)return send(res,400,{error:'Invalid image data'});
 const dir=path.join(PUB,'img','uploads');fs.mkdirSync(dir,{recursive:true});
 const name=id()+'.jpg';fs.writeFileSync(path.join(dir,name),Buffer.from(m[2],'base64'));
 return send(res,201,{url:'/img/uploads/'+name})}
 if(req.method==='POST'&&p==='/api/promos'){const b=await body(req);const pr={id:id(),code:String(b.code||'').trim().toUpperCase(),type:b.type==='fixed'?'fixed':'percent',value:+b.value||0,active:b.active!==false,at:new Date().toISOString()};
 if(!pr.code||pr.value<=0)return send(res,400,{error:'Code and a value above 0 are required'});
 if(db.promos.find(x=>x.code===pr.code))return send(res,400,{error:'Code already exists'});
 db.promos.push(pr);save();return send(res,201,pr)}
 const mp=p.match(/^\/api\/promos\/([\w-]+)$/);
 if(mp&&(req.method==='PUT'||req.method==='DELETE')){const i=db.promos.findIndex(x=>x.id===mp[1]);if(i<0)return send(res,404,{error:'Not found'});
 if(req.method==='DELETE'){db.promos.splice(i,1);save();return send(res,200,{ok:true})}
 const b=await body(req);db.promos[i]={...db.promos[i],...b,code:String(b.code??db.promos[i].code).trim().toUpperCase(),value:+b.value||0,active:b.active!==false};save();return send(res,200,db.promos[i])}
   if(req.method==='DELETE'){const m2=p.match(/^\/api\/subscribers\/([\w-]+)$/);if(m2){db.subscribers=db.subscribers.filter(s=>s.id!==m2[1]);save();return send(res,200,{ok:true})}}
   return send(res,404,{error:'Not found'});
  }
  let f=p==='/'?'index.html':p.replace(/^\//,'');
  if(f==='admin')f='admin.html';
 if(/^order\//.test(f)&&!path.extname(f))f='order.html';
  const fp=path.join(PUB,f);
  if(!fp.startsWith(PUB)||!fs.existsSync(fp)||fs.statSync(fp).isDirectory())return send(res,404,'Not found','text/plain');
  send(res,200,fs.readFileSync(fp),MIME[path.extname(fp)]||'application/octet-stream');
 }catch(e){console.error(e);send(res,500,{error:'Server error'})}
};
http.createServer(handler).listen(3001,'0.0.0.0',()=>console.log(`TWEEDLINE live on http://localhost:3001 admin: /admin`));
try{const https=require('https'),cp=path.join(ROOT,'certs');
if(fs.existsSync(path.join(cp,'cert.pem'))&&fs.existsSync(path.join(cp,'key.pem'))){https.createServer({cert:fs.readFileSync(path.join(cp,'cert.pem')),key:fs.readFileSync(path.join(cp,'key.pem'))},handler).listen(3000,'0.0.0.0',()=>console.log(`TWEEDLINE HTTPS on https://localhost:3000 (secure context for phone tilt sensors)`))}
}catch(e){console.warn('TLS disabled:',e.message)}
