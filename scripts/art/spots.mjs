// Small drawings for the pages around the calendar. Each entry: draw, width, height, and k, how coarse the paint and line are.
import {K,C,at,temple,shikhara,house,tree} from './folk.mjs';
import {hills,peak,birds} from './scenes.mjs';
import {yak,rhino,cow,palm,taraiHouse,janaki,stupa,prayer,kite} from './nature.mjs';
import {pages} from './pages.mjs';
const G=206;
export const spots={...pages,
// The country from Sagarmatha on the left to the Tarai on the right, for the foot of every page.
skyline:{w:1600,h:220,k:.42,draw:()=>{
 let s=peak(`M-20 ${G}V128L52 92L104 116L176 34L196 14L222 46L262 78L306 58L356 104L420 82L492 132L560 118L640 164V${G}Z`,'#e6edf8')+C(`M196 14L222 46L262 78L250 120L214 78L190 112ZM306 58L356 104L346 140L314 104ZM52 92L104 116L92 146L60 122Z`,'#9db4dc',.8)+K('M196 14L190 112M306 58L314 104M204 34l14 12M206 52l24 16M208 70l30 18',1);
 s+=hills(`M300 ${G}Q420 142 540 152T780 140T1010 168L1080 ${G}Z`,'#9dbb7c')+hills(`M430 ${G}Q560 172 700 176T960 178T1120 ${G}Z`,'#b9cc8f');
 s+=prayer(286,150,430,154,14,8)+at(286,G,.5,stupa())+at(392,G,.42,yak());
 s+=at(500,G-10,.5,house(150,{}))+tree(486,G-6,.5)+tree(596,G-6,.42,'#83a659');
 s+=at(706,G,.62,temple(3))+at(800,G,.5,shikhara())+at(636,G-2,.5,house(130,{b:'#d59a78',a:'#c9785a',r:'#c65a3c'}))+at(858,G-2,.5,house(130,{b:'#f3d9bd',a:'#c9785a',r:'#c65a3c'}));
 s+=tree(962,G-2,.6)+tree(990,G-2,.44,'#83a659')+at(1024,G,.42,cow());
 s+=at(1220,G,.46,janaki())+palm(1078,G,.62)+palm(1362,G,.7);
 s+=at(1408,G,.5,taraiHouse(170))+at(1546,G,.46,rhino(),0,-1);
 s+=birds([[120,40],[146,28],[610,60],[1120,64],[1148,52]])+at(930,60,.5,kite(0,0,1,'#e4463b','#edb63a'))+K('M934 74Q960 130 966 170',.9);
 return s+K(`M0 ${G}Q400 ${G-3} 800 ${G}T1600 ${G}`,1.6)}},
};
