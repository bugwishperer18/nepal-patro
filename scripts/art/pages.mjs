// Drawings for the pages around the calendar: one scene per page, then small objects for festivals, tools and rashi.
import {F,C,S,K,at,circ,ell,fig,HAT,tree,house,yo,sel,steam,marigold,garland,bunting,struts,roof,rath} from './folk.mjs';
import {cast} from './cast.mjs';
import {hills,peak,birds,nanglo,pot,table,paper,guras} from './scenes.mjs';
import {cow,dog,danphe,cloud,stupa,prayer,diyo,kite} from './nature.mjs';

const RED='#c8202f',GOLD='#edb63a',BLUE='#4f7fb8',GREEN='#6d9a4c',WOOD='#a8652f',CLAY='#c9693f',CREAM='#f7ecd6';
const range=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const dot=(x,y,w=4)=>K(`M${x} ${y}h.1`,w);
const star=(x,y,r,c=GOLD)=>F(range(10,i=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;return`${i?'L':'M'}${(x+Math.cos(a)*q).toFixed(1)} ${(y+Math.sin(a)*q).toFixed(1)}`})+'Z',c,1.6);
const sun=(x,y,r)=>K(range(12,i=>{const a=i*Math.PI/6;return`M${(x+Math.cos(a)*r*1.3).toFixed(1)} ${(y+Math.sin(a)*r*1.3).toFixed(1)}L${(x+Math.cos(a)*r*1.62).toFixed(1)} ${(y+Math.sin(a)*r*1.62).toFixed(1)}`}),2)+F(circ(x,y,r),GOLD);
const moon=(x,y,r)=>F(`M${x+r*.3} ${y-r}A${r} ${r} 0 1 0 ${x+r*.95} ${y+r*.35}A${r*.8} ${r*.8} 0 0 1 ${x+r*.3} ${y-r}Z`,'#f3dfa2');
const coins=(x,y,n)=>range(n,i=>F(ell(x+(i%2)*2,y-i*6,15,6),GOLD,1.6));
const ground=(x1,x2,y,c='#dcae7c')=>C(`M${x1} ${y}Q${(x1+x2)/2} ${y-8} ${x2} ${y}L${x2-26} ${y+18}Q${(x1+x2)/2} ${y+26} ${x1+20} ${y+16}Z`,c,.6);
// Brass water jug with a spout.
const karuwa=()=>F('M-20 0H20L14 -10H-14Z','#d79a35')+F('M22 -40C34 -40 38 -54 34 -70L42 -72C48 -50 42 -28 20 -26Z','#d79a35')+F('M-14 -10C-38 -20 -36 -52 -12 -60H12C36 -52 38 -20 14 -10Z',GOLD)+F('M-9 -60L-7 -82H7L9 -60Z',GOLD)+F('M-14 -82H14L10 -91H-10Z','#d79a35')+C('M12 -60C36 -52 38 -20 14 -10H2C22 -22 22 -46 6 -60Z','#8a4a17',.3)+K('M-28 -40Q0 -32 28 -40M-26 -30Q0 -22 26 -30',1.4);
const leaf=(x,y,c,rows=4)=>at(x,y,1,F('M-34 -44H34L32 44H-32Z','#fffaf0')+F('M-34 -44H34L33 -24H-33Z',c)+K('M-18 -50v12M18 -50v12',3)+range(rows*4,i=>i===6?'':dot(-21+(i%4)*14,-12+(i/4|0)*15,3.4))+S(circ(7,3,8.5),RED,3));
const thread=(d)=>S(d,RED,3.4)+K(d,.8);
const basket=(x,y,s=1)=>at(x,y,s,F('M-34 -48H34L24 0H-24Z','#d6a45c')+K('M-31 -36L-20 0M-18 -48L-8 0M0 -48V0M18 -48L8 0M31 -36L20 0M-32 -34H32M-29 -20H29M-26 -8H26',1.2)+F(ell(0,-48,35,8),'#b98140'));
const veg={tomato:(x,y,r=9)=>F(circ(x,y,r),'#d8402f',1.7)+K(`M${x-4} ${y-r+1}l4 3 5 -4M${x} ${y-r+3}v-5`,1.4),
 radish:(x,y)=>F(`M${x-5} ${y-14}Q${x-8} ${y+6} ${x} ${y+20}Q${x+8} ${y+6} ${x+5} ${y-14}Z`,'#fbf4e4',1.7)+F(`M${x} ${y-13}Q${x-18} ${y-26} ${x-8} ${y-38}Q${x} ${y-32} ${x+2} ${y-40}Q${x+16} ${y-30} ${x} ${y-13}Z`,GREEN,1.6),
 greens:(x,y)=>F(`M${x} ${y+6}Q${x-24} ${y-4} ${x-18} ${y-22}Q${x-10} ${y-20} ${x-7} ${y-30}Q${x} ${y-22} ${x+6} ${y-32}Q${x+10} ${y-20} ${x+19} ${y-22}Q${x+22} ${y-2} ${x} ${y+6}Z`,GREEN,1.7)+K(`M${x} ${y+4}V${y-20}M${x-2} ${y-4}l-10 -9M${x+2} ${y-6}l9 -9`,1.2),
 aubergine:(x,y)=>F(`M${x-4} ${y-12}C${x-14} ${y-2} ${x-12} ${y+16} ${x} ${y+17}S${x+13} ${y-4} ${x+5} ${y-12}Z`,'#6d4488',1.7)+F(`M${x-7} ${y-10}Q${x} ${y-20} ${x+8} ${y-10}Z`,GREEN,1.5)};
