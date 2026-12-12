// ===== اگه سرور Cloudflare برات باز نشد، اینو عوض کن =====
const BASE='https://speed.cloudflare.com';
const S={
 offline:{t:'قطع شده',i:'w0',c:'#ff4d6d'},
 weak:{t:'ضعیف',i:'w1',c:'#ffb347'},
 ok:{t:'متوسط',i:'w2',c:'#5ec8ff'},
 great:{t:'عالی',i:'w3',c:'#4dffc3'}};
const $=id=>document.getElementById(id);
const ico=(i,c='')=>`<svg class="ic ${c}"><use href="#i-${i}"/></svg>`;
const st={ping:null,jit:null,dl:null,ul:null,cur:null,last:{},busy:false,hist:[],target:null};


/* زبان / Language */
const T={
 fa:{go:'شروع تست سرعت',dice:'عکس دیگه',gtitle:'عکس‌های هر وضعیت',add:'افزودن عکس',
  hint:'برای هر وضعیت چند تا عکس بذار؛ هر بار که وضعیت عوض بشه یا تست تموم بشه یکی از اونا رندوم نشون داده می‌شه. عکس‌ها فقط توی مرورگر خودت ذخیره می‌شن.',
  s_offline:'قطع شده',s_weak:'ضعیف',s_ok:'متوسط',s_great:'عالی',
  ph_start:'برای شروع دکمه رو بزن',ph_ping:'در حال تست Ping ...',ph_dl:'در حال تست Download ...',ph_ul:'در حال تست Upload ...',ph_done:'تست تموم شد',ph_fail:'ارتباط برقرار نشد',
  err:'اینترنت وصله ولی سرور تست جواب نداد (BASE بالای کد رو عوض کن)',auto_on:'خودکار: روشن',auto_off:'خودکار: خاموش',lang:'EN'},
 en:{go:'Start speed test',dice:'Another image',gtitle:'Images for each status',add:'Add images',
  hint:'Add a few images for each status. Whenever the status changes or a test finishes, one of them is shown at random. Images are stored only in your browser.',
  s_offline:'Offline',s_weak:'Weak',s_ok:'Okay',s_great:'Excellent',
  ph_start:'Press the button to start',ph_ping:'Testing Ping ...',ph_dl:'Testing Download ...',ph_ul:'Testing Upload ...',ph_done:'Test complete',ph_fail:'Could not connect',
  err:'You are online but the test server did not respond (change BASE at the top of the code)',auto_on:'Auto: ON',auto_off:'Auto: OFF',lang:'فا'}};
let lang='fa';try{lang=localStorage.getItem('ns-lang')==='en'?'en':'fa'}catch{}
const tr=k=>T[lang][k];
function setPh(k){st.phK=k;$('ph').textContent=tr(k)}
function setErr(on){st.errOn=on;$('err').textContent=on?tr('err'):''}
function autoTxt(){$('autot').textContent=tr(auto?'auto_on':'auto_off')}
function applyLang(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';
 document.querySelectorAll('[data-i]').forEach(e=>e.textContent=tr(e.dataset.i));
 $('langt').textContent=tr('lang');setPh(st.phK||'ph_start');setErr(!!st.errOn);autoTxt();gals();if(st.cur)show(st.cur,false)}

