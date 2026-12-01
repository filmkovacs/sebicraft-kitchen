// SebiCraft Kitchen – működés
(function(){
'use strict';
const {spr,S,IC,SKINS,scene}=window.ART;
const ING=window.ING, BASE=window.R;
const PFX='sebicraft:';
const LS={get(k,d){try{const v=localStorage.getItem(PFX+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(PFX+k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=id=>document.getElementById(id);

// ---------- Szövegek ----------
const LANGS=['hu','en','it'];
const T={
tabs:[["Kezdő","Receptek","Lista","Kedvencek"],["Home","Recipes","List","Favourites"],["Home","Ricette","Lista","Preferiti"]],
hello:[["Jó reggelt","Szia","Jó estét"],["Good morning","Hi","Good evening"],["Buongiorno","Ciao","Buonasera"]],
world:["Válassz világot","Pick your world","Scegli il tuo mondo"],
dice:["Mit főzzek ma?","What should I cook?","Cosa cucino oggi?"],
weekNew:["A hét új receptjei","New this week","Novità della settimana"],
weekSoon:["Titkos receptek","Secret recipes","Ricette segrete"],
cats:["Kategóriák","Categories","Categorie"],
quick:["Gyors kaják, 20 perc alatt","Quick food, under 20 min","Cibo veloce, in 20 minuti"],
noOven:["Sütő nélkül","No oven needed","Senza forno"],
sweet:["Valami édes","Something sweet","Qualcosa di dolce"],
favs:["Kedvenceid","Your favourites","I tuoi preferiti"],
mine:["Saját receptjeid","Your own recipes","Le tue ricette"],
newRec:["+ Új saját recept","+ New recipe","+ Nuova ricetta"],
all:["Mind","All","Tutte"],
seeAll:["Mind","See all","Tutte"],
lock:["Titkos recept","Secret recipe","Ricetta segreta"],
opens:["Nyílik:","Unlocks:","Si sblocca:"],
min:["perc","min","min"],
srv:["adag","servings","porzioni"],
steps:["lépés","steps","passaggi"],
ing:["Hozzávalók","Ingredients","Ingredienti"],
stepsT:["Lépések","Steps","Passaggi"],
toList:["Hozzávalók a listára","Add to shopping list","Aggiungi alla lista"],
onList:["Listán ✓","On the list ✓","In lista ✓"],
cookMode:["Főző mód ▸","Cook mode ▸","Modalità cucina ▸"],
back:["Vissza","Back","Indietro"],
print:["Nyomtatás","Print","Stampa"],
share:["Megosztás","Share","Condividi"],
edit:["Szerkesztés","Edit","Modifica"],
del:["Törlés","Delete","Elimina"],
delQ:["Biztosan törlöd?","Delete for sure?","Eliminare davvero?"],
yes:["Igen, törlöm","Yes, delete","Sì, elimina"],
no:["Mégse","Cancel","Annulla"],
oven:["sütő","oven","forno"],
noovenS:["sütő nélkül","no oven","senza forno"],
step:["Lépés","Step","Passo"],
next:["Tovább","Next","Avanti"],
prev:["Előző","Previous","Indietro"],
finish:["Kész vagyok!","I'm done!","Ho finito!"],
timer:["Időzítő indítása","Start timer","Avvia timer"],
timerStop:["Időzítő leállítása","Stop timer","Ferma timer"],
timeUp:["Lejárt az idő!","Time's up!","Tempo scaduto!"],
win:["Szép munka, Sebi!","Great job, Sebi!","Ottimo lavoro, Sebi!"],
lvl:["Szintet léptél:","Level up:","Nuovo livello:"],
newBadge:["Új jelvény:","New badge:","Nuovo distintivo:"],
toNext:["Még {n} főzés a következő rangig.","{n} more cooks to the next rank.","Ancora {n} piatti per il prossimo grado."],
cooked:["főzés","cooks","piatti"],
listT:["Bevásárlólista","Shopping list","Lista della spesa"],
listEmpty:["A lista üres. Egy receptnél a „Hozzávalók a listára” gombbal töltheted fel.","The list is empty. Use “Add to shopping list” on a recipe.","La lista è vuota. Usa “Aggiungi alla lista” in una ricetta."],
clearDone:["Kipipáltak törlése","Remove ticked","Togli spuntati"],
clearAll:["Lista ürítése","Clear list","Svuota lista"],
addItem:["Saját tétel…","Add an item…","Aggiungi…"],
add:["Hozzáad","Add","Aggiungi"],
favT:["Kedvencek","Favourites","Preferiti"],
favEmpty:["Még nincs kedvenc. Nyomd meg a szívet egy recepten.","No favourites yet. Tap the heart on a recipe.","Nessun preferito. Tocca il cuore in una ricetta."],
search:["Keresés: recept vagy hozzávaló","Search: recipe or ingredient","Cerca: ricetta o ingrediente"],
filters:["Szűrők","Filters","Filtri"],
time:["Mennyi időm van?","How much time do I have?","Quanto tempo ho?"],
any:["Bármennyi","Any","Qualsiasi"],
ovenQ:["Kell-e sütő?","Oven or not?","Serve il forno?"],
withOven:["Sütővel","With oven","Con forno"],
withoutOven:["Sütő nélkül","No oven","Senza forno"],
excl:["Mi ne legyen benne?","What should it not have?","Cosa non deve esserci?"],
only:["Csak","Only","Solo"],
sort:["Sorrend","Sort","Ordine"],
sortAbc:["ABC","A–Z","A–Z"],sortFast:["Leggyorsabb","Fastest","Più veloci"],sortEasy:["Legkevesebb lépés","Fewest steps","Meno passaggi"],
reset:["Szűrők törlése","Reset filters","Azzera filtri"],
found:["{n} recept","{n} recipes","{n} ricette"],
noRes:["Nincs találat. Próbálj kevesebb szűrőt.","No results. Try fewer filters.","Nessun risultato. Prova meno filtri."],
badges:["Jelvények és rangok","Badges and ranks","Distintivi e gradi"],
ranksT:["Rangok","Ranks","Gradi"],
myStats:["{c} főzés, {b} jelvény","{c} cooks, {b} badges","{c} piatti, {b} distintivi"],
formNew:["Új saját recept","New recipe","Nuova ricetta"],
formEdit:["Recept szerkesztése","Edit recipe","Modifica ricetta"],
fTitle:["Recept neve","Recipe name","Nome della ricetta"],
fSub:["Rövid, vicces alcím","Short funny subtitle","Sottotitolo divertente"],
fCat:["Kategória","Category","Categoria"],
fMin:["Perc","Minutes","Minuti"],
fSrv:["Adag","Servings","Porzioni"],
fOven:["Kell hozzá sütő","Needs an oven","Serve il forno"],
fIng:["Hozzávalók (soronként egy)","Ingredients (one per line)","Ingredienti (uno per riga)"],
fSteps:["Lépések (soronként egy)","Steps (one per line)","Passaggi (uno per riga)"],
fStepsHelp:["Ha egy lépésbe beírod, hogy (10 perc), időzítő lesz belőle.","Write (10 min) in a step to get a timer.","Scrivi (10 min) in un passaggio per avere un timer."],
fTip:["Séftipp","Chef's tip","Consiglio dello chef"],
save:["Mentés","Save","Salva"],
need:["Adj nevet a receptnek, és írj legalább egy lépést.","Give it a name and at least one step.","Dai un nome e scrivi almeno un passaggio."],
saved:["Elmentve!","Saved!","Salvato!"],
added:["Felkerült a listára!","Added to the list!","Aggiunto alla lista!"],
copied:["Link másolva!","Link copied!","Link copiato!"],
mineCat:["Saját","Mine","Mie"],
instT:["Tedd ki a kezdőképernyőre!","Put it on your home screen!","Mettila nella schermata Home!"],
instSafari:["Safariban: nyomd meg alul a Megosztás gombot (négyzet felfelé nyíllal).","In Safari: tap the Share button (square with an arrow).","In Safari: tocca il pulsante Condividi (quadrato con freccia)."],
instSafari2:["Görgess le, és válaszd: Főképernyőhöz adás.","Scroll down and pick Add to Home Screen.","Scorri e scegli Aggiungi alla schermata Home."],
instSafari3:["Nyomd meg a Hozzáadás gombot. Kész, ott a SebiCraft ikon!","Tap Add. Done, the SebiCraft icon is there!","Tocca Aggiungi. Fatto, ecco l'icona SebiCraft!"],
instChrome:["Chrome-ban iPhone-on: a címsor melletti Megosztás gomb, majd Főképernyőhöz adás.","In Chrome on iPhone: the Share button next to the address bar, then Add to Home Screen.","In Chrome su iPhone: il pulsante Condividi accanto all'indirizzo, poi Aggiungi a Home."],
instAndroid:["Telepítés","Install","Installa"],
instOk:["Értem, mehet!","Got it, let's go!","Capito, andiamo!"],
offline:["Internet nélkül is működik.","Works without internet too.","Funziona anche senza internet."],
help:["Telepítési útmutató","Install guide","Guida all'installazione"],
printFrom:["Szkenneld be, és a telefonon megnyílik ez a recept.","Scan to open this recipe on your phone.","Scansiona per aprire questa ricetta sul telefono."],
tasteQ:["ízlés szerint","to taste","q.b."],
newL:["ÚJ","NEW","NUOVO"]};
const CATS=[["pasta","#ffd23f",["Tészták","Pasta","Pasta"]],["csirke","#ff9f43",["Csirke","Chicken","Pollo"]],["street","#4dd0c4",["Burger és gyros","Burgers & gyros","Burger e gyros"]],["reggeli","#ffb3c7",["Palacsinta és reggeli","Pancakes & breakfast","Crêpe e colazione"]],["suti","#c39bff",["Sütik és muffinok","Cookies & muffins","Biscotti e muffin"]],["fozelek","#9be07f",["Főzelékek és levesek","Veggie stews & soups","Verdure e zuppe"]],["vilag","#ff8a80",["Világ konyhája","World food","Cucina dal mondo"]]];
const MINECAT=["sajat","#e0e0e0",T.mineCat];
const EXCL=[["o",["Hagyma","Onion","Cipolla"]],["g",["Fokhagyma","Garlic","Aglio"]],["t",["Paradicsom","Tomato","Pomodoro"]],["e",["Tojás","Egg","Uova"]],["d",["Tejtermék","Dairy","Latticini"]],["n",["Dió, mogyoró","Nuts","Frutta secca"]],["f",["Hal","Fish","Pesce"]],["m",["Hús","Meat","Carne"]]];
const RANKS=[[0,["Konyhai újonc","Kitchen Rookie","Cuoco novellino"]],[3,["Blokk-kukta","Block Cook","Cuoco a blocchi"]],[8,["Roller-séf","Scooter Chef","Chef in monopattino"]],[15,["Pixel-mester","Pixel Master","Maestro dei pixel"]],[25,["Konyhavarázsló","Kitchen Wizard","Mago della cucina"]],[40,["Legendás SebiCraft séf","Legendary SebiCraft Chef","Chef leggendario SebiCraft"]]];
const QUOTES=[["A legjobb szakács is elrontotta egyszer a palacsintát.","Even the best chef once ruined a pancake.","Anche il miglior cuoco ha rovinato una crêpe."],
["Először mosd meg a kezed. Ez a nulladik lépés.","Wash your hands first. That's step zero.","Prima lavati le mani. È il passo zero."],
["Ami a konyhában történik, az a konyhában marad. Kivéve a sütit.","What happens in the kitchen stays there. Except the cookies.","Ciò che succede in cucina resta in cucina. Tranne i biscotti."],
["A só olyan, mint a WiFi: ha nincs, mindenki észreveszi.","Salt is like WiFi: when it's missing, everyone notices.","Il sale è come il WiFi: quando manca, se ne accorgono tutti."],
["Egy kocka nem vár, a pizza sem. Siess, mert kihűl!","A block won't wait, and neither will pizza. Hurry, it's cooling!","Un blocco non aspetta, e la pizza nemmeno. Sbrigati!"],
["Nincs kudarc, csak kóstolás.","There are no failures, only tasting.","Non esistono fallimenti, solo assaggi."],
["A rendrakás is a recept része. Bocsi.","Cleaning up is part of the recipe. Sorry.","Anche riordinare fa parte della ricetta. Scusa."],
["Lassan főzz, gyorsan egyél. Vagy fordítva.","Cook slowly, eat fast. Or the other way round.","Cucina piano, mangia veloce. O il contrario."],
["Minden nagy séf a tojásfeltöréssel kezdte.","Every great chef started by cracking an egg.","Ogni grande chef ha iniziato rompendo un uovo."],
["Ha a recept két teáskanál, a varázsló három kanállal mér.","If the recipe says two spoons, a wizard uses three.","Se la ricetta dice due cucchiai, un mago ne usa tre."],
["A kóstoló szakács boldog szakács.","A tasting chef is a happy chef.","Un cuoco che assaggia è un cuoco felice."],
["Fontos szabály: a sütő forró. Tényleg.","Important rule: the oven is hot. Really.","Regola importante: il forno è caldo. Davvero."]];
const U={g:['g','g','g'],ml:['ml','ml','ml'],db:['db','',''],ek:['ek',['tbsp','tbsp'],['cucchiaio','cucchiai']],tk:['tk',['tsp','tsp'],['cucchiaino','cucchiaini']],cs:['csipet',['pinch','pinches'],['pizzico','pizzichi']],gerezd:['gerezd',['clove','cloves'],['spicchio','spicchi']],szelet:['szelet',['slice','slices'],['fetta','fette']],csomag:['csomag',['pack','packs'],['confezione','confezioni']],iz:['','','']};
const BADGES=[
 ["first",S.STAR,["Első főzés","First cook","Primo piatto"],["Főzz meg egy receptet.","Cook one recipe.","Cucina una ricetta."],s=>s.hist.length>=1],
 ["five",S.TROPHY,["Ötös fogat","High five","Batti cinque"],["Főzz 5 receptet.","Cook 5 recipes.","Cucina 5 ricette."],s=>s.hist.length>=5],
 ["ten",S.TROPHY,["Tízes csapat","Perfect ten","Dieci e lode"],["Főzz 10 receptet.","Cook 10 recipes.","Cucina 10 ricette."],s=>s.hist.length>=10],
 ["twenty",S.TROPHY,["Konyhai legenda","Kitchen legend","Leggenda in cucina"],["Főzz 25 receptet.","Cook 25 recipes.","Cucina 25 ricette."],s=>s.hist.length>=25],
 ["suti",IC.suti,["Első süti","First bake","Primo dolce"],["Süss valamit a sütik közül.","Bake something sweet.","Prepara un dolce."],s=>s.catN('suti')>=1],
 ["reggeli",IC.reggeli,["Reggeli bajnok","Breakfast champ","Campione della colazione"],["Készíts 3 reggelit.","Make 3 breakfasts.","Prepara 3 colazioni."],s=>s.catN('reggeli')>=3],
 ["pasta",IC.pasta,["Tésztamester","Pasta master","Maestro della pasta"],["Főzz 3 tésztát.","Cook 3 pasta dishes.","Cucina 3 primi di pasta."],s=>s.catN('pasta')>=3],
 ["csirke",IC.csirke,["Csirkeszelídítő","Chicken tamer","Domatore di polli"],["Főzz 3 csirkés ételt.","Cook 3 chicken dishes.","Cucina 3 piatti di pollo."],s=>s.catN('csirke')>=3],
 ["fozelek",IC.fozelek,["Zöld erő","Green power","Forza verde"],["Főzz egy főzeléket vagy levest.","Cook a veggie stew or soup.","Cucina una zuppa o verdure."],s=>s.catN('fozelek')>=1],
 ["vilag",IC.vilag,["Világutazó","World traveller","Giramondo"],["Főzz 3 ételt a világ konyhájából.","Cook 3 world dishes.","Cucina 3 piatti dal mondo."],s=>s.catN('vilag')>=3],
 ["street",IC.street,["Burgerépítő","Burger builder","Costruttore di burger"],["Készíts 2 burgert vagy gyrost.","Make 2 burgers or gyros.","Prepara 2 burger o gyros."],s=>s.catN('street')>=2],
 ["allcat",S.BLOCK,["Teljes térkép","Full map","Mappa completa"],["Főzz mind a 7 kategóriából.","Cook from all 7 categories.","Cucina da tutte e 7 le categorie."],s=>CATS.every(c=>s.catN(c[0])>=1)],
 ["secret",S.LOCK,["Titokfeltáró","Secret finder","Cercatore di segreti"],["Főzz meg egy titkos heti receptet.","Cook a secret weekly recipe.","Cucina una ricetta segreta."],s=>s.hist.some(id=>{const r=byId(id);return r&&r.w})],
 ["lang",S.WAND,["Háromnyelvű","Trilingual","Trilingue"],["Használd az appot mindhárom nyelven.","Use the app in all three languages.","Usa l'app in tutte e tre le lingue."],s=>s.langs.length>=3],
 ["skins",S.SCOOT,["Világjáró","World hopper","Saltamondi"],["Próbáld ki mind az 5 világot.","Try all 5 worlds.","Prova tutti e 5 i mondi."],s=>s.skins.length>=5],
 ["own",S.PLUS,["Feltaláló","Inventor","Inventore"],["Írd meg az első saját receptedet.","Write your first own recipe.","Scrivi la tua prima ricetta."],s=>s.own.length>=1]];

// ---------- Állapot ----------
const st={lang:LS.get('lang','hu'),skin:LS.get('skin','block'),favs:LS.get('favs',[]),list:LS.get('list',[]),hist:LS.get('hist',[]),srv:LS.get('srv',{}),own:LS.get('own',[]),filt:LS.get('filt',{}),langs:LS.get('langs',['hu']),skins:LS.get('skins',['block']),badges:LS.get('badges',[])};
const save=(...k)=>k.forEach(x=>LS.set(x,st[x]));
const li=()=>LANGS.indexOf(st.lang);
const tx=(a)=>Array.isArray(a)?a[li()]:a;
const tf=(a,o)=>tx(a).replace(/\{(\w+)\}/g,(m,k)=>o[k]);
st.catN=c=>st.hist.filter(id=>{const r=byId(id);return r&&r.c===c}).length;

// Heti feloldás: 2026. december 28. (hétfő), hetente 3 új recept
const START=new Date(2026,11,28);
function today(){const m=location.search.match(/[?&]nap=(\d{4})-(\d{2})-(\d{2})/);if(m)return new Date(+m[1],m[2]-1,+m[3]);const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())}
const unlockDate=w=>new Date(START.getTime()+(w-1)*7*864e5);
const locked=r=>r.w&&today()<unlockDate(r.w);
const curWeek=()=>{let w=0;for(let i=1;i<=8;i++)if(today()>=unlockDate(i))w=i;return w};
const fmtDate=d=>d.toLocaleDateString(['hu-HU','en-GB','it-IT'][li()],{month:'long',day:'numeric'});

function all(){return BASE.concat(st.own)}
function byId(id){return all().find(r=>r.id===id)}
const cat=id=>CATS.find(c=>c[0]===id)||MINECAT;
const title=r=>r.own?r.t:tx(r.t);
const sub=r=>r.own?(r.s||''):tx(r.s);
const tip=r=>r.own?(r.tip||''):tx(r.tip);
const stepsOf=r=>r.own?r.p:r.p.map(tx);
const tags=r=>r.own?'':r.i.map(x=>(ING[x[0]]||[])[3]||'').join('');
const timerOf=s=>{let m=s.match(/\{(\d+)\}/);if(m)return +m[1];m=s.match(/\((\d+)\s*(perc|min|minut)/i);return m?+m[1]:0};
const stepTxt=s=>s.replace(/\s*\{(\d+)\}/,(m,n)=>` (${n} ${tx(T.min)})`);
const fmtN=v=>{const s=String(v);return st.lang==='en'?s:s.replace('.',',')};
function qty(q,u,mul){if(!q)return '';let v=q*mul;if(u==='g'||u==='ml'){v=v>=100?Math.round(v/10)*10:Math.round(v/5)*5||Math.round(v)}else if(u==='db')v=Math.max(1,Math.round(v));else v=Math.round(v*2)/2||0.5;const un=U[u]||[u,u,u];let w=un[li()];if(Array.isArray(w))w=w[v>1?1:0];return (fmtN(v)+' '+w).trim()}
const ingName=k=>{const g=ING[k];return g?g[li()]:k};
const rank=n=>{let r=RANKS[0],nx=RANKS[1];RANKS.forEach((k,i)=>{if(n>=k[0]){r=k;nx=RANKS[i+1]}});return [r,nx]};

// ---------- Elemek ----------
const icon=(r,px)=>spr(r.own?IC.sajat:IC[r.c],px||5);
function card(r,opt){opt=opt||{};
 if(locked(r))return `<div class="card lock"><div class="ic">${spr(S.LOCK,5)}</div><div class="t">${tx(T.lock)}</div><div class="m">${tx(T.opens)} ${fmtDate(unlockDate(r.w))}</div></div>`;
 const fav=st.favs.includes(r.id);
 return `<button class="card" data-go="#/r/${esc(r.id)}" style="--c:${cat(r.c)[1]}">${opt.isNew?`<span class="new">${tx(T.newL)}</span>`:''}${fav?`<span class="fv">${spr(S.HEART,2)}</span>`:''}<div class="ic">${icon(r)}</div><div class="t">${esc(title(r))}</div><div class="m"><span>${r.m} ${tx(T.min)}</span>${r.o?`<span>${spr(S.OVEN,2)}</span>`:''}</div></button>`}
const catChip=(c,on,attr)=>`<button class="chip${on?' on':''}" ${attr} style="--c:${c[1]}">${spr(c[0]==='sajat'?IC.sajat:IC[c[0]],3)}${esc(tx(c[2]))}</button>`;

// ---------- Nézetek ----------
function vHome(){
 const h=new Date().getHours(),g=tx(T.hello)[h<10?0:h<18?1:2];const n=st.hist.length;const [rk,nx]=rank(n);const pc=nx?Math.round((n-rk[0])/(nx[0]-rk[0])*100):100;
 const term=`&gt; sebi.cook("${esc(title(randomRec(true)).toLowerCase())}")<br>${['Betöltés','Loading','Caricamento'][li()]} ██████████ 100%<br>XP: ${n} · ${esc(tx(rk[1]))}<br>&gt; `;
 const cw=curWeek();const unlocked=all().filter(r=>!locked(r));
 const wNew=cw?BASE.filter(r=>r.w===cw):[];const wNext=BASE.filter(r=>r.w===cw+1);
 const quick=unlocked.filter(r=>r.m<=20&&!r.own).slice(0,8);
 const noov=unlocked.filter(r=>!r.o&&!r.own&&r.c!=='suti');const sw=unlocked.filter(r=>r.c==='suti');
 const day=Math.floor(Date.now()/864e5);
 const pick=(a,k)=>a.slice().sort((x,y)=>((x.id.length*7+day*k)%13)-((y.id.length*7+day*k)%13)).slice(0,8);
 const favR=st.favs.map(byId).filter(Boolean);
 const row=a=>`<div class="row">${a.map(r=>card(r)).join('')}</div>`;
 return scene(st.skin,term)+`<div class="pad">
 <p class="hello">${g}, Sebi!</p>
 <button class="rank" data-go="#/jelvenyek">${spr(SKINS.find(s=>s.id===st.skin).ic,4)}<div style="flex:1"><b>${esc(tx(rk[1]))}</b> <small>${n} ${tx(T.cooked)}</small><div class="xp"><i style="width:${pc}%"></i></div></div>${spr(S.TROPHY,3)}</button>
 <div class="sec">${tx(T.world)}</div>
 <div class="worlds">${SKINS.map(k=>`<button class="world${k.id===st.skin?' on':''}" data-skin="${k.id}" style="--w:${k.col}">${spr(k.ic,3)}${tx(k.name)}</button>`).join('')}</div>
 <button class="big" data-act="dice">${spr(S.DICE,4)} ${tx(T.dice)}</button>
 ${wNew.length?`<div class="sec">${tx(T.weekNew)}</div><div class="cards">${wNew.map(r=>card(r,{isNew:1})).join('')}</div>`:''}
 ${wNext.length?`<div class="sec">${tx(T.weekSoon)}</div><div class="row">${wNext.map(r=>card(r)).join('')}</div>`:''}
 <div class="sec">${tx(T.cats)}</div><div class="chips">${CATS.map(c=>catChip(c,0,`data-go="#/receptek/${c[0]}"`)).join('')}</div>
 <div class="sec">${tx(T.quick)}</div>${row(pick(quick,1))}
 <div class="sec">${tx(T.sweet)}</div>${row(pick(sw,3))}
 <div class="sec">${tx(T.noOven)}</div>${row(pick(noov,5))}
 ${favR.length?`<div class="sec">${tx(T.favs)}<a href="#/kedvencek">${tx(T.seeAll)}</a></div>${row(favR)}`:''}
 <div class="sec">${tx(T.mine)}</div>${st.own.length?row(st.own):''}
 <button class="btn" data-go="#/uj" style="width:100%;flex:none">${tx(T.newRec)}</button>
 <div class="quote">${spr(S.WAND,3)}<span>${tx(QUOTES[day%QUOTES.length])}</span></div>
 <p style="text-align:center;margin-top:18px"><button class="link" data-act="install">${tx(T.help)}</button></p>
 </div>`}
function randomRec(any){const a=all().filter(r=>!locked(r));return a[Math.floor(Math.random()*a.length)]}

function filtered(){const f=st.filt,q=(f.q||'').trim().toLowerCase();
 let a=all().filter(r=>!locked(r));
 if(f.c)a=a.filter(r=>f.c==='sajat'?r.own:r.c===f.c);
 if(f.time)a=a.filter(r=>r.m<=f.time);
 if(f.oven==='y')a=a.filter(r=>r.o);if(f.oven==='n')a=a.filter(r=>!r.o);
 if(f.ex&&f.ex.length)a=a.filter(r=>{const t=tags(r);return !f.ex.some(x=>t.includes(x))});
 if(f.fav)a=a.filter(r=>st.favs.includes(r.id));
 if(q)a=a.filter(r=>{const hay=(r.own?[r.t,r.ing.join(' ')]:[r.t.join(' '),r.i.map(x=>(ING[x[0]]||[]).slice(0,3).join(' ')).join(' ')]).join(' ').toLowerCase();return hay.includes(q)});
 const s=f.sort||'abc';
 if(s==='abc')a.sort((x,y)=>title(x).localeCompare(title(y),st.lang));
 if(s==='fast')a.sort((x,y)=>x.m-y.m);
 if(s==='easy')a.sort((x,y)=>stepsOf(x).length-stepsOf(y).length);
 return a}
function vRecipes(){const f=st.filt;const a=filtered();const lockedN=f.q||f.fav?[]:BASE.filter(r=>locked(r)&&(!f.c||r.c===f.c));
 const nf=(f.time?1:0)+(f.oven?1:0)+((f.ex||[]).length)+(f.fav?1:0);
 const opt=(k,v,label)=>`<button class="chip${f[k]===v?' on':''}" data-f="${k}" data-v="${v}">${label}</button>`;
 return `<div class="pad">
 <label class="search">${spr(["..KKK",".K...K","K.....K","K.....K","K.....K",".K...K","..KKKK","......KK",".......KK"],3)}<input id="q" type="search" placeholder="${tx(T.search)}" value="${esc(f.q||'')}" autocomplete="off"></label>
 <div class="chips" style="margin-top:10px"><button class="chip${!f.c?' on':''}" data-f="c" data-v="">${tx(T.all)}</button>${CATS.concat(st.own.length?[MINECAT]:[]).map(c=>catChip(c,f.c===c[0],`data-f="c" data-v="${c[0]}"`)).join('')}</div>
 <div class="tbar" style="margin-top:4px"><button class="fbtn${st.showF?' on':''}" data-act="togF">${tx(T.filters)}${nf?` (${nf})`:''}</button><span class="sp"></span>
 <select class="fbtn" id="sort" aria-label="${tx(T.sort)}"><option value="abc"${f.sort==='abc'||!f.sort?' selected':''}>${tx(T.sortAbc)}</option><option value="fast"${f.sort==='fast'?' selected':''}>${tx(T.sortFast)}</option><option value="easy"${f.sort==='easy'?' selected':''}>${tx(T.sortEasy)}</option></select></div>
 ${st.showF?`<div class="filters">
  <h3>${tx(T.time)}</h3><div class="chips wrap">${opt('time',undefined,tx(T.any))}${[15,30,60].map(m=>opt('time',m,`≤ ${m} ${tx(T.min)}`)).join('')}</div>
  <h3>${tx(T.ovenQ)}</h3><div class="chips wrap">${opt('oven',undefined,tx(T.any))}${opt('oven','y',tx(T.withOven))}${opt('oven','n',tx(T.withoutOven))}</div>
  <h3>${tx(T.excl)}</h3><div class="chips wrap">${EXCL.map(e=>`<button class="chip no${(f.ex||[]).includes(e[0])?' on':''}" data-ex="${e[0]}">${tx(e[1])}</button>`).join('')}</div>
  <h3>${tx(T.only)}</h3><div class="chips wrap"><button class="chip${f.fav?' on':''}" data-act="onlyFav">${spr(S.HEART,2)} ${tx(T.favT)}</button></div>
  <button class="link" data-act="resetF" style="margin-top:8px">${tx(T.reset)}</button></div>`:''}
 <p class="count">${tf(T.found,{n:a.length})}</p>
 ${a.length?`<div class="cards">${a.map(r=>card(r)).join('')}${lockedN.map(r=>card(r)).join('')}</div>`:`<p class="empty">${tx(T.noRes)}</p>`}
 </div>`}

function vRecipe(id){const r=byId(id);if(!r||locked(r))return vNotFound();
 const k=st.srv[id]||r.n,mul=k/r.n;const onl=st.list.some(x=>x.rid===id);const fav=st.favs.includes(id);const c=cat(r.c);
 const ings=r.own?r.ing.map(x=>`<li><span>${esc(x)}</span></li>`).join(''):r.i.map(x=>{const g=ING[x[0]]||[];const note=g[4]?`<small>${esc(g[4][li()])}</small>`:'';return `<li><b>${x[1]?qty(x[1],x[2],mul):''}</b><span>${esc(ingName(x[0]))}${x[1]?'':` <i>(${tx(T.tasteQ)})</i>`}${note}</span></li>`}).join('');
 return `<div class="rhead" style="--c:${c[1]}">
 <div class="tbar"><button class="sq" data-act="back">‹ ${tx(T.back)}</button><span class="sp"></span><button class="sq" data-act="fav" data-id="${esc(id)}" aria-label="${tx(T.favT)}">${spr(fav?S.HEART:S.HEARTO,3)}</button></div>
 <h2>${esc(title(r))}</h2>${sub(r)?`<p>${esc(sub(r))}</p>`:''}
 <div class="facts"><span>${spr(S.CLOCK,2)} ${r.m} ${tx(T.min)}</span><span>${stepsOf(r).length} ${tx(T.steps)}</span><span>${spr(r.o?S.OVEN:S.NOOVEN,2)} ${r.o?tx(T.oven):tx(T.noovenS)}</span><span>${esc(tx(c[2]))}</span></div></div>
 <div class="pad">
 ${r.own?'':`<div class="srv"><button data-srv="-1" aria-label="-">−</button><b>${k} ${tx(T.srv)}</b><button data-srv="1" aria-label="+">+</button></div>`}
 <div class="sec" style="margin-top:8px">${tx(T.ing)}</div><ul class="ing">${ings}</ul>
 <div class="sec">${tx(T.stepsT)}</div><ol class="steps">${stepsOf(r).map(s=>`<li>${esc(stepTxt(s))}</li>`).join('')}</ol>
 ${tip(r)?`<div class="tip">${spr(S.WAND,3)}<span>${esc(tip(r))}</span></div>`:''}
 <div class="btns"><button class="btn go" data-go="#/f/${esc(id)}" style="flex-basis:100%">${tx(T.cookMode)}</button>
 <button class="btn" data-act="toList" data-id="${esc(id)}">${onl?tx(T.onList):tx(T.toList)}</button>
 <button class="btn" data-act="print">${tx(T.print)}</button><button class="btn" data-act="share" data-id="${esc(id)}">${tx(T.share)}</button>
 ${r.own?`<button class="btn" data-go="#/szerk/${esc(id)}">${tx(T.edit)}</button><button class="btn warn" data-act="del" data-id="${esc(id)}">${tx(T.del)}</button>`:''}</div>
 <div class="printonly"><div id="qr"></div><div><b>SebiCraft Kitchen</b><br>${tx(T.printFrom)}</div></div>
 </div>`}

let cook=null;
function vCook(id){const r=byId(id);if(!r||locked(r))return vNotFound();cook=cook&&cook.id===id?cook:{id,i:0,done:null};
 const ps=stepsOf(r);
 if(cook.done)return `<div class="cook"><div class="in"><div class="done">${spr(SKINS.find(s=>s.id===st.skin).hero,6)}<h2>${tx(T.win)}</h2>${cook.done.map(x=>`<div class="bdg">${x}</div>`).join('')}</div><div class="btns"><button class="btn go" data-act="cookEnd">${tx(T.back)}</button></div></div></div>`;
 const s=ps[cook.i],tm=timerOf(s);const running=timer&&timer.rid===id&&timer.step===cook.i;
 return `<div class="cook"><div class="in"><div class="tbar"><button class="sq" data-act="cookExit">✕</button><span class="sp"></span><b style="font-family:var(--hf)">${esc(title(r))}</b></div>
 <div class="n">${tx(T.step)} ${cook.i+1} / ${ps.length}</div><div class="dots">${ps.map((x,j)=>`<i class="${j<=cook.i?'on':''}"></i>`).join('')}</div>
 <div class="txt">${esc(s.replace(/\s*\{\d+\}/,'').replace(/\s*\(\d+\s*(perc|min|minut\w*)\)/i,''))}</div>
 ${tm?`<button class="timer${running?' run':''}" data-act="timer" data-min="${tm}" id="tbtn">${running?fmtT(timer.left):'⏱ '+tm+' '+tx(T.min)+' · '+tx(T.timer)}</button>`:''}
 <div class="btns">${cook.i>0?`<button class="btn" data-act="cprev">${tx(T.prev)}</button>`:''}<button class="btn go" data-act="cnext">${cook.i+1===ps.length?tx(T.finish):tx(T.next)+' ▸'}</button></div></div></div>`}

function vList(){const L=st.list;
 return `<div class="pad"><h2 style="font-size:26px">${tx(T.listT)}</h2>
 <form class="search" id="addForm" style="margin-top:12px"><input id="addIn" placeholder="${tx(T.addItem)}" autocomplete="off"><button class="fbtn" style="min-height:36px">${tx(T.add)}</button></form>
 ${L.length?L.map((x,j)=>`<label class="li${x.x?' x':''}"><input type="checkbox" data-chk="${j}"${x.x?' checked':''}><span>${esc(itemTxt(x))}${x.rid&&byId(x.rid)?`<small>${esc(title(byId(x.rid)))}</small>`:''}</span></label>`).join('')+`<div class="btns"><button class="btn" data-act="clrDone">${tx(T.clearDone)}</button><button class="btn warn" data-act="clrAll">${tx(T.clearAll)}</button></div>`:`<p class="empty">${tx(T.listEmpty)}</p>`}</div>`}
function itemTxt(x){if(x.free)return x.free;const q=x.q?qty(x.q,x.u,1):'';return (q?q+' ':'')+ingName(x.k)}

function vFavs(){const a=st.favs.map(byId).filter(Boolean);return `<div class="pad"><h2 style="font-size:26px">${tx(T.favT)}</h2><div style="margin-top:12px">${a.length?`<div class="cards">${a.map(r=>card(r)).join('')}</div>`:`<p class="empty">${tx(T.favEmpty)}</p>`}</div></div>`}

function vBadges(){const n=st.hist.length;const got=BADGES.filter(b=>b[4](st));
 return `<div class="pad"><div class="tbar"><button class="fbtn" data-act="back">‹ ${tx(T.back)}</button></div><h2 style="font-size:26px;margin-top:12px">${tx(T.badges)}</h2><p class="count">${tf(T.myStats,{c:n,b:got.length})}</p>
 <div class="badges">${BADGES.map(b=>`<div class="badge${b[4](st)?'':' off'}">${spr(b[1],4)}<div><b>${tx(b[2])}</b><small>${tx(b[3])}</small></div></div>`).join('')}</div>
 <div class="sec">${tx(T.ranksT)}</div><ul class="ranks">${RANKS.map(r=>`<li class="${n>=r[0]?'on':''}"><span>${tx(r[1])}</span><span>${r[0]}+</span></li>`).join('')}</ul></div>`}

function vForm(id){const r=id?byId(id):null;if(id&&(!r||!r.own))return vNotFound();
 const v=r||{t:'',s:'',c:'sajat',m:20,n:2,o:0,ing:[],p:[],tip:''};
 return `<div class="pad"><div class="tbar"><button class="fbtn" data-act="back">‹ ${tx(T.back)}</button></div><h2 style="font-size:26px;margin-top:12px">${r?tx(T.formEdit):tx(T.formNew)}</h2>
 <form class="form" id="recForm" data-id="${esc(id||'')}">
 <label for="f_t">${tx(T.fTitle)}</label><input id="f_t" value="${esc(v.t)}" required>
 <label for="f_s">${tx(T.fSub)}</label><input id="f_s" value="${esc(v.s)}">
 <div class="two"><div><label for="f_m">${tx(T.fMin)}</label><input id="f_m" type="number" min="1" value="${v.m}"></div><div><label for="f_n">${tx(T.fSrv)}</label><input id="f_n" type="number" min="1" value="${v.n}"></div><div><label for="f_c">${tx(T.fCat)}</label><select id="f_c">${[MINECAT].concat(CATS).map(c=>`<option value="${c[0]}"${v.c===c[0]?' selected':''}>${esc(tx(c[2]))}</option>`).join('')}</select></div></div>
 <label style="display:flex;gap:8px;align-items:center"><input id="f_o" type="checkbox" style="width:22px;height:22px"${v.o?' checked':''}> ${tx(T.fOven)}</label>
 <label for="f_i">${tx(T.fIng)}</label><textarea id="f_i">${esc(v.ing.join('\n'))}</textarea>
 <label for="f_p">${tx(T.fSteps)}</label><textarea id="f_p">${esc(v.p.join('\n'))}</textarea><small>${tx(T.fStepsHelp)}</small>
 <label for="f_tip">${tx(T.fTip)}</label><input id="f_tip" value="${esc(v.tip)}">
 <div class="btns"><button class="btn go" type="submit">${tx(T.save)}</button></div></form></div>`}
const vNotFound=()=>`<div class="pad"><p class="empty">404 · ${spr(S.BLOCK,4)}</p><button class="btn" data-go="#/">${tx(T.back)}</button></div>`;

// ---------- Útvonalak és rajzolás ----------
let view='';
function route(){const h=location.hash||'#/';const p=h.slice(2).split('/');
 if(p[0]==='receptek'){if(p[1]!==undefined&&p[1]!==''){st.filt.c=p[1];save('filt')}return ['recipes',vRecipes()]}
 if(p[0]==='r')return ['recipe',vRecipe(decodeURIComponent(p[1]))];
 if(p[0]==='f')return ['cook',vCook(decodeURIComponent(p[1]))];
 if(p[0]==='lista')return ['list',vList()];
 if(p[0]==='kedvencek')return ['favs',vFavs()];
 if(p[0]==='jelvenyek')return ['badges',vBadges()];
 if(p[0]==='uj')return ['form',vForm()];
 if(p[0]==='szerk')return ['form',vForm(decodeURIComponent(p[1]))];
 return ['home',vHome()]}
function render(keepScroll){
 document.documentElement.lang=st.lang;document.body.dataset.skin=st.skin;
 const tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=getComputedStyle(document.body).getPropertyValue('--paper').trim()||'#fffdf7';
 const sy=window.scrollY;const [v,html]=route();const changed=v!==view;view=v;
 $('top').innerHTML=`<button class="logo" data-go="#/">${spr(SKINS.find(s=>s.id===st.skin).ic,3)} SebiCraft</button><div class="langs">${LANGS.map(l=>`<button data-lang="${l}" class="${l===st.lang?'on':''}">${l.toUpperCase()}</button>`).join('')}</div>`;
 const tabIx={home:0,recipes:1,recipe:1,cook:1,form:0,badges:0,list:2,favs:3}[v];const open=st.list.filter(x=>!x.x).length;
 $('tabs').innerHTML='<div>'+[[S.BLOCK,'#/'],[IC.pasta,'#/receptek'],[S.LIST,'#/lista'],[S.HEART,'#/kedvencek']].map((t,i)=>`<button data-go="${t[1]}" class="${i===tabIx?'on':''}">${spr(t[0],3)}${tx(T.tabs)[i]}${i===2&&open?`<span class="cnt">${open}</span>`:''}</button>`).join('')+'</div>';
 $('view').innerHTML=html;
 if(v==='recipe')drawQR();
 if(!keepScroll&&changed)window.scrollTo(0,0);else window.scrollTo(0,sy);
 drawTimerBar()}

function drawQR(){const el=$('qr');if(!el||!window.qrcode)return;try{const q=window.qrcode(0,'M');q.addData(location.href.split('#')[0].split('?')[0]+location.hash);q.make();el.innerHTML=q.createSvgTag(3,0)}catch(e){}}

// ---------- Időzítő ----------
let timer=null,ac=null;
const fmtT=s=>{const m=Math.floor(s/60),x=s%60;return `⏱ ${m}:${String(x).padStart(2,'0')}`};
function beep(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach(t=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;o.type='square';g.gain.value=.15;o.connect(g);g.connect(ac.destination);o.start(ac.currentTime+t);o.stop(ac.currentTime+t+.2)})}catch(e){}try{navigator.vibrate&&navigator.vibrate([300,150,300])}catch(e){}}
function startTimer(min){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume&&ac.resume()}catch(e){}
 if(timer&&timer.rid===cook.id&&timer.step===cook.i){stopTimer();render(true);return}
 stopTimer();const end=Date.now()+min*60000;timer={rid:cook.id,step:cook.i,end,left:min*60};
 timer.iv=setInterval(()=>{timer.left=Math.max(0,Math.round((timer.end-Date.now())/1000));const b=$('tbtn');if(b&&cook&&timer.step===cook.i&&timer.rid===cook.id)b.textContent=fmtT(timer.left);drawTimerBar();if(timer.left<=0){stopTimer();beep();toast(tx(T.timeUp));render(true)}},500);render(true)}
function stopTimer(){if(timer){clearInterval(timer.iv);timer=null}drawTimerBar()}
function drawTimerBar(){let b=$('tbar');if(timer&&view!=='cook'){if(!b){b=document.createElement('button');b.id='tbar';b.className='tbar-run';b.onclick=()=>{location.hash='#/f/'+timer.rid;cook={id:timer.rid,i:timer.step,done:null}};document.body.appendChild(b)}b.textContent=fmtT(timer.left)}else if(b)b.remove()}

// ---------- Műveletek ----------
function toast(m){const t=document.createElement('div');t.className='toast';t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),1800)}
function finishCook(){const r=byId(cook.id);const before=BADGES.filter(b=>b[4](st)).map(b=>b[0]);const n0=st.hist.length;
 st.hist.push(cook.id);save('hist');const msgs=[];const [r0]=rank(n0),[r1,nx]=rank(st.hist.length);
 if(r1!==r0)msgs.push(tx(T.lvl)+' '+tx(r1[1]));
 BADGES.filter(b=>b[4](st)&&!before.includes(b[0])).forEach(b=>msgs.push(tx(T.newBadge)+' '+tx(b[2])));
 if(nx)msgs.push(tf(T.toNext,{n:nx[0]-st.hist.length}));
 cook.done=msgs;stopTimer()}
function addToList(id){const r=byId(id);if(!r)return;const k=st.srv[id]||r.n,mul=k/r.n;
 if(r.own)r.ing.forEach(x=>st.list.push({free:x,rid:id,x:false}));
 else r.i.forEach(([key,q,u])=>{const ex=st.list.find(x=>x.k===key&&x.u===u&&!x.x);if(ex){ex.q=(ex.q||0)+q*mul;if(!ex.rids.includes(id))ex.rids.push(id)}else st.list.push({k:key,q:q*mul,u,rid:id,rids:[id],x:false})});
 save('list');toast(tx(T.added))}
function install(){const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
 const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="box"><h2>${tx(T.instT)}</h2>${spr(S.RIDER,4)}<ol><li>${tx(T.instSafari)}</li><li>${tx(T.instSafari2)}</li><li>${tx(T.instSafari3)}</li></ol><p>${tx(T.instChrome)}</p><p><b>${tx(T.offline)}</b></p>${deferred?`<button class="btn go" id="instBtn" style="width:100%;margin-bottom:10px">${tx(T.instAndroid)}</button>`:''}<button class="btn" id="instOk" style="width:100%">${tx(T.instOk)}</button></div>`;
 document.body.appendChild(m);m.addEventListener('click',e=>{if(e.target.id==='instOk'||e.target===m){m.remove();LS.set('intro',1)}if(e.target.id==='instBtn'&&deferred){deferred.prompt();deferred=null;m.remove();LS.set('intro',1)}})}
function confirmDel(id){const m=document.createElement('div');m.className='modal';m.innerHTML=`<div class="box"><h2>${tx(T.delQ)}</h2><div class="btns"><button class="btn warn" id="dy">${tx(T.yes)}</button><button class="btn" id="dn">${tx(T.no)}</button></div></div>`;document.body.appendChild(m);
 m.addEventListener('click',e=>{if(e.target.id==='dy'){st.own=st.own.filter(r=>r.id!==id);st.favs=st.favs.filter(x=>x!==id);save('own','favs');m.remove();location.hash='#/'}else if(e.target.id==='dn'||e.target===m)m.remove()})}

document.addEventListener('click',e=>{const b=e.target.closest('[data-go],[data-act],[data-lang],button[data-skin],[data-f],[data-ex],[data-srv]');if(!b)return;const d=b.dataset;
 if(d.go){e.preventDefault();if(d.go.startsWith('#/f/'))cook=null;if(d.go==='#/receptek'){st.filt.c='';save('filt')}if(location.hash===d.go)render();else location.hash=d.go;return}
 if(d.lang){st.lang=d.lang;if(!st.langs.includes(d.lang))st.langs.push(d.lang);save('lang','langs');render(true);return}
 if(d.skin){st.skin=d.skin;if(!st.skins.includes(d.skin))st.skins.push(d.skin);save('skin','skins');render(true);return}
 if(d.f){const v=d.v===undefined||d.v===''?undefined:(isNaN(+d.v)?d.v:+d.v);st.filt[d.f]=st.filt[d.f]===v&&d.f!=='c'?undefined:v;save('filt');render(true);return}
 if(d.ex){const ex=st.filt.ex||[];st.filt.ex=ex.includes(d.ex)?ex.filter(x=>x!==d.ex):ex.concat(d.ex);save('filt');render(true);return}
 if(d.srv){const id=location.hash.split('/')[2];const r=byId(decodeURIComponent(id));st.srv[r.id]=Math.max(1,Math.min(20,(st.srv[r.id]||r.n)+ +d.srv));save('srv');render(true);return}
 const a=d.act;
 if(a==='dice'){const r=randomRec();location.hash='#/r/'+r.id}
 else if(a==='back'){if(history.length>1)history.back();else location.hash='#/'}
 else if(a==='fav'){const i=st.favs.indexOf(d.id);i<0?st.favs.push(d.id):st.favs.splice(i,1);save('favs');render(true)}
 else if(a==='toList'){addToList(d.id);render(true)}
 else if(a==='print'){window.print()}
 else if(a==='share'){const r=byId(d.id);const url=location.href.split('?')[0];if(navigator.share)navigator.share({title:title(r),text:title(r)+' – SebiCraft Kitchen',url}).catch(()=>{});else{try{navigator.clipboard.writeText(url);toast(tx(T.copied))}catch(x){}}}
 else if(a==='del')confirmDel(d.id);
 else if(a==='togF'){st.showF=!st.showF;render(true)}
 else if(a==='onlyFav'){st.filt.fav=!st.filt.fav;save('filt');render(true)}
 else if(a==='resetF'){st.filt={c:st.filt.c,q:st.filt.q,sort:st.filt.sort};save('filt');render(true)}
 else if(a==='cnext'){const r=byId(cook.id);if(cook.i+1>=stepsOf(r).length)finishCook();else cook.i++;render()}
 else if(a==='cprev'){cook.i=Math.max(0,cook.i-1);render()}
 else if(a==='cookExit'){location.hash='#/r/'+cook.id}
 else if(a==='cookEnd'){const id=cook.id;cook=null;location.hash='#/r/'+id}
 else if(a==='timer')startTimer(+d.min);
 else if(a==='clrDone'){st.list=st.list.filter(x=>!x.x);save('list');render(true)}
 else if(a==='clrAll'){st.list=[];save('list');render(true)}
 else if(a==='install')install();
});
document.addEventListener('change',e=>{const t=e.target;
 if(t.dataset.chk!==undefined){st.list[+t.dataset.chk].x=t.checked;save('list');render(true)}
 if(t.id==='sort'){st.filt.sort=t.value;save('filt');render(true)}});
let qT;document.addEventListener('input',e=>{if(e.target.id==='q'){st.filt.q=e.target.value;save('filt');clearTimeout(qT);qT=setTimeout(()=>{const pos=e.target.selectionStart;render(true);const q=$('q');if(q){q.focus();try{q.setSelectionRange(pos,pos)}catch(x){}}},250)}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;
 if(f.id==='addForm'){const v=$('addIn').value.trim();if(v){st.list.push({free:v,x:false});save('list');render(true)}}
 if(f.id==='recForm'){const g=id=>$(id).value.trim();const lines=s=>s.split('\n').map(x=>x.trim()).filter(Boolean);
  const rec={own:1,t:g('f_t'),s:g('f_s'),c:$('f_c').value,m:Math.max(1,+g('f_m')||10),n:Math.max(1,+g('f_n')||1),o:$('f_o').checked?1:0,ing:lines($('f_i').value),p:lines($('f_p').value),tip:g('f_tip')};
  if(!rec.t||!rec.p.length){toast(tx(T.need));return}
  const id=f.dataset.id;if(id){rec.id=id;st.own=st.own.map(r=>r.id===id?rec:r)}else{rec.id='sajat-'+Date.now().toString(36);st.own.push(rec)}
  save('own');toast(tx(T.saved));location.hash='#/r/'+rec.id}});
window.addEventListener('hashchange',()=>render());
let deferred=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});

render();
const standalone=window.matchMedia&&matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(!LS.get('intro',0)&&!standalone)setTimeout(install,600);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
})();