const scales=(x,y,s=1)=>at(x,y,s,K('M0 -62V-84M-44 -58Q0 -70 44 -58',2.8)+K('M-44 -58L-62 -22M-44 -58L-26 -22M44 -58L26 -22M44 -58L62 -22',1.3)+F('M-66 -22H-22Q-28 -4 -44 -4T-66 -22Z',GOLD)+F('M22 -22H66Q60 -4 44 -4T22 -22Z',GOLD)+F(circ(0,-62,5),GOLD,1.7));
const kalash=()=>F('M-18 0H18L13 -8H-13Z','#c9762c')+F('M-13 -8C-36 -18 -32 -48 -12 -54H12C32 -48 36 -18 13 -8Z','#d8892f')+F('M-16 -54H16V-61H-16Z',GOLD)+F('M0 -60Q-30 -62 -30 -84Q-10 -84 0 -62ZM0 -60Q30 -62 30 -84Q10 -84 0 -62Z',GREEN,1.7)+F('M-15 -66C-15 -92 15 -92 15 -66Q0 -58 -15 -66Z','#9a6237')+S('M-24 -34Q0 -26 24 -34',RED,5);
const doko=()=>basket(0,0,1.2)+veg.radish(-20,-72)+veg.greens(4,-58)+veg.tomato(22,-62,10)+veg.aubergine(-4,-64);
const almanac=()=>F('M0 -8Q-28 -24 -58 -12V-64Q-28 -76 0 -60Z','#fffaf0')+F('M0 -8Q28 -24 58 -12V-64Q28 -76 0 -60Z','#fffaf0')+K('M-46 -54q16 -5 34 0M-46 -44q16 -5 34 0M-46 -34q16 -5 34 0M-46 -25q16 -5 34 0',1.4)+S(circ(29,-40,13),RED,2.6)+K('M29 -53V-27M16 -40H42M20 -49L38 -31M38 -49L20 -31',1.1);
// Painted truck, facing right, wheels on y=0.
const wheel=x=>F(circ(x,-15,15),'#4a3340')+F(circ(x,-15,6),GOLD,1.6);
const truck=()=>F('M-96 -20H92V-32H-96Z','#5a4350')+F('M-96 -32V-104H30V-32Z','#d8413a')+S('M-92 -44H26M-92 -92H26',GOLD,6)+range(4,i=>F(`M${-78+i*27} -68l11 -13 11 13 -11 13z`,i%2?BLUE:GOLD,1.6))+F('M34 -32V-112Q36 -120 46 -120H74Q82 -120 84 -110L88 -72Q98 -70 98 -58V-32Z',BLUE)+F('M46 -76V-108H72L77 -76Z','#e6f0f8')+F('M34 -120Q58 -142 84 -118Z',GOLD)+star(59,-126,6,RED)+garland(40,-72,88,-72,8,7,3.4)+F(circ(92,-48,5),'#fff3c4',1.6)+K('M56 -60h9M34 -64H88',1.6)+wheel(-66)+wheel(-30)+wheel(66)+at(-34,-108,1,F('M-30 4C-34 -16 -10 -24 0 -18S34 -18 30 4Z','#d6a45c')+K('M-18 -10L-10 4M0 -17V4M18 -13L10 4',1.2));
const khutruke=()=>F('M-30 0C-52 -14 -50 -58 -14 -66Q0 -82 14 -66C50 -58 52 -14 30 0Z',CLAY)+K('M-11 -50h22',4.5)+K('M-40 -36Q0 -24 40 -36M-39 -26Q0 -14 39 -26',1.4)+C('M14 -66C50 -58 52 -14 30 0H14C36 -20 34 -50 14 -66Z','#5a2a2a',.22);
const rope=()=>range(4,i=>F(ell(0,-6-i*8,40-i*2,13),i%2?'#d9b98a':'#e6cda2',1.8))+F(ell(0,-31,18,5),'#a07a48',1.6)+K('M38 -8Q60 0 66 -14',4)+range(6,i=>K(`M${-32+i*12} ${2-(i%2)}l6 -5`,1.2));