/* آسمان: ستاره + گلبرگ */
(()=>{const sky=$('sky');
 for(let i=0;i<55;i++){const s=document.createElement('i');s.className='star';
  s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*70}%;animation-delay:${-Math.random()*3}s;transform:scale(${.5+Math.random()})`;sky.appendChild(s)}
 for(let i=0;i<16;i++){const p=document.createElement('i');p.className='petal';
  p.style.cssText=`left:${Math.random()*100}%;animation-duration:${9+Math.random()*10}s;animation-delay:${-Math.random()*14}s;transform:scale(${.6+Math.random()*.8})`;sky.appendChild(p)}})();

/* IndexedDB */
const imgs={offline:[],weak:[],ok:[],great:[]};
const dbp=new Promise(ok=>{try{const r=indexedDB.open('netstatus',1);
 r.onupgradeneeded=()=>r.result.createObjectStore('imgs',{keyPath:'id',autoIncrement:true});
 r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)}catch{ok(null)}});
const store=async m=>{const d=await dbp;return d?d.transaction('imgs',m).objectStore('imgs'):null};
const rq=r=>new Promise(res=>{r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)});
let memId=0;
async function loadAll(){const s=await store('readonly');if(!s)return;const all=await rq(s.getAll())||[];
 all.forEach(o=>imgs[o.s]?.push({id:o.id,url:URL.createObjectURL(o.blob)}))}
async function addImg(k,blob){const s=await store('readwrite');let id=++memId+1e9;
 if(s)id=await rq(s.add({s:k,blob}));imgs[k].push({id,url:URL.createObjectURL(blob)})}
async function delImg(k,id){const s=await store('readwrite');if(s)await rq(s.delete(id));
 imgs[k]=imgs[k].filter(o=>o.id!==id)}
function shrink(f){return new Promise(res=>{if(f.type==='image/gif')return res(f);
 const i=new Image();i.onload=()=>{const m=900,sc=Math.min(1,m/Math.max(i.width,i.height));
 const c=document.createElement('canvas');c.width=i.width*sc;c.height=i.height*sc;
 c.getContext('2d').drawImage(i,0,0,c.width,c.height);c.toBlob(b=>res(b||f),'image/jpeg',.86)};
 i.onerror=()=>res(f);i.src=URL.createObjectURL(f)})}

/* نمایش وضعیت */
function show(k,force){
 const changed=st.cur!==k;st.cur=k;
 document.body.dataset.s=k;$('st').textContent=tr('s_'+k);
 $('bi').setAttribute('href','#i-'+S[k].i);
 if(!changed&&!force)return;
 const list=imgs[k],p=$('pic');p.querySelector('img,.big')?.remove();
 let el;
 if(list.length){let o;do{o=list[Math.random()*list.length|0]}while(list.length>1&&o.id===st.last[k]);
  st.last[k]=o.id;el=document.createElement('img');el.src=o.url}
 else{el=document.createElement('div');el.className='big';el.innerHTML=ico(S[k].i)}
 p.prepend(el);
}
function classify(){
 if(!navigator.onLine||st.ping==null)return'offline';
 if(st.dl==null)return st.ping<80?'great':st.ping<180?'ok':'weak';
 if(st.dl>=20&&st.ping<90)return'great';
 if(st.dl>=5&&st.ping<220)return'ok';
 return'weak';
}
function gauge(v){$('gn').textContent=v.toFixed(v<10?1:0);
 const p=Math.min(1,Math.sqrt(v/100));$('fg').style.strokeDasharray=`${p*424.1} 565.5`}
function spark(){const h=st.hist.slice(-30);if(h.length<2){$('pl').setAttribute('points','');return}
 const mx=Math.max(...h,50);$('pl').setAttribute('points',h.map((v,i)=>`${i*300/29},${58-v/mx*54}`).join(' '))}

/* تست‌ها */
const PING_TARGETS=[BASE+'/__down?bytes=0','https://www.gstatic.com/generate_204','https://1.1.1.1/cdn-cgi/trace','https://www.cloudflare.com/cdn-cgi/trace'];
async function ping1(u){const t=performance.now(),ac=new AbortController(),to=setTimeout(()=>ac.abort(),4000);
 try{await fetch(u+(u.includes('?')?'&':'?')+'r='+Math.random(),{cache:'no-store',mode:'no-cors',signal:ac.signal});return performance.now()-t}
 catch{return null}finally{clearTimeout(to)}}
async function pingTest(n=10){let best=null;
 for(const u of PING_TARGETS){await ping1(u);const a=[];
  for(let i=0;i<3;i++){const v=await ping1(u);if(v!=null)a.push(v)}
  if(a.length){const m=Math.min(...a);if(!best||m<best.m)best={u,m}}}
 if(!best)return null;st.target=best.u;
 try{$('tg').textContent=new URL(best.u).hostname}catch{}
 const a=[];for(let i=0;i<n;i++){const v=await ping1(best.u);if(v!=null)a.push(v)}
 if(!a.length)return best.m;
 st.jit=a.length>1?a.slice(1).reduce((q,v,i)=>q+Math.abs(v-a[i]),0)/(a.length-1):0;
 const s=[...a].sort((x,y)=>x-y).slice(0,Math.max(1,Math.ceil(a.length/3)));
 return s.reduce((q,v)=>q+v,0)/s.length}
async function quick(){const u=st.target||PING_TARGETS[0];
 const a=[await ping1(u),await ping1(u)].filter(x=>x!=null);return a.length?Math.min(...a):null}
async function dlTest(on){const ac=new AbortController(),to=setTimeout(()=>ac.abort(),8000);
 let got=0,t0=0;
 try{const r=await fetch(BASE+'/__down?bytes=40000000&r='+Math.random(),{cache:'no-store',signal:ac.signal});
  const rd=r.body.getReader();
  for(;;){const{done,value}=await rd.read();if(done)break;
   if(!t0){t0=performance.now();continue}
   got+=value.length;const s=(performance.now()-t0)/1000;if(s>.2)on(got*8/1e6/s)}}catch{}
 clearTimeout(to);if(!t0||!got)return null;return got*8/1e6/((performance.now()-t0)/1000)}
function ulTest(on){return new Promise(res=>{const x=new XMLHttpRequest();let t0=0,last=null;
 x.open('POST',BASE+'/__up');
 x.upload.onloadstart=()=>t0=performance.now();
 x.upload.onprogress=e=>{const s=(performance.now()-t0)/1000;if(s>.3){last=e.loaded*8/1e6/s;on(last)}};
 const fin=()=>res(last);x.onload=fin;x.onerror=fin;x.onabort=fin;
 setTimeout(()=>x.abort(),8000);x.send(new Uint8Array(10e6))})}
function fill(){$('tp').textContent=st.ping==null?'--':Math.round(st.ping);
 $('tj').textContent=st.jit==null?'--':Math.round(st.jit);
 $('td').textContent=st.dl==null?'--':st.dl.toFixed(1);
 $('tu').textContent=st.ul==null?'--':st.ul.toFixed(1)}

async function run(){
 if(st.busy)return;st.busy=true;document.body.classList.add('busy');$('go').disabled=true;setErr(false);
 setPh('ph_ping');gauge(0);
 st.ping=await pingTest();fill();
 if(st.ping==null){st.dl=st.ul=null;setPh('ph_fail');
  setErr(navigator.onLine);
  show('offline',true);st.busy=false;document.body.classList.remove('busy');$('go').disabled=false;return}
 st.hist.push(st.ping);spark();
 $('gl').textContent='Mbps ↓';setPh('ph_dl');
 st.dl=await dlTest(v=>{gauge(v);$('td').textContent=v.toFixed(1)});fill();if(st.dl!=null)gauge(st.dl);
 $('gl').textContent='Mbps ↑';setPh('ph_ul');gauge(0);
 st.ul=await ulTest(v=>{gauge(v);$('tu').textContent=v.toFixed(1)});fill();if(st.ul!=null)gauge(st.ul);
 setPh('ph_done');$('gl').textContent='Mbps';
 show(classify(),true);st.busy=false;document.body.classList.remove('busy');$('go').disabled=false;
}

/* Ping زنده */
let auto=true;
async function tick(){if(st.busy||!auto)return;
 if(!navigator.onLine){st.ping=null;fill();show('offline');return}
 const v=await quick();if(st.busy)return;st.ping=v;
 if(v!=null){st.hist.push(v);spark()}fill();show(classify())}
setInterval(tick,5000);
$('auto').onclick=()=>{auto=!auto;autoTxt()};
$('lang').onclick=()=>{lang=lang==='fa'?'en':'fa';try{localStorage.setItem('ns-lang',lang)}catch{};applyLang()};
addEventListener('online',tick);addEventListener('offline',()=>{st.ping=null;fill();show('offline')});
const cn=navigator.connection;if(cn){$('tt').textContent=(cn.effectiveType||'--').toUpperCase()}

/* گالری */
function gals(){$('gals').innerHTML=Object.keys(S).map(k=>`
 <div class="card gal" style="--k:${S[k].c}" data-k="${k}">
  <h3><span>${ico(S[k].i)}${tr('s_'+k)}</span><em>${imgs[k].length}</em></h3>
  <label class="up">${ico('plus')}${tr('add')}<input type="file" accept="image/*" multiple></label>
  <div class="th">${imgs[k].map(o=>`<div><img src="${o.url}" alt=""><button data-id="${o.id}" aria-label="delete">${ico('x')}</button></div>`).join('')}</div>
 </div>`).join('')}
async function addFiles(k,files){for(const f of files){if(f.type.startsWith('image/'))await addImg(k,await shrink(f))}
 gals();if(st.cur===k)show(k,true)}
$('gals').addEventListener('change',e=>{if(e.target.type==='file'){addFiles(e.target.closest('.gal').dataset.k,e.target.files);e.target.value=''}});
$('gals').addEventListener('click',async e=>{const b=e.target.closest('button[data-id]');if(!b)return;
 const k=b.closest('.gal').dataset.k;await delImg(k,+b.dataset.id);gals();if(st.cur===k)show(k,true)});
$('gals').addEventListener('dragover',e=>e.preventDefault());
$('gals').addEventListener('drop',e=>{const g=e.target.closest('.gal');if(!g)return;e.preventDefault();addFiles(g.dataset.k,e.dataTransfer.files)});

$('go').onclick=run;$('dice').onclick=()=>show(st.cur||'ok',true);
applyLang();
loadAll().then(()=>{gals();show(navigator.onLine?'ok':'offline',true);tick()});
