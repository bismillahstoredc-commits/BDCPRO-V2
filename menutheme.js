'use strict';
/* ========== বাম মেনু প্যানেলের রং কাস্টমাইজ (শুধু মেনু প্যানেল বদলায়, বাকি অ্যাপ নয়) ==========
   সেটিংসের একদম ওপরে "🎨 মেনু প্যানেলের রং" কার্ড; পছন্দ এই ডিভাইসের ব্রাউজারে সেভ থাকে */
(function(){
  const KEY='bdcpro_menu_theme';
  const PRESETS=[
    ['ডিফল্ট (সাদা)',null],
    ['আকাশি',{bg:'#eaf3ff',tx:'#12295c',ac:'#cfe2ff'}],
    ['সবুজ',{bg:'#e8f7ee',tx:'#0f3d24',ac:'#c4ebd3'}],
    ['ক্রিম/সোনালি',{bg:'#fff6dd',tx:'#4a3200',ac:'#ffe7a3'}],
    ['গোলাপি',{bg:'#ffeef3',tx:'#5a1030',ac:'#ffd0df'}],
    ['গাঢ় নীল',{bg:'#14213d',tx:'#f1f5ff',ac:'#2b4278'}],
    ['কালো',{bg:'#181a1f',tx:'#f2f2f2',ac:'#33363f'}],
    ['মেরুন',{bg:'#5b1220',tx:'#fff1f3',ac:'#8a2236'}],
    ['গাঢ় সবুজ',{bg:'#0f3d2e',tx:'#eafff4',ac:'#1d6a4f'}]
  ];
  const load=()=>{try{const o=JSON.parse(localStorage.getItem(KEY)||'null');return o&&o.bg?o:null}catch(e){return null}};
  const save=o=>{try{o?localStorage.setItem(KEY,JSON.stringify(o)):localStorage.removeItem(KEY)}catch(e){}};
  function apply(t){
    let st=document.getElementById('mtheme');
    if(!t){if(st)st.remove();return}
    if(!st){st=document.createElement('style');st.id='mtheme';document.head.appendChild(st)}
    st.textContent=`#drawer{background:${t.bg}!important;border-right-color:${t.ac}!important}
#drawer .dh{background:${t.ac}!important}
#drawer .dh b,#drawer .dh small,#drawer .mi:not(.bizrib),#drawer .mi:not(.bizrib) *,#drawer .bizrib small,#drawer .ms{color:${t.tx}!important}
#drawer .dh small,#drawer .ms{opacity:.75}
#drawer .mi.on:not(.bizrib){background:${t.ac}!important;border-left-color:${t.tx}!important}
#drawer .mi:not(.bizrib):active{background:${t.ac}!important}`;
  }
  apply(load());
  const same=(a,b)=>(!a&&!b)||(a&&b&&a.bg===b.bg&&a.tx===b.tx&&a.ac===b.ac);
  function card(){
    const cur=load()||{bg:'#ffffff',tx:'#1f1b2e',ac:'#ede4ff'};
    return `<div class="card" id="mtcard"><h3>🎨 মেনু প্যানেলের রং</h3>
<small style="color:var(--m)">শুধু বাম পাশের মেনু প্যানেলের রং বদলাবে। এই কম্পিউটার/ফোনে সেভ থাকবে।</small>
<div class="row" style="gap:8px;flex-wrap:wrap;margin:10px 0">${PRESETS.map(([n,t],i)=>{const c=t||{bg:'#ffffff',tx:'#1f1b2e',ac:'#ede4ff'};
 return `<button type="button" class="btn o s" data-mt="${i}" style="background:${c.bg};color:${c.tx};border:2px solid ${same(load(),t)?'#16a34a':c.ac}">${n}</button>`}).join('')}</div>
<div class="grid g2"><div class="f"><label>মেনুর ব্যাকগ্রাউন্ড</label><input type="color" id="mt_bg" value="${cur.bg}" style="height:42px;padding:2px"></div>
<div class="f"><label>লেখার রং</label><input type="color" id="mt_tx" value="${cur.tx}" style="height:42px;padding:2px"></div>
<div class="f"><label>চালু মেনু / উপরের অংশের রং</label><input type="color" id="mt_ac" value="${cur.ac}" style="height:42px;padding:2px"></div></div>
<button type="button" class="btn o s" id="mt_reset">↺ আগের রঙে ফিরুন</button></div>`;
  }
  function mount(){
    const m=document.getElementById('main');if(!m)return;
    m.insertAdjacentHTML('afterbegin',card());
    const card_=document.getElementById('mtcard');
    card_.onclick=e=>{const b=e.target.closest('[data-mt]');if(!b)return;const t=PRESETS[+b.dataset.mt][1];save(t);apply(t);card_.outerHTML=card();mountHandlers()};
    mountHandlers();
  }
  function mountHandlers(){
    const g=id=>document.getElementById(id);
    const ch=()=>{const t={bg:g('mt_bg').value,tx:g('mt_tx').value,ac:g('mt_ac').value};save(t);apply(t)};
    ['mt_bg','mt_tx','mt_ac'].forEach(id=>{g(id).oninput=ch});
    g('mt_reset').onclick=()=>{save(null);apply(null);const c=g('mtcard');c.outerHTML=card();mountHandlers();mtRebind()};
    mtRebind();
  }
  function mtRebind(){const c=document.getElementById('mtcard');if(!c)return;c.onclick=e=>{const b=e.target.closest('[data-mt]');if(!b)return;const t=PRESETS[+b.dataset.mt][1];save(t);apply(t);c.outerHTML=card();mountHandlers()}}
  const orig=SCR.settings;
  SCR.settings=function(){const r=orig.apply(this,arguments);mount();return r};
})();