// Scenes beside the page headings.
const hero={
events:()=>bunting(10,40,470,30,13,22,[RED,GOLD,BLUE,GREEN])+paper(330,96,1.3,'#e4463b',GOLD)+paper(424,130,.8,BLUE,'#fff')+K('M326 128Q300 190 232 176M423 150Q400 210 262 190',1)+ground(90,420,226,'#b9cc8f')+at(210,186,.6,cast.kidG({look:.6,aL:[-30,-50,-36,-80],aR:[30,-26,40,-16]}))+at(262,186,.62,cast.kidB({look:.5,aL:[-26,-26,-40,-14],aR:[26,-50,8,-14]}))+at(360,232,.62,dog()),
tools:()=>ground(40,440,214)+at(120,214,1.25,karuwa())+at(262,222,1.25,almanac())+at(382,220,.95,rope())+coins(182,218,3)+coins(206,224,2),
rates:()=>ground(20,460,232)+at(136,158,.86,cast.sherpa({look:.5,aL:[-30,-26,-20,-8],aR:[36,-30,62,-34]}))+at(346,158,.86,cast.elder({look:-.5,aL:[-36,-28,-60,-32],aR:[30,-28,20,-12]}))+F('M196 152H440V166H196Z','#c98a4f')+F('M206 166H430V236H206Z',WOOD)+range(4,i=>F(`M${216+i*54} 176h42v48h-42z`,'#c98a4f',1.5)+K(`M${216+i*54} 176l42 48M${258+i*54} 176l-42 48`,1))+coins(228,150,4)+coins(262,150,2)+F('M392 150v-16h34v16z','#cfe0d0',1.6)+K('M398 142h22',1.2),
gold:()=>ground(20,450,230)+at(170,184,.94,cast.elder({look:.4,low:{t:'sit',c:'#4a4f78'},aL:[-34,-26,-22,0],aR:[40,-46,66,-66]}))+scales(238,208,.92)+F('M318 214H440L428 228H330Z','#8c2a3a')+range(3,i=>S(ell(346+i*25,200,12,14),GOLD,5)+K(ell(346+i*25,200,14.5,16.5),1.3)+K(ell(346+i*25,200,9,11),1.1))+coins(424,212,2),
market:()=>ground(10,470,234)+at(208,196,.92,cast.tharu({look:.4,low:{t:'sit',c:RED,dots:'#f3dfa2'},aL:[-36,-26,-50,6],aR:[40,-36,62,-14]}))+at(96,230,1,doko())+basket(318,232,.92)+veg.tomato(300,188)+veg.tomato(319,184)+veg.tomato(337,188)+veg.tomato(310,176,8)+veg.tomato(328,174,8)+basket(400,234,.86)+veg.aubergine(384,190)+veg.greens(406,198)+veg.radish(420,192),
fuel:()=>peak('M30 170L110 92L150 122L214 44L262 98L300 74L400 170Z','#e6edf8')+C('M214 44L262 98L240 140L214 96ZM110 92L150 122L136 150Z','#9db4dc',.8)+hills('M0 214Q110 130 230 160T480 128V214Z','#9dbb7c')+tree(66,204,.6)+tree(440,166,.6,'#83a659')+F('M0 216Q240 196 480 216V236Q240 220 0 240Z','#cdbba6')+K('M40 226q30 -4 50 -5M150 218h50M270 217h50M390 222l46 5',1.6)+at(236,217,.98,truck())+birds([[320,48],[348,36]]),
horoscope:()=>C('M20 120Q80 10 250 16T460 110V190H20Z','#7486bd',.62)+[[70,80,8],[130,44,10],[206,58,7],[272,34,9],[352,58,11],[420,98,8],[90,130,6],[388,140,6]].map(p=>star(...p)).join('')+K('M78 78L122 48M140 46L199 57M213 56L263 36M281 36L342 55M361 62L414 94',1.2)+moon(308,92,20)+ground(80,420,234)+at(214,186,.92,cast.elder({look:.5,low:{t:'sit',c:'#efe6d4'},aL:[-34,-26,-20,2],aR:[38,-52,54,-86]}))+at(330,232,.86,almanac())+diyo(134,234,.8),
converter:()=>ground(60,430,236)+at(124,120,1.42,leaf(0,0,RED))+at(362,120,1.42,leaf(0,0,BLUE))+thread('M134 126C190 96 190 196 236 176S290 80 372 126')+at(240,192,.5,cast.kidG({look:.5,aL:[-34,-34,-46,-26],aR:[34,-34,40,-30]})),
land:()=>hills('M0 120Q120 50 250 76T480 50V150H0Z','#b9cc8f')+at(330,96,.42,house(150,{}))+tree(312,98,.45)+range(4,i=>F(`M${-6+i*4} ${238-0}V${128+i*22}Q${120+i*6} ${100+i*26} ${250} ${118+i*24}T486 ${98+i*27}V238Z`,['#cfd98a','#9dbb7c','#d9cf7a','#83a659'][i],1.8))+K('M60 146l3 -8M100 140l3 -8M150 138l3 -8M330 134l3 -8M380 126l3 -8M60 172l3 -8M330 162l3 -8M390 154l3 -8',1.3)+at(112,168,.56,cast.gurung({look:.5,aL:[-30,-26,-24,-6],aR:[36,-28,56,-20]}))+at(372,164,.56,cast.newarF({look:-.5,aL:[-36,-28,-56,-20],aR:[30,-28,24,-8]}))+S('M142 157Q240 178 342 153','#f3e6cc',4)+K('M142 157Q240 178 342 153',1.5)+K('M182 160v9M222 164v9M262 164v9M302 158v9',1.6),
finance:()=>ground(10,470,234)+at(108,178,.84,cast.magar({look:.5,low:{t:'sit',c:'#4a4f78'},aL:[-34,-26,-20,2],aR:[38,-30,58,-10]}))+at(372,178,.84,cast.newarF({look:-.5,low:{t:'sit',c:'#26202a'},aL:[-38,-30,-58,-12],aR:[34,-26,20,2]}))+at(266,152,.7,cast.kidG({look:-.4,aL:[-34,-50,-52,-46],aR:[30,-26,28,-4]}))+at(150,240,1,table(180))+at(212,176,.6,khutruke())+coins(176,176,3)+F('M290 177l30 -3 3 -13 -30 3z','#fffaf0',1.7)+K('M298 169l17 -2',1.2),
sait:()=>ground(40,440,234)+F('M92 232V74H106V232ZM374 232V74H388V232Z',WOOD)+F('M74 74Q240 10 406 74L392 88H88Z',RED)+S('M90 80H390',GOLD,5)+garland(106,92,240,86,26,13,6.5)+garland(240,86,374,92,26,13,6.5)+range(7,i=>marigold(112,112+i*15,6)+marigold(368,112+i*15,6))+F('M184 232H296L284 210H196Z','#c9785a')+F('M240 158C262 184 264 204 248 212H230C216 204 224 184 240 158Z','#f08a1d')+C('M240 180C250 194 250 206 244 210H234C228 204 232 192 240 180Z','#ffd36a')+at(152,232,.74,kalash())+at(328,232,.74,kalash()),
empty:()=>ground(40,280,170)+at(120,170,.95,dog())+basket(216,170,.8)
};
// Small objects, centred on a 120 by 120 square with the ground at y=104.
const small={
'fest-yomari':()=>yo(42,82,1.1)+yo(80,82,1.1)+yo(61,66,1.2)+at(61,102,.6,nanglo(84,18))+steam(56,36),
'fest-star':()=>tree(60,108,.82)+star(60,18,10)+[[44,46],[72,40],[60,60],[80,62]].map(([x,y])=>F(circ(x,y,4),RED,1.4)).join(''),
'fest-lhosar':()=>at(60,106,.42,stupa())+prayer(4,30,116,26,12,8),
'fest-khukuri':()=>at(60,62,1,F('M12 -13C-10 -28 -40 -22 -56 16C-40 24 -26 18 -18 6C-10 -4 0 -2 12 3Z','#dfe6ee')+F('M12 -11L50 6L46 20L12 2Z',WOOD)+S('M24 -4l-4 9M36 2l-4 9',GOLD,3.4)+K('M4 -11C-14 -20 -36 -14 -48 10',1.2),-8)+at(60,106,.5,marigold(0,0,14)+marigold(-34,2,12)+marigold(34,2,12)),
'fest-feast':()=>at(60,92,.62,nanglo(84,28))+sel(40,82,.72)+sel(76,86,.7)+at(62,72,.5,pot())+steam(58,34),
'fest-diyo':()=>diyo(60,92,1.7)+diyo(24,106,.8)+diyo(98,106,.8),
'fest-book':()=>at(58,106,.92,almanac())+at(86,48,1,F('M-4 40C-14 10 0 -26 18 -36C24 -10 18 20 -4 40Z',BLUE)+K('M-6 44C2 14 10 -8 16 -30',1.4)),
'fest-trishul':()=>K('M46 108V20',4.4)+F('M22 22C20 48 34 54 46 54S72 48 70 22L64 34C62 44 54 46 46 46S30 44 28 34Z',GOLD,1.8)+F('M41 46L46 12L51 46Z',GOLD,1.8)+at(74,72,1,F('M-16 -18H16L4 0L16 18H-16L-4 0Z',CLAY)+S('M-5 0H5',RED,5)+K('M16 -2Q28 4 24 12',1.6),-14)+F(circ(24.500,14.500,3),GOLD,1.2),
'fest-colours':()=>[['#d8413a',30],['#4f9b52',62],['#e89a2e',94]].map(([c,x])=>F(`M${x-15} 84Q${x} 48 ${x+15} 84Z`,c)+F(`M${x-18} 84H${x+18}Q${x+14} 104 ${x} 104T${x-18} 84Z`,GOLD)).join('')+C(circ(28,34,13),'#7a4fa0',.6)+C(circ(74,26,16),'#e0508a',.55)+C(circ(98,48,8),BLUE,.6),
'fest-kite':()=>paper(62,44,1.35,'#e4463b',GOLD)+K('M54 78Q30 88 34 110',1.3),
'fest-tika':()=>F('M20 78H100Q92 104 60 104T20 78Z',GOLD)+F('M30 78Q40 56 58 78Z','#d8303a')+range(9,i=>S(`M${70+i*2.5} 78Q${66+i*4} 52 ${58+i*7} ${26+(i%3)*5}`,'#d9c24a',3)+K(`M${70+i*2.5} 78Q${66+i*4} 52 ${58+i*7} ${26+(i%3)*5}`,1)),
'fest-sun':()=>sun(60,50,22)+S('M14 92q12 -8 24 0t24 0t24 0t22 0M24 104q12 -8 24 0t24 0t22 0',BLUE,4)+K('M14 92q12 -8 24 0t24 0t24 0t22 0',1.4),
'fest-moon':()=>C(circ(60,58,46),'#7486bd',.5)+moon(56,56,28)+star(88,36,8)+star(94,76,6),
'fest-thread':()=>S(ell(60,60,38,30),RED,6)+S(ell(60,60,38,30),GOLD,2)+K(ell(60,60,41,33),1.3)+marigold(60,92,16)+F(circ(60,92,6),RED,1.4)+K('M22 60Q8 80 14 100M98 60Q112 80 106 100',2),
'fest-cow':()=>at(52,106,.78,cow())+marigold(92,34,5),
'fest-bangles':()=>[[44,60,RED],[62,68,GREEN],[80,60,RED]].map(([x,y,c])=>S(ell(x,y,24,30),c,5)+K(ell(x,y,27,33),1.3)+K(ell(x,y,21,27),1.1)).join(''),
'fest-rath':()=>at(56,106,.27,rath()),
'fest-stupa':()=>at(60,106,.5,stupa()),
'fest-flute':()=>at(60,74,1,F('M-50 -5H50V5H-50Z','#d9a24b')+K('M-20 0h.1M-6 0h.1M8 0h.1M22 0h.1',4)+S('M38 -5V5M-38 -5V5',RED,4),-18)+at(78,42,1,F('M-8 36C-30 0 -12 -30 6 -32C24 -24 20 10 -8 36Z','#4f9b72')+F(ell(2,-10,9,12),BLUE,1.5)+F(circ(3,-9,4),GOLD,1.2),16),
'fest-guras':()=>guras(60,58,.92),
'fest-tree':()=>tree(60,108,.9)+birds([[22,26],[100,34]]),
'fest-marigold':()=>marigold(60,46,20)+marigold(34,78,16)+marigold(86,78,16)+F('M60 66Q50 90 60 106Q72 90 60 66Z',GREEN),
'tool-converter':()=>at(40,54,.86,leaf(0,0,RED,3))+at(82,68,.86,leaf(0,0,BLUE,3)),
'tool-land':()=>at(52,98,.86,rope()),
'tool-finance':()=>at(54,102,.9,khutruke())+coins(100,102,2),
'tool-gold':()=>[[44,52],[76,52]].map(([x,y])=>S(ell(x,y,20,24),GOLD,8)+K(ell(x,y,24.5,28.5),1.5)+K(ell(x,y,15.500,19.5),1.3)).join('')+coins(60,102,3),
'tool-sait':()=>at(60,104,1.08,kalash()),
'tool-panchang':()=>sun(44,46,18)+moon(82,76,20),
'tool-horoscope':()=>star(60,52,26)+star(24,30,8)+star(98,28,9)+star(26,92,8)+star(96,92,7)+K('M32 34L42 44M90 34L78 44M34 88L46 74M90 88L76 74',1.2),
'tool-market':()=>at(60,106,.84,doko()),
'tool-fuel':()=>F('M28 106V34H76L92 50V106Z',RED)+F('M40 34V20H64V34',WOOD,1.8)+F('M76 34L92 18L100 26L88 46Z',GOLD,1.8)+S('M42 54L78 92M78 54L42 92',GOLD,5)+K('M42 54L78 92M78 54L42 92',1)
};
// Twelve rashi, drawn on the same square.
const horn=(s,c='#e6cda2')=>F(`M${60+s*18} 40C${60+s*50} 14 ${60+s*62} 60 ${60+s*36} 66C${60+s*50} 48 ${60+s*36} 38 ${60+s*22} 54Z`,c);
const eyes=(x1,x2,y)=>K(`M${x1-5} ${y}q5 5 10 0M${x2-5} ${y}q5 5 10 0`,2.4);
const fish=(c)=>F('M-38 0C-22 -20 14 -20 28 0C14 20 -22 20 -38 0Z',c)+F('M24 0L44 -15Q38 0 44 15Z',GOLD)+F('M-4 -15Q6 -28 14 -12Z',GOLD,1.6)+dot(-24,-3,4.4)+K('M-14 -9q6 9 0 18M-2 -10q6 10 0 20M10 -9q5 9 0 18',1.3);
const rashi={
mesh:()=>F('M38 38Q60 22 82 38C86 64 76 98 60 102C44 98 34 64 38 38Z',CREAM)+[[46,34],[60,28],[74,34]].map(([x,y])=>F(circ(x,y,10),'#fffaf0',1.8)).join('')+horn(-1)+horn(1)+eyes(50,70,62)+K('M54 88q6 5 12 0M56 82l4 3 4 -3',2),
brish:()=>F('M36 44C18 36 12 20 20 8C24 24 36 30 48 32ZM84 44C102 36 108 20 100 8C96 24 84 30 72 32Z','#e6cda2')+F('M34 50L10 54Q18 68 36 62ZM86 50L110 54Q102 68 84 62Z','#b8785a')+F('M36 38Q60 24 84 38C88 60 80 78 78 88Q60 108 42 88C40 78 32 60 36 38Z','#b8785a')+F(ell(60,90,19,13),CREAM)+dot(53,89,4.6)+dot(67,89,4.6)+eyes(48,72,58)+C(ell(60,44,4,8),RED),
mithun:()=>at(38,68,.47,cast.kidG({look:.6,aR:[30,-30,48,-34]}))+at(82,68,.47,cast.kidB({look:-.6,aL:[-30,-30,-48,-34]})),
karkat:()=>K('M34 76L14 70M34 84L12 88M38 92L20 104M86 76L106 70M86 84L108 88M82 92L100 104',3.4)+F('M34 60C14 56 10 34 24 24L30 38L38 24C48 38 44 52 38 60ZM86 60C106 56 110 34 96 24L90 38L82 24C72 38 76 52 82 60Z','#d8553f')+F(ell(60,78,32,23),'#d8553f')+K('M50 58V48M70 58V48',2.4)+F(circ(50,46,4.6),'#fff',1.6)+F(circ(70,46,4.6),'#fff',1.6)+dot(50,46,3)+dot(70,46,3)+K('M52 82q8 7 16 0',2.2),
singha:()=>F(range(12,i=>{const a=i*Math.PI/6,b=a+Math.PI/12;return`${i?'':`M${60+44} 60`}Q${(60+Math.cos(b)*60).toFixed(1)} ${(60+Math.sin(b)*60).toFixed(1)} ${(60+Math.cos(a+Math.PI/6)*44).toFixed(1)} ${(60+Math.sin(a+Math.PI/6)*44).toFixed(1)}`})+'Z','#c9762c')+F(circ(38,38,8),GOLD,1.8)+F(circ(82,38,8),GOLD,1.8)+F(circ(60,62,30),GOLD)+eyes(48,72,58)+F('M53 68H67L60 76Z','#5a4350',1.4)+K('M60 76V80M60 80q-7 7 -13 1M60 80q7 7 13 1M36 70l12 1M36 78l12 -3M84 70l-12 1M84 78l-12 -3',1.7),
kanya:()=>at(50,66,.5,cast.flute({look:.4,tilt:0,front:null,aL:[-34,-26,-22,-6],aR:[34,-32,38,-44]}))+at(84,42,1,K('M0 34V-8',2)+range(4,i=>F(`M0 ${-4+i*8}q-12 -4 -10 -14q10 2 10 14ZM0 ${-4+i*8}q12 -4 10 -14q-10 2 -10 14Z`,GOLD,1.4))),
tula:()=>at(60,104,.92,K('M0 0V-62',3.4)+F('M-20 4H20L12 -8H-12Z',GOLD))+at(60,98,.92,scales(0,0)),
brischik:()=>K('M40 66L20 52M42 76L18 72M42 86L20 92M74 66L92 58M74 76L96 76M72 86L92 94',3)+S('M62 84C62 112 104 112 102 78C102 60 92 50 84 50',CLAY,10)+K('M62 104C76 114 104 108 107 78C108 58 94 45 84 45M68 90C74 100 96 100 97 78C97 64 90 55 84 55',1.7)+F('M86 42L68 40L82 58Z','#5a4350',1.6)+F(ell(58,74,18,24),CLAY)+K('M42 68Q58 74 74 68M42 78Q58 84 74 78',1.4)+F('M46 54C30 52 22 34 34 20L38 34L48 24C54 36 54 46 50 54ZM66 52C60 44 60 32 68 22L74 32L82 24C86 38 78 50 70 54Z',CLAY)+dot(52,60,3.6)+dot(64,60,3.6),
dhanu:()=>S('M34 14C92 18 104 60 100 90',WOOD,8)+K('M34 10C96 14 109 60 104 91M34 19C88 22 99 60 95 90',1.6)+K('M34 14L100 90',1.6)+K('M18 102L86 32',3.2)+F('M80 26L100 16L92 38Z',GOLD,1.8)+F('M18 102L16 84L30 76L32 90ZM18 102L36 104L44 90L32 90Z',RED,1.6),
makar:()=>F('M4 62L46 50Q72 42 92 56C112 66 112 92 94 100C100 88 92 82 82 86L78 98H68L66 88H44L42 98H32L34 82Q26 74 6 72Z','#7fa06a')+range(6,i=>F(`M${44+i*9} ${50-(i<4?i*1.200:7-i*1.2)}l5 -9 6 9z`,GREEN,1.4))+F(circ(40,48,6),'#fff',1.6)+dot(40,48,3.4)+K('M6 67H36M12 67l3 4 3 -4 3 4 3 -4 3 4',1.5),
kumbha:()=>at(52,62,1.1,F('M-14 34H14L10 28H-10Z',CLAY,1.8)+F('M-10 28C-34 18 -30 -12 -10 -16H10C30 -12 34 18 10 28Z',CLAY)+F('M-15 -16H15V-24H-15Z','#b85a34')+S('M-24 4Q0 14 24 4',CREAM,3),38)+S('M74 34C98 42 100 70 96 102M68 40C86 52 86 78 82 104',BLUE,5)+K('M76 32C102 42 104 70 100 102M66 44C80 54 80 78 77 104',1.4),
meen:()=>at(58,40,.98,fish('#e58a4a'),-8)+at(62,84,.98,fish(BLUE),-8,-1)
};
const entries=(set,name,w,h,k)=>Object.fromEntries(Object.entries(set).map(([n,draw])=>[name(n),{w,h,k,draw}]));
export const pages={...entries(hero,n=>`page-${n}`,480,260,.5),...entries(small,n=>n,120,120,.4),...entries(rashi,n=>`rashi-${n}`,120,120,.4)};
// These run to the edge of the picture, so the paint fades out there.
for(const n of ['page-fuel','page-land'])pages[n].fade=true;
pages['page-empty'].w=300;pages['page-empty'].h=200;
