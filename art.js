// SebiCraft Kitchen – pixeles rajzok és világok (saját rajzok)
(function(){
const P={W:'#ffffff',S:'#f2c19b',K:'#1d1a24',B:'#2f7fd8',N:'#27306b',G:'#9aa3ad',D:'#1d1a24',Y:'#ffd23f',R:'#e5383b',T:'#e3a857',C:'#5a3416',L:'#46b03a',O:'#8b5a2b',P:'#f48fb1',E:'#7a4e24',V:'#8e5cd9',A:'#cfd6dd',X:'#120a24',M:'#ff6b00',Q:'#0a84ff',Z:'#39ff7a',H:'#b0b8c4'};
function spr(rows,px,cls){const w=Math.max(...rows.map(r=>r.length)),h=rows.length;let r='';
 rows.forEach((row,y)=>{[...row.padEnd(w,'.')].forEach((c,x)=>{if(P[c])r+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${P[c]}"/>`})});
 return `<svg class="${cls||'spr'}" width="${w*px}" height="${h*px}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`}
const S={
RIDER:["......WWWW",".....WWWWWW",".....WWWWWW","......WWWW",".....KKKKKK",".....SSSSKS",".....SSSSSS",".....SSSSRS","......BBBB..YYY",".....BBBBBBSS.G",".....BBBBBB...G",".....BBBBBB...G","......NNNN....G","......NN.NN...G","......NN..NN..G","....KKKK..KKK.G","..GGGGGGGGGGGGGY",".DDD.........DDD","DDADD.......DDADD",".DDD.........DDD"],
WIZ:["......V",".....VVV","....VVYVV","...VVVVVVV","..VVVVVVVVV","....SSSSSK","....SSSSSS....Y","....SSSRSS...YWY",".....VVVV.....Y","....VVVVVVSS.K","....VVVVVV..K","....VVVVVV","....VVVVVV","...VVVVVVVV","...KKK..KKK"],
CASTLE:["X.....X.....X","XX...XXX...XX","XX...XXX...XX","XXXXXXXXXXXXX","XXYXXXXXXXYXX","XXXXXXYXXXXXX","XXXXXXXXXXXXX","XXXXXX.XXXXXX"],
OWL:[".O..O.","OOOOOO","OWKWKO","OOYYOO",".OOOO.","..YY.."],
MOTO:["......RRR",".....RRRRR",".....RRKKR","......BBB...G",".....BBBBBGG","..BBBBBBB",".MMMMMMMMMMMMMM","MMMYMMMMMMMMMMMM",".DDD.......DDD","DDADD.....DDADD",".DDD.......DDD"],
FLAG:["KWKWK","WKWKW","KWKWK","K","K","K","K"],
HAT:["...V","..VVV",".VVYVV","VVVVVVV"],
SCOOT:["......YYY","........G","........G","........G","........G","GGGGGGGGG","DD.....DD"],
BLOCK:["LLLLLLLL","LLELLLEL","OOOEOOOO","OEOOOOEO","OOOOEOOO","OOEOOOOO","EOOOOOEO","OOOOOOOO"],
WAND:["......Y",".....YWY","......Y",".....K","....K","...K","..K",".K"],
LAP:["",".AAAAAA.",".ABBBBA.",".ABBBBA.",".AAAAAA.","GGGGGGGG","GKGKGKGG"],
BOLT:["....YY","...YY","..YY",".YYYYY","...YY","..YY",".YY","Y"],
LOCK:["..KKKK",".K....K",".K....K","KKKKKKKK","KYYYYYYK","KYYKKYYK","KYYYYYYK","KKKKKKKK"],
HEART:["",".RR..RR.","RRRRRRRR","RRRRRRRR",".RRRRRR.","..RRRR..","...RR"],
HEARTO:["",".KK..KK.","K..KK..K","K......K",".K....K.","..K..K..","...KK"],
DICE:["KKKKKKKK","KWWWWWWK","KWKWWKWK","KWWWWWWK","KWWKWWWK","KWKWWKWK","KWWWWWWK","KKKKKKKK"],
LIST:["KKKKKK","KWWWWK","KWKKWK","KWWWWK","KWKKWK","KWWWWK","KWKKWK","KKKKKK"],
CLOCK:["..KKKK",".KWWWWK","KWWKWWWK","KWWKWWWK","KWWKKKWK","KWWWWWWK",".KWWWWK","..KKKK"],
STAR:["...YY","...YY","YYYYYYYY",".YYYYYY","..YYYY",".YY..YY","YY....YY"],
PLUS:["...LL","...LL","...LL","LLLLLLLL","LLLLLLLL","...LL","...LL","...LL"],
OVEN:["KKKKKKKK","KRKYKAAK","KKKKKKKK","KAAAAAAK","KAMMMMAK","KAMMMMAK","KAAAAAAK","KKKKKKKK"],
NOOVEN:["KKKKKKKK","KRKYKAAK","KKKKKKKK","KAAAAAAK","KAAAAAAK","KAAAAAAK","KAAAAAAK","KKKKKKKK"],
TROPHY:["YYYYYYYY","YYYYYYYY",".YYYYYY.","..YYYY","...YY","...YY","..YYYY",".KKKKKK"]};
const IC={
pasta:["",".YYYYYY.","YRYYRYYY","WWWWWWWW",".WWWWWW.","..WWWW.."],
csirke:["....TTT","...TTTTT","...TTTTT","....TTT","...W","..W",".WW","WW"],
street:["..TTTT",".TTTTTT.","LLLLLLLL","RRRRRRRR","CCCCCCCC",".TTTTTT."],
reggeli:["...RR","..TTTT",".TTTTTT.","CCCCCCCC",".TTTTTT.","CCCCCCCC","WWWWWWWW"],
suti:["..PPPP",".PPRPPP.","PPPPPPPP","OTOTOTOT",".OTOTOT.",".OTOTOT."],
fozelek:["...LL","KKKKKKKK","LLLLLLLL",".KKKKKK.",".KKKKKK.",".KKKKKK."],
vilag:["....L","...L","..RRR",".RRRR","RRRR","RRR"],
sajat:["..WWWW",".WWWWWW","..WWWW","..SSSS","..SSSS","..SSSS"]};
const SKINS=[
 {id:'block',col:'#46b03a',name:["Kocka","Blocks","Blocchi"],ic:S.BLOCK,hero:S.RIDER},
 {id:'wizard',col:'#5a2fa0',name:["Varázs","Magic","Magia"],ic:S.HAT,hero:S.WIZ},
 {id:'scooter',col:'#0a84ff',name:["Roller","Scooter","Roller"],ic:S.SCOOT,hero:null},
 {id:'motor',col:'#ff6b00',name:["E-motor","E-moto","E-moto"],ic:S.BOLT,hero:S.MOTO},
 {id:'pc',col:'#0d1117',name:["Gép","Computer","Computer"],ic:S.LAP,hero:S.LAP}];
S.RIDER2=S.RIDER.map((r,i)=>i<4?r.replace(/W/g,i<3?'Q':'.'):r);
SKINS[2].hero=S.RIDER2;
function stars(){let r='',z=7;for(let i=0;i<24;i++){z=z*16807%2147483647;const x=z%600;z=z*16807%2147483647;const y=z%120;r+=`<rect class="twk" x="${x}" y="${y}" width="3" height="3" fill="#fff" style="animation-delay:${(i%7)*.3}s"/>`}return `<svg class="abs" style="left:0;top:0" width="600" height="130">${r}</svg>`}
const pos=(svg,st)=>svg.replace('<svg',`<svg style="position:absolute;${st}"`);
function scene(skin,term){
 if(skin==='wizard')return `<div class="scene sky-wiz">${stars()}<svg style="position:absolute;right:40px;top:16px" width="40" height="40"><circle cx="20" cy="20" r="16" fill="#fff4c2"/><circle cx="28" cy="14" r="14" fill="#2c1856"/></svg>${pos(spr(S.CASTLE,9),'right:14px;bottom:0')}${pos(spr(S.OWL,5),'right:150px;bottom:62px')}${pos(spr(S.WIZ,6),'left:34px;bottom:0')}</div>`;
 if(skin==='scooter')return `<div class="scene sky-sc"><svg style="position:absolute;left:0;bottom:30px" width="640" height="90">${[[0,50],[50,80],[120,40],[170,70],[240,55],[300,85],[360,45],[420,70],[480,50],[540,80]].map(([x,h])=>`<rect x="${x}" y="${90-h}" width="52" height="${h}" fill="#b9c7d6"/><rect x="${x+8}" y="${100-h}" width="8" height="8" fill="#fff"/><rect x="${x+30}" y="${100-h}" width="8" height="8" fill="#fff"/>`).join('')}</svg><div class="road"></div><div class="rider fast">${spr(S.RIDER2,4)}</div></div>`;
 if(skin==='motor')return `<div class="scene sky-mo">${pos(spr(S.FLAG,7),'right:30px;bottom:34px')}${pos(spr(S.BOLT,6),'left:30px;top:16px')}<div class="track"></div><div class="rider fast">${spr(S.MOTO,5)}</div></div>`;
 if(skin==='pc')return `<div class="scene sky-pc"><div class="term">${term}<span class="cur"></span></div></div>`;
 return `<div class="scene sky-block">${pos(spr(["..WWWW","WWWWWWWW",".WWWWWW"],6),'left:40px;top:18px')}${pos(spr(["...WWWW","WWWWWWWWWW"],6),'right:30px;top:40px')}<div class="rider">${spr(S.RIDER,4)}</div><div class="ground"></div></div>`}
window.ART={spr,S,IC,SKINS,scene};
})();
