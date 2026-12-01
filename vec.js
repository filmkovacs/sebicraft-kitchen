// SebiCraft Kitchen – világonként saját rajzstílus (vektoros ikonok és jelenetek)
// Kocka = pixel, Varázs = mesekönyves, Roller = lapos modern, E-motor = sportos, Gép = neon vonalrajz
(function(){
const A=window.ART;const {spr,S,IC}=A;
// Ikonszínek világonként: i1 fő kitöltés, i2 másodlagos, is körvonal, w vonalvastagság, h szív
const PAL={
 wizard:{i1:'#e9b949',i2:'#8e5cd9',is:'#2a1b3d',w:1.4,h:'#d6336c'},
 scooter:{i1:'#0a84ff',i2:'#c6ff00',is:'#101418',w:1.3,h:'#ff3b5c'},
 motor:{i1:'#ff6b00',i2:'#ffd23f',is:'#1a1a1a',w:2,h:'#e5383b'},
 pc:{i1:'none',i2:'none',is:'#39ff7a',w:1.4,h:'none'}};
// Alakzatok 24×24-es rácson. {A}=fő szín, {B}=másodlagos, {N}=csak vonal, {K}=sötét kitöltés, {H}=szív
const V={
pasta:'<path {B} d="M3 11h18a9 8 0 0 1-18 0z"/><path {N} d="M6.5 11c0-3 2-3 2-6M11 11c0-3 2-3 2-6M15.5 11c0-3 2-3 2-6"/><circle {A} cx="12" cy="9" r="2.2"/>',
csirke:'<ellipse {A} cx="14.5" cy="9.5" rx="6.5" ry="5" transform="rotate(-40 14.5 9.5)"/><path {N} d="M10 14l-5 5"/><circle {B} cx="4" cy="18" r="1.8"/><circle {B} cx="6" cy="20" r="1.8"/>',
street:'<path {A} d="M4 11a8 6 0 0 1 16 0z"/><rect {B} x="3" y="12" width="18" height="2.5" rx="1.2"/><rect {K} x="3.5" y="15" width="17" height="3" rx="1.5"/><path {A} d="M4 19h16v.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/>',
reggeli:'<ellipse {A} cx="12" cy="18" rx="9" ry="3"/><ellipse {A} cx="12" cy="14.5" rx="9" ry="3"/><ellipse {A} cx="12" cy="11" rx="9" ry="3"/><rect {B} x="10" y="6.5" width="4" height="3" rx=".7"/>',
suti:'<path {A} d="M5 12h14l-2 9H7z"/><path {N} d="M9 12l.7 9M12 12v9M15 12l-.7 9"/><path {B} d="M4 12a8 7 0 0 1 16 0z"/><circle {H} cx="12" cy="4.5" r="1.7"/>',
fozelek:'<path {N} d="M9 7c-1-1.5 1-2.5 0-4M15 7c-1-1.5 1-2.5 0-4"/><path {A} d="M4 10h16v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z"/><path {N} d="M1.5 11.5H4M20 11.5h2.5"/><path {B} d="M4 10h16v2.5H4z"/>',
vilag:'<circle {A} cx="12" cy="12" r="9"/><path {B} d="M7 6c2 1 3 3 2 5s-3 2-3 5M15 4c-1 2 0 4 2 5s3 3 2 6"/><path {N} d="M3 12h18M12 3c3.5 3 3.5 15 0 18M12 3c-3.5 3-3.5 15 0 18"/>',
sajat:'<path {A} d="M7 14a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17.5 6 4 4 0 0 1 17 14z"/><rect {B} x="7" y="14" width="10" height="5.5" rx="1"/>',
home:'<path {A} d="M3 11l9-8 9 8v10H3z"/><rect {B} x="10" y="14" width="4" height="7"/>',
recipes:'<path {A} d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z"/><path {B} d="M20 4h-5a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5z"/>',
list:'<rect {A} x="5" y="3" width="14" height="18" rx="2"/><rect {B} x="9" y="1.8" width="6" height="3" rx="1"/><path {N} d="M8 9h8M8 13h8M8 17h5"/>',
heart:'<path {H} d="M12 20.5s-8-5-8-11a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 8 2.8c0 6-8 11-8 11z"/>',
hearto:'<path {N} d="M12 20.5s-8-5-8-11a4.5 4.5 0 0 1 8-2.8 4.5 4.5 0 0 1 8 2.8c0 6-8 11-8 11z"/>',
clock:'<circle {A} cx="12" cy="12" r="9"/><path {N} d="M12 7v5l3.5 2"/>',
oven:'<rect {A} x="3" y="3" width="18" height="18" rx="2"/><rect {B} x="6" y="9" width="12" height="9" rx="1"/><circle {K} cx="7" cy="6" r="1"/><circle {K} cx="11" cy="6" r="1"/><path {N} d="M9 15c1-2 2 0 3-2s2 0 3-2"/>',
nooven:'<rect {B} x="3" y="3" width="18" height="18" rx="2"/><path {N} d="M5 19L19 5"/>',
lock:'<path {N} d="M8 11V8a4 4 0 0 1 8 0v3"/><rect {A} x="5" y="11" width="14" height="10" rx="2"/><circle {K} cx="12" cy="16" r="1.5"/>',
dice:'<rect {A} x="3" y="3" width="18" height="18" rx="4"/><circle {K} cx="8" cy="8" r="1.6"/><circle {K} cx="16" cy="8" r="1.6"/><circle {K} cx="12" cy="12" r="1.6"/><circle {K} cx="8" cy="16" r="1.6"/><circle {K} cx="16" cy="16" r="1.6"/>',
star:'<path {A} d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z"/>',
plus:'<circle {B} cx="12" cy="12" r="9"/><path {N} d="M12 7v10M7 12h10"/>',
trophy:'<path {N} d="M7 6H3.5a3.5 3.5 0 0 0 4 4M17 6h3.5a3.5 3.5 0 0 1-4 4"/><path {A} d="M7 3h10v5a5 5 0 0 1-10 0z"/><path {A} d="M10 13h4v4h-4z"/><rect {B} x="7" y="17" width="10" height="4" rx="1"/>',
wand:'<path {N} d="M4 20L14 10"/><path {A} d="M17 2l1.2 2.8L21 6l-2.8 1.2L17 10l-1.2-2.8L13 6l2.8-1.2z"/><circle {B} cx="7" cy="7" r="1.2"/><circle {B} cx="20" cy="14" r="1"/>',
search:'<circle {B} cx="10" cy="10" r="6.5"/><path {N} d="M15 15l6 6"/>',
block:'<path {B} d="M12 2l9 5v10l-9 5-9-5V7z"/><path {A} d="M12 2l9 5-9 5-9-5z"/><path {N} d="M12 12v10"/>',
hat:'<path {B} d="M12 2l6 15H6z"/><ellipse {B} cx="12" cy="17.5" rx="10" ry="3"/><path {A} d="M11 8l1-2 1 2 2 .3-1.5 1.4.4 2L12 10.8l-1.9.9.4-2L9 8.3z"/>',
scoot:'<path {N} d="M16 4h3M17.5 4l1.5 13"/><rect {A} x="4" y="15.5" width="15" height="2.5" rx="1.2"/><circle {K} cx="6" cy="19.5" r="2.3"/><circle {K} cx="18.5" cy="19.5" r="2.3"/>',
bolt:'<path {A} d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
lap:'<rect {A} x="4" y="4" width="16" height="11" rx="1.5"/><rect {B} x="6" y="6" width="12" height="7"/><path {K} d="M2 17h20l-1.5 3h-17z"/>'};
// pixeles megfelelők a Kocka világhoz
const PIX={pasta:IC.pasta,csirke:IC.csirke,street:IC.street,reggeli:IC.reggeli,suti:IC.suti,fozelek:IC.fozelek,vilag:IC.vilag,sajat:IC.sajat,
 home:S.BLOCK,recipes:IC.pasta,list:S.LIST,heart:S.HEART,hearto:S.HEARTO,clock:S.CLOCK,oven:S.OVEN,nooven:S.NOOVEN,lock:S.LOCK,dice:S.DICE,star:S.STAR,plus:S.PLUS,trophy:S.TROPHY,wand:S.WAND,
 search:["..KKK",".K...K","K.....K","K.....K","K.....K",".K...K","..KKKK","......KK",".......KK"],block:S.BLOCK,hat:S.HAT,scoot:S.SCOOT,bolt:S.BOLT,lap:S.LAP};
function attrs(p){const st=`stroke="${p.is}" stroke-width="${p.w}" stroke-linejoin="round" stroke-linecap="round"`;
 return {A:`fill="${p.i1}" ${st}`,B:`fill="${p.i2}" ${st}`,N:`fill="none" ${st}`,K:`fill="${p.i1==='none'?'none':p.is}" ${st}`,H:`fill="${p.h}" ${st}`}}
function ic(name,px,skin){skin=skin||document.body.dataset.skin||'block';const size=Math.round(px*8);
 if(skin==='block'||!PAL[skin]){const sp=PIX[name]||S.BLOCK;return spr(sp,px)}
 const at=attrs(PAL[skin]);const body=(V[name]||V.block).replace(/\{([ABNKH])\}/g,(m,k)=>at[k]);
 const glow=skin==='pc'?' style="filter:drop-shadow(0 0 2px #39ff7a)"':'';
 return `<svg class="vi" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"${glow}>${body}</svg>`}

// ---------- Figurák ----------
const WIZFIG=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">
<ellipse cx="50" cy="128" rx="34" ry="5" fill="#000" opacity=".25"/>
<path d="M28 128 L44 62 H56 L72 128 Z" fill="#6a3fb5"/><path d="M50 62 L56 62 L72 128 H56Z" fill="#5a2fa0"/>
<path d="M36 100 Q50 108 64 100" stroke="#e9b949" stroke-width="3" fill="none"/>
<circle cx="50" cy="50" r="13" fill="#f2c19b"/><circle cx="45" cy="49" r="1.8" fill="#2a1b3d"/><circle cx="55" cy="49" r="1.8" fill="#2a1b3d"/><path d="M45 56 Q50 60 55 56" stroke="#2a1b3d" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M30 42 Q50 36 70 42 Q60 30 54 6 Q52 2 48 6 Q42 26 30 42Z" fill="#5a2fa0"/><ellipse cx="50" cy="42" rx="24" ry="5" fill="#4a2a7a"/>
<path d="M50 18l1.5 3.2 3.5.5-2.5 2.4.6 3.4-3.1-1.6-3.1 1.6.6-3.4-2.5-2.4 3.5-.5z" fill="#e9b949"/>
<path d="M66 82 L96 58" stroke="#6b4423" stroke-width="5" stroke-linecap="round"/><path d="M62 86 Q66 76 72 78" stroke="#6a3fb5" stroke-width="9" stroke-linecap="round" fill="none"/>
<path d="M100 54 l3 -9 3 9 9 3 -9 3 -3 9 -3 -9 -9 -3z" fill="#ffe680"/></g>`;
const RIDERFIG=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">
<ellipse cx="60" cy="118" rx="46" ry="4" fill="#000" opacity=".15"/>
<path d="M-30 70h36M-40 86h40M-26 102h30" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>
<path d="M98 30 L106 104" stroke="#3b4a5a" stroke-width="5" stroke-linecap="round"/><path d="M92 30h16" stroke="#101418" stroke-width="5" stroke-linecap="round"/>
<rect x="18" y="100" width="88" height="8" rx="4" fill="#3b4a5a"/>
<circle cx="26" cy="112" r="10" fill="#101418"/><circle cx="26" cy="112" r="4" fill="#c6ff00"/><circle cx="102" cy="112" r="10" fill="#101418"/><circle cx="102" cy="112" r="4" fill="#c6ff00"/>
<path d="M48 64 L42 100 M62 64 L66 100" stroke="#27306b" stroke-width="10" stroke-linecap="round"/>
<rect x="38" y="30" width="30" height="38" rx="12" fill="#0a84ff"/><path d="M62 40 Q82 38 96 32" stroke="#0a84ff" stroke-width="8" stroke-linecap="round" fill="none"/>
<circle cx="56" cy="18" r="13" fill="#f2c19b"/><path d="M42 16 a14 14 0 0 1 28 0 z" fill="#c6ff00"/><rect x="40" y="14" width="32" height="4" rx="2" fill="#101418"/>
<circle cx="62" cy="21" r="1.8" fill="#101418"/><path d="M58 27 Q62 29 66 26" stroke="#101418" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
const MOTOFIG=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">
<ellipse cx="70" cy="122" rx="62" ry="5" fill="#000" opacity=".2"/>
<path d="M-40 66h40M-52 84h46M-34 102h30" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>
<circle cx="28" cy="104" r="20" fill="#1a1a1a"/><circle cx="28" cy="104" r="9" fill="#9aa3ad"/><circle cx="116" cy="104" r="20" fill="#1a1a1a"/><circle cx="116" cy="104" r="9" fill="#9aa3ad"/>
<path d="M20 96 Q40 70 70 72 L100 68 Q118 66 124 84 L112 96 Z" fill="#ff6b00"/><path d="M60 74 L112 70 L118 84 L64 90Z" fill="#1a1a1a" opacity=".85"/>
<path d="M88 74 l-8 12 h7 l-3 9 10 -13 h-7 l3 -8z" fill="#ffd23f"/>
<path d="M104 68 L120 50" stroke="#1a1a1a" stroke-width="5" stroke-linecap="round"/>
<path d="M52 70 Q56 42 80 36 L96 52" stroke="#1a1a1a" stroke-width="12" stroke-linecap="round" fill="none"/>
<path d="M52 72 L66 90" stroke="#1a1a1a" stroke-width="10" stroke-linecap="round"/>
<circle cx="84" cy="24" r="15" fill="#e5383b"/><path d="M86 18 h12 a6 6 0 0 1 0 12 h-10z" fill="#1a1a1a"/><path d="M70 22 Q76 10 90 10" stroke="#fff" stroke-width="3" fill="none"/></g>`;
const PCFIG=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="#39ff7a" stroke-width="3" stroke-linejoin="round" style="filter:drop-shadow(0 0 3px #39ff7a)">
<rect x="10" y="6" width="120" height="80" rx="6"/><rect x="20" y="16" width="100" height="60"/><path d="M60 86 L54 104 H86 L80 86 M40 108 H100"/>
<path d="M30 30 l8 6 -8 6 M44 44 h16 M30 56 h40 M30 66 h24"/></g>`;
const HERO={wizard:`<svg width="180" height="160" viewBox="0 0 140 140">${WIZFIG(10,4,1)}</svg>`,scooter:`<svg width="200" height="150" viewBox="-50 0 170 128">${RIDERFIG(0,0,1)}</svg>`,motor:`<svg width="220" height="150" viewBox="-56 0 200 130">${MOTOFIG(0,0,1)}</svg>`,pc:`<svg width="180" height="140" viewBox="0 0 140 112">${PCFIG(0,0,1)}</svg>`};

// ---------- Jelenetek ----------
function twinkles(n,seed,col){let r='',z=seed;for(let i=0;i<n;i++){z=z*16807%2147483647;const x=z%600;z=z*16807%2147483647;const y=z%110;const s=1.5+(z%3);r+=`<path class="twk" style="animation-delay:${(i%7)*.35}s" d="M${x} ${y-s*2}l${s*.5} ${s*1.5} ${s*1.5} ${s*.5} -${s*1.5} ${s*.5} -${s*.5} ${s*1.5} -${s*.5} -${s*1.5} -${s*1.5} -${s*.5} ${s*1.5} -${s*.5}z" fill="${col}"/>`}return r}
const wrap=(inner,cls)=>`<div class="scene ${cls}"><svg class="bg" viewBox="0 0 600 180" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${inner}</svg>`;
function scene(skin,term){
 if(skin==='wizard')return wrap(`<defs><linearGradient id="gw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1035"/><stop offset="1" stop-color="#4a2a7a"/></linearGradient></defs><rect width="600" height="180" fill="url(#gw)"/>
 ${twinkles(26,7,'#fff8d6')}<circle cx="455" cy="40" r="40" fill="#fff4c2" opacity=".12"/><circle cx="455" cy="40" r="24" fill="#fff4c2"/><circle cx="445" cy="34" r="4" fill="#efe0a0"/><circle cx="462" cy="48" r="3" fill="#efe0a0"/>
 <path d="M0 150 Q120 120 260 146 T600 136 V180 H0Z" fill="#2c1856"/>
 <g transform="translate(-30 0)"><g fill="#120a24"><rect x="410" y="84" width="26" height="80"/><path d="M405 84 L423 46 L441 84Z"/><rect x="436" y="104" width="86" height="60"/><path d="M436 104 v-8 h10 v8 h10 v-8 h10 v8 h10 v-8 h10 v8 h10 v-8 h10 v8 h10 v-8 h6 v8"/><rect x="522" y="70" width="30" height="94"/><path d="M517 70 L537 26 L557 70Z"/><path d="M537 26 v-14 l14 5 -14 5" /></g>
 <g fill="#ffd23f"><rect x="418" y="100" width="9" height="13" rx="4.5"/><rect x="470" y="120" width="10" height="15" rx="5"/><rect x="532" y="88" width="9" height="13" rx="4.5"/><rect x="532" y="118" width="9" height="13" rx="4.5"/></g></g>
 <g transform="translate(370 112)"><path d="M-20 22 h40" stroke="#120a24" stroke-width="4"/><ellipse cx="0" cy="8" rx="11" ry="14" fill="#8b5a2b"/><ellipse cx="0" cy="12" rx="7" ry="9" fill="#d9b68c"/><circle cx="-4.5" cy="2" r="4.5" fill="#fff"/><circle cx="4.5" cy="2" r="4.5" fill="#fff"/><circle cx="-4.5" cy="2" r="2" fill="#120a24"/><circle cx="4.5" cy="2" r="2" fill="#120a24"/><path d="M-2 7 l2 3 2 -3z" fill="#ffd23f"/><path d="M-10 -8 l3 6 M10 -8 l-3 6" stroke="#8b5a2b" stroke-width="3" stroke-linecap="round"/></g>
 <g transform="translate(280 130)"><path d="M-30 0 h60 l-6 28 a6 6 0 0 1 -6 5 h-36 a6 6 0 0 1 -6 -5z" fill="#1d1a24"/><ellipse cx="0" cy="0" rx="32" ry="7" fill="#46b03a"/><circle class="twk" cx="-10" cy="-8" r="4" fill="#7be36a"/><circle class="twk" style="animation-delay:.6s" cx="6" cy="-16" r="3" fill="#7be36a"/><circle class="twk" style="animation-delay:1.1s" cx="14" cy="-6" r="2.5" fill="#7be36a"/></g>
 <path class="spark" d="M262 62 Q300 18 350 50 T440 34" stroke="#ffe680" stroke-width="3" fill="none" stroke-dasharray="4 10" stroke-linecap="round"/>
 ${WIZFIG(150,36,1)}</svg></div>`,'sky-wiz');
 if(skin==='scooter'){let city='';const B=[[0,60,'#9fc1e3'],[46,90,'#b9d4ee'],[100,50,'#9fc1e3'],[150,100,'#cfe2f5'],[210,70,'#9fc1e3'],[262,110,'#b9d4ee'],[330,60,'#cfe2f5'],[380,95,'#9fc1e3'],[440,75,'#b9d4ee'],[500,105,'#9fc1e3'],[556,65,'#cfe2f5']];
  B.forEach(([x,h,c])=>{city+=`<rect x="${x}" y="${148-h}" width="48" height="${h}" rx="6" fill="${c}"/>`;for(let yy=158-h;yy<140;yy+=16)for(let xx=x+8;xx<x+44;xx+=14)city+=`<rect x="${xx}" y="${yy}" width="7" height="8" rx="1.5" fill="#fff" opacity=".8"/>`});
  const trees=[40,190,330,470].map(x=>`<rect x="${x-2}" y="128" width="4" height="20" fill="#6b4423"/><circle cx="${x}" cy="122" r="14" fill="#46b03a"/><circle cx="${x+8}" cy="128" r="9" fill="#3e9d33"/>`).join('');
  return `<div class="scene sky-sc"><svg class="bg" viewBox="0 0 600 180" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd3ff"/><stop offset="1" stop-color="#e9f7ff"/></linearGradient></defs><rect width="600" height="180" fill="url(#gs)"/><circle cx="80" cy="42" r="22" fill="#ffd23f"/><circle cx="80" cy="42" r="34" fill="#ffd23f" opacity=".2"/>
  <g fill="#fff"><circle cx="250" cy="40" r="14"/><circle cx="268" cy="34" r="18"/><circle cx="288" cy="42" r="12"/><rect x="240" y="40" width="58" height="14" rx="7"/><circle cx="460" cy="30" r="10"/><circle cx="474" cy="26" r="13"/><rect x="452" y="28" width="38" height="11" rx="5.5"/></g>
  ${city}${trees}<rect x="0" y="148" width="600" height="32" fill="#2b2f36"/><rect x="0" y="146" width="600" height="4" fill="#c6ff00"/><path d="M0 166 H600" stroke="#fff" stroke-width="3" stroke-dasharray="22 18"/></svg>
  <div class="rider fast vrider"><svg width="150" height="118" viewBox="-50 0 170 128">${RIDERFIG(0,0,1)}</svg></div></div>`}
 if(skin==='motor')return `<div class="scene sky-mo"><svg class="bg" viewBox="0 0 600 180" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="gm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a3d"/><stop offset="1" stop-color="#ffe3cf"/></linearGradient></defs><rect width="600" height="180" fill="url(#gm)"/>
  <circle cx="300" cy="132" r="56" fill="#ffd23f" opacity=".85"/><path d="M0 140 L90 80 L170 130 L260 70 L360 136 L450 86 L600 140 V180 H0Z" fill="#b5532c" opacity=".55"/><path d="M0 150 L120 104 L220 146 L330 100 L460 150 L540 118 L600 150 V180 H0Z" fill="#7a2f1d" opacity=".7"/>
  <rect y="146" width="600" height="34" fill="#3a3a3a"/><path d="M0 148 H600" stroke="#fff" stroke-width="6" stroke-dasharray="14 14"/><path d="M14 148 H600" stroke="#e5383b" stroke-width="6" stroke-dasharray="14 14"/><path d="M0 166 H600" stroke="#ffd23f" stroke-width="3" stroke-dasharray="30 20"/>
  <g transform="translate(540 76)"><path d="M0 0 V72" stroke="#1a1a1a" stroke-width="4"/><g>${[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>`<rect x="${2+c*7}" y="${r*7}" width="7" height="7" fill="${(r+c)%2?'#fff':'#1a1a1a'}"/>`).join('')).join('')}</g></g>
  <path d="M46 20 l-14 22 h12 l-6 18 20 -26 h-12 l6 -14z" fill="#ffd23f" stroke="#1a1a1a" stroke-width="2"/></svg>
  <div class="rider fast vrider"><svg width="180" height="118" viewBox="-56 0 200 130">${MOTOFIG(0,0,1)}</svg></div></div>`;
 if(skin==='pc'){let tr='';const paths=['M0 30 H90 L110 50 H170','M0 140 H60 L90 110 H150','M600 40 H500 L480 60 H430','M600 150 H520 L500 130 H440','M20 0 V20 L40 40 V90','M580 180 V160 L560 140 V100','M300 180 V170','M300 0 V10'];
  paths.forEach((d,i)=>{tr+=`<path d="${d}" stroke="#1f6f3a" stroke-width="2" fill="none"/><path class="pulse" style="animation-delay:${i*.4}s" d="${d}" stroke="#39ff7a" stroke-width="2.5" fill="none" stroke-dasharray="10 400"/>`});
  [[170,50],[150,110],[430,60],[440,130],[40,90],[560,100],[110,50],[90,110]].forEach(([x,y])=>tr+=`<circle cx="${x}" cy="${y}" r="4" fill="#05080c" stroke="#39ff7a" stroke-width="2"/>`);
  return `<div class="scene sky-pc"><svg class="bg" viewBox="0 0 600 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="180" fill="#05080c"/>${tr}</svg><div class="term">${term}<span class="cur"></span></div></div>`}
 return A.scene('block',term)}
function hero(skin){return HERO[skin]||spr(S.RIDER,6)}
Object.assign(window.ART,{ic,vscene:scene,hero,PAL});
})();
