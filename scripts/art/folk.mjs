// Original outlined figures, instruments, chariot, buildings and food for round 3.
// Every shape is emitted for one of three passes: flat (crisp), ink (white fills, black line) or wash (colour only).
export const M={mode:'flat',ink:'#1d1a24',lw:2.4};
export const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const DK=new Set(['#231a20','#26202a','#2a2430','#3a3444','#4a3340','#3a2a3a','#5a4350','#5a3a4a']);
const n1=n=>+(+n).toFixed(1);
export const F=(d,c,w=M.lw)=>M.mode==='sil'?`<path d="${d}"/>`:M.mode==='flat'?`<path d="${d}" fill="${c}" stroke="${w?M.ink:'none'}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`:M.mode==='ink'?`<path d="${d}" fill="${DK.has(c)?'#4a4250':'#fff'}" stroke="${w?M.ink:'none'}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`:`<path d="${d}" fill="${c}"/>`;
export const C=(d,c,o=1)=>M.mode==='ink'||M.mode==='sil'?'':`<path d="${d}" fill="${c}"${o<1?` opacity="${o}"`:''}/>`;
export const S=(d,c,w,x='')=>M.mode==='ink'||M.mode==='sil'?'':`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
export const K=(d,w=M.lw*.7,x='')=>M.mode==='wash'||M.mode==='sil'?'':`<path d="${d}" fill="none" stroke="${M.ink}" stroke-width="${n1(w)}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
export const circ=(x,y,r)=>`M${n1(x-r)} ${n1(y)}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`;
export const ell=(x,y,a,b)=>`M${n1(x-a)} ${n1(y)}a${a} ${b} 0 1 0 ${2*a} 0a${a} ${b} 0 1 0 ${-2*a} 0Z`;
export const at=(x,y,s,g,r=0,fx=1)=>`<g transform="translate(${n1(x)} ${n1(y)})${r?` rotate(${r})`:''} scale(${n1(s*100)/100*fx} ${n1(s*100)/100})">${g}</g>`;
let uid=0;export const clip=(d,g)=>{const i='q'+M.mode[0]+(++uid);return`<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})">${g}</g>`};
const SK=['#e2ad82','#cf9365','#b87849','#9a5f3a','#ecc09a'];
const HA='#231a20';
// limb: one inked stroke with a coloured stroke inside
const limb=(p,c,w)=>{const d=`M${p[0]} ${p[1]}Q${p[2]} ${p[3]} ${p[4]} ${p[5]}`;const k=M.lw;
 if(M.mode==='wash')return S(d,c,w);
 return`<path d="${d}" fill="none" stroke="${M.ink}" stroke-width="${w+k*2}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${M.mode==='ink'?'#fff':c}" stroke-width="${w}" stroke-linecap="round"/>`};
const hand=(x,y,sk,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a})">${F('M-5 -5C-1 -8 5 -7 7 -3C10 2 8 8 3 9C-3 10 -7 6 -7 1Z',sk,M.lw*.85)}${K('M3 -6Q9 -8 10 -4',M.lw*.7)}</g>`;
export const dhaka=(x,y,w,h,a,b,u=9)=>{let s='';for(let j=0;j*u<h+u;j++)for(let i=0;i*u<w+u;i++){const X=x+i*u+(j%2?u/2:0),Y=y+j*u*.8;s+=C(`M${n1(X)} ${n1(Y-u*.42)}l${n1(u*.36)} ${n1(u*.42)}l${n1(-u*.36)} ${n1(u*.42)}l${n1(-u*.36)} ${n1(-u*.42)}z`,(i+j)%3?a:b)}return s};
export const HAT={
 topi:(c,a,b)=>()=>{const d='M-20 -103C-20 -118 -13 -128 -3 -133C8 -131 19 -121 20 -105Q0 -98 -20 -103Z';return F(d,c)+(a?clip(d,dhaka(-24,-134,50,40,a,b)):'')+F(d,'none',0).replace(/fill="#fff"/,'fill="none"')+(M.mode==='wash'?'':`<path d="${d}" fill="none" stroke="${M.ink}" stroke-width="${M.lw}" stroke-linejoin="round"/>`)+K('M-20 -108Q0 -103 20 -110')},
 wrap:(c,c2)=>()=>F('M-21 -100C-25 -118 -12 -127 1 -127C16 -127 24 -116 21 -100C10 -107 -10 -107 -21 -100Z',c)+S('M-19 -106Q0 -116 20 -106M-14 -116Q2 -124 17 -115',c2,3)+K('M-20 -104Q0 -115 20 -105M-16 -115Q2 -123 18 -114',1.2),
 fur:()=>F('M-24 -101C-26 -112 -18 -116 0 -116S26 -112 24 -101C16 -96 -16 -96 -24 -101Z','#8a5a34')+F('M-17 -114C-15 -128 -6 -131 0 -131S15 -128 17 -114Q0 -119 -17 -114Z','#d8a63a')+K('M-20 -108l2 5M-12 -111l1 6M-3 -112v6M6 -112l-1 6M14 -110l-2 6',1.3),
 woolly:(c,c2)=>()=>F('M-21 -98C-23 -118 -12 -127 0 -127S23 -118 21 -98Q0 -104 -21 -98Z',c)+S('M-20 -108Q0 -114 20 -108',c2,4)+F(circ(0,-130,5.5),c2)+K('M-21 -103Q0 -109 21 -103',1.3)};
const face=(sk,l,o)=>{const x=l*6;return `${C(circ(-10+x,-87,4),'#d8553f',.28)}${C(circ(10+x,-87,4),'#d8553f',.28)}`+
 (o.eyes==='open'?(M.mode==='wash'?'':`<circle cx="${-7.5+x}" cy="-94" r="2.300" fill="${M.ink}"/><circle cx="${7.5+x}" cy="-94" r="2.300" fill="${M.ink}"/>`):K(`M${-11.5+x} -94q4 3.600 8 0M${3.5+x} -94q4 3.600 8 0`,2.1))+
 K(`M${-12+x} -101.500q4.500 -3 8.500 -1M${3.5+x} -102.500q4 -2 8.500 1`,1.7)+K(`M${x+l*1.5} -92q${l<0?-3:3} 4 ${l<0?-.5:.5} 5`,1.3)+
 (o.sing?F(ell(x,-80.5,3.6,3),'#7c2230',1.4):K(`M${-6+x} -82.500q6 5.500 12 0`,2)) +(o.tika?C(ell(x,-104,2.6,3.6),'#c8202f'):'')+(o.must?K(`M${-7+x} -85q3.500 -3 7 -.5q3.500 -2.500 7 .5`,2.4):'')+(o.old?K(`M${-14+x} -90l-2 2M${14+x} -90l2 2`,1.1):'')};
const HAIR={
 bun:(c,l)=>[F(circ(-l*17+(l?0:0),l?-107:-122,8.5),c),1],braid:(c)=>[F('M-16 -92C-28 -76 -26 -54 -30 -38L-22 -36C-18 -54 -16 -70 -10 -82Z',c)+K('M-25 -72l8 4M-27 -60l8 3M-28 -49l8 3',1.2)+F('M-31 -38h10l3 15 -5 -3 -3 5 -4 -5 -5 3z','#c8202f'),1],long:(c)=>[F('M-20 -102C-28 -80 -26 -62 -22 -52H22C26 -62 28 -80 20 -102Z',c),1],pony:(c,l)=>[F(`M${-l*14} -104C${-l*32} -106 ${-l*36} -88 ${-l*30} -76C${-l*24} -84 ${-l*22} -90 ${-l*14} -92Z`,c),1],short:()=>['',0],crop:()=>['',0]};
const frontHair=(k,c,l)=>k==='short'||k==='crop'?F('M-20 -92C-24 -110 -14 -120 0 -120S24 -110 20 -92C18 -100 15 -105 8 -108Q-4 -104 -12 -107C-17 -103 -19 -98 -20 -92Z',c):F(`M-20.500 -88C-25 -110 -13 -120.500 0 -120.500S25 -110 20.500 -88C20 -98 14 -107 ${l*4} -111C-14 -107 -20 -98 -20.500 -88Z`,c);
/* figure. origin at the hip, about 215 units tall */
export function fig(o={}){const sk=SK[o.sk??1],hc=o.hc||HA,l=o.look||0,top=o.top||'#fff',sl=o.sl||top;let b='',u='',hd='';
 const L=o.low||{t:'skirt',c:'#222'};const sw=L.sw||0;
 const shoe=(x,y,c,f=1)=>F(`M${x-6*f} ${y-6}h${10*f}q${10*f} 3 ${11*f} 9h${-21*f}z`,c);
 if(L.t==='skirt'){const hy=L.h||74,hw=L.w||31;const d=`M-18 -6H18C22 24 ${hw-2+sw} 48 ${hw+sw} ${hy}Q${sw} ${hy+8} ${-hw+sw} ${hy}C${-hw+2+sw} 48 -22 24 -18 -6Z`;
  b+=shoe(-11+sw,hy+13,L.shoe||'#8c2a22',l<0?-1:1)+shoe(11+sw,hy+13,L.shoe||'#8c2a22',l<0?-1:1)+F(d,L.c)+clip(d,(L.b||[]).map(([y,h,c])=>`<path d="M${-hw-8+sw} ${y}Q${sw} ${y+9} ${hw+8+sw} ${y}" fill="none" stroke="${M.mode==='ink'?'none':c}" stroke-width="${h}"/>`).join('')+(L.dots?Array.from({length:26},(_,i)=>C(circ(-28+(i%6)*12+((i/6|0)%2)*6+sw*.5,6+(i/6|0)*15,2.200),L.dots)).join(''):''))+K(`M-6 2Q${-14+sw} 40 ${-12+sw} ${hy-4}M4 4Q${4+sw} 40 ${5+sw} ${hy-2}M12 4Q${20+sw} 40 ${20+sw} ${hy-6}`,1.3,L.fold?` style="stroke:${L.fold}"`:'')+(M.mode==='wash'?'':`<path d="${d}" fill="none" stroke="${M.ink}" stroke-width="${M.lw}" stroke-linejoin="round"/>`)}
 else if(L.t==='legs'){const a=L.p||[-10,40,-12,78],q=L.q||[10,40,12,78];b+=shoe(a[2],a[3]+8,L.shoe||'#2a2028',l<0?-1:1)+shoe(q[2],q[3]+8,L.shoe||'#2a2028',l<0?-1:1)+limb([-9,4,a[0],a[1],a[2],a[3]-2],L.c,L.lw||15)+limb([9,4,q[0],q[1],q[2],q[3]-2],L.c,L.lw||15);
  if(L.coat)b+=F(`M-19 -10H19L27 34Q0 42 -27 34Z`,L.coat)+K('M4 -8L9 36M-8 4l-4 26',1.3)}
 else if(L.t==='sit'){b+=F('M-20 -8H20C30 -4 54 8 56 24C57 36 40 38 20 36L-20 36C-40 38 -57 36 -56 24C-54 8 -30 -4 -20 -8Z',L.c)+(L.dots?Array.from({length:18},(_,i)=>C(circ(-45+(i%9)*11,8+(i/9|0)*14+(i%2)*4,2),L.dots)).join(''):'')+F('M-30 26C-10 20 14 22 26 30C28 38 20 40 8 39C-6 40 -24 40 -34 36Z',L.c)+K('M-14 2Q-34 8 -42 22M14 2Q34 8 42 22',1.3)+F('M22 28q14 -3 18 4q0 7 -12 7l-12 -2z',sk)}
 const tor='M-21 -57Q-14 -64 -6 -65H6Q14 -64 21 -57L18 -22L19.500 -2Q0 3 -19.500 -2L-18 -22Z';
 const arm=(s,p)=>{if(!p)return'';const sx=s*17,sy=-54;let r='';if(o.half){r+=limb([sx,sy,p[0],p[1],p[2],p[3]],sk,10);const t=.42,q=(a,b,c)=>(1-t)**2*a+2*t*(1-t)*b+t*t*c;const mx=sx+(p[0]-sx)*t,my=sy+(p[1]-sy)*t;r+=limb([sx,sy,mx,my,n1(q(sx,p[0],p[2])),n1(q(sy,p[1],p[3]))],sl,13.5)}else r+=limb([sx,sy,p[0],p[1],p[2],p[3]],sl,12.5);
  r+=hand(p[2],p[3],sk,p[4]||0);if(o.bang)r+=S(circ(n1(p[2]-(p[2]-p[0])*.2),n1(p[3]-(p[3]-p[1])*.2),5),o.bang,3);return r};
 const [hb]=HAIR[o.hair||'short'](hc,l||.6);
 u+=F('M-6.500 -78h13v16q-6.500 7 -13 0z',sk)+F(tor,top)+(o.pat?clip(tor,dhaka(-24,-64,48,64,o.pat[0],o.pat[1],10)):'')+(o.body?o.body():'');
 if(o.vest)u+=F('M-21 -57Q-14 -64 -8 -65L-3 -30 -2 0Q-12 1 -20 -1L-18 -22ZM21 -57Q14 -64 8 -65L4 -30 3 0Q12 1 20 -1L18 -22Z',o.vest);
 if(o.daura)u+=K('M-6 -65L8 -44L2 -4M6 -65L-2 -52',1.5);
 if(o.drape)u+=F('M-21 -57Q-14 -64 -7 -65L20 -20L19 -3L4 -1C0 -22 -12 -42 -21 -50Z',o.drape)+(o.drapeE?S('M-6 -64L20 -21M-20 -49C-10 -40 0 -22 4 -2',o.drapeE,3):'')+K('M-14 -59C0 -44 10 -26 13 -4',1.2);
 if(o.sash)u+=F('M-19 -14Q0 -9 19 -14L20 1Q0 6 -20 1Z',o.sash)+K('M-18 -8Q0 -3 18 -8M-17 -3Q0 2 18 -4',1.1);
 (o.beads||[]).forEach(([c,y,w])=>{u+=S(`M-9 -64Q0 ${y} 9 -64`,c,w||3.4,' stroke-dasharray=".1 4.600"')});if(o.locket)u+=F('M-4.500 -44h9v9h-9z','#e6ac2e',1.5);
 hd+=C('M-6 -76q6 6 12 1v3q-6 6 -12 0z','#000',.18)+F(`M-19.500 -100C-19.500 -114 -10 -119 0 -119S19.500 -114 19.500 -100C19.500 -84 11 -74 0 -74S-19.500 -84 -19.500 -100Z`,sk)+(l<=0.3?F(circ(20,-94,3.8),sk,1.8):'')+(l>=-0.3?F(circ(-20,-94,3.8),sk,1.8):'')+face(sk,l,o)+frontHair(o.hair||'short',hc,l)+(o.beard?F('M-15 -88C-14 -74 -7 -68 0 -68S14 -74 15 -88C10 -80 5 -79 0 -79S-10 -80 -15 -88Z',o.beard,1.6):'');
 if(o.ear)hd+=F(circ(-20,-86,o.earR||4),o.ear,1.6)+F(circ(20,-86,o.earR||4),o.ear,1.6);
 if(o.sir)hd+=S(`M${-17+l*2} -104Q${l*5} -116 ${17+l*2} -104`,o.sir,3)+F(circ(l*5,-112,4.500),o.sir,1.5);
 if(o.flower)hd+=F(circ(-15,-112,6),o.flower,1.5)+K('M-18 -113q3 -4 6 0M-17 -109q3 2 5 -1',1.1);
 if(o.veil)hd+=F('M-22 -78C-30 -108 -18 -127 0 -127S30 -108 22 -78L17 -84C22 -104 14 -116 0 -116S-22 -104 -17 -84Z',o.veil)+(o.veilE?S('M-17 -85C-22 -104 -14 -116 0 -116S22 -104 17 -85',o.veilE,2.6):'');
 if(o.hat)hd+=o.hat();
 const tl=o.tilt||0,ln=o.lean||0;
 const H1=`<g transform="rotate(${tl} 0 -72)">`;
 return b+`<g transform="rotate(${ln} 0 0)">${o.back?o.back():''}${H1}${hb}</g>${o.armBack==='L'?arm(-1,o.aL):o.armBack==='R'?arm(1,o.aR):''}${u}${H1}${hd}</g>${o.mid?o.mid():''}${o.armBack==='L'?'':arm(-1,o.aL)}${o.armBack==='R'?'':arm(1,o.aR)}${o.front?o.front():''}</g>`}
/* instruments, drawn around their own centre */
export const I={
 dhimay:()=>F('M-34 -20C-14 -27 14 -27 34 -20V20C14 27 -14 27 -34 20Z','#a8562c')+K('M-34 -20L-20 23L-8 -25L4 25L16 -25L26 23L34 -20M-34 20L-20 -23L-8 25L4 -25L16 25L26 -23L34 20',1.5)+F(ell(34,0,7.5,20),'#f3e6cc')+C(ell(34.5,0,3.5,9),'#4a3226',.8)+F(ell(-34,0,5,20),'#e2cfa8'),
 madal:()=>F('M-26 -10C-10 -17 10 -17 26 -12V12C10 17 -10 17 -26 10Z','#8e3f25')+K('M-26 -8L-14 14L-2 -15L10 15L20 -13M-26 8L-14 -14L-2 15L10 -15L20 13',1.3)+F(ell(26,0,5.5,12),'#f3e6cc')+C(ell(26.5,0,2.600,6),'#231a20',.85)+F(ell(-26,0,3.5,10),'#e2cfa8'),
 flute:()=>F('M-30 -3H30V3H-30Z','#d9a24b',2)+K('M-6 0h.1M2 0h.1M10 0h.1M18 0h.1',2.4)+S('M24 -3V3M-24 -3V3','#c8202f',2.5),
 cymbal:()=>F(ell(0,0,8,19),'#edc04a')+F(ell(2,0,4,8),'#c99526',1.6),
 horn:()=>F('M0 3C-34 6 -60 -14 -62 -50C-63 -78 -44 -98 -14 -104L-10 -116L-2 -112C2 -106 2 -96 -2 -88L-12 -92C-34 -86 -50 -70 -50 -50C-49 -24 -28 -6 0 -3Z','#d79a35')+S('M-55 -30l10 -4M-34 -6l4 -8M-46 -80l8 6','#8a5a17',3)+F('M-10 -118C2 -120 10 -108 4 -84L-6 -88C-2 -98 -4 -108 -13 -106Z','#edc04a'),
 sarangi:()=>F('M-3.500 -46h7v44h-7z','#7a4526',2)+F('M-11 -4C-15 6 -8 12 -11 22C-14 34 -8 42 0 42S14 34 11 22C8 12 15 6 11 -4Z','#b5713a')+F('M-9 20Q0 16 9 20Q12 32 6 38Q0 41 -6 38Q-12 32 -9 20Z','#f3e6cc',1.6)+K('M-2 -44V34M2 -44V34',1),
 stick:()=>K('M-14 14L4 -4',3.2)+K('M4 -4C10 -12 20 -8 17 0C15 6 7 4 9 -1',3.200)};
export const bunting=(x1,y1,x2,y2,n,sag,cols)=>{let s='';const q=(t,a,b,c)=>(1-t)**2*a+2*t*(1-t)*b+t*t*c,mx=(x1+x2)/2,my=(y1+y2)/2+sag*2;s+=K(`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`,2);for(let i=0;i<n;i++){const t=(i+.2)/n,t2=(i+.8)/n,a=q(t,x1,mx,x2),b=q(t,y1,my,y2),c=q(t2,x1,mx,x2),d=q(t2,y1,my,y2);s+=F(`M${n1(a)} ${n1(b)}L${n1(c)} ${n1(d)}L${n1((a+c)/2-(d-b)*.9)} ${n1((b+d)/2+(c-a)*.98)}Z`,cols[i%cols.length],2)}return s};
export const marigold=(x,y,r)=>{let s=F(circ(x,y,r),'#f08a1d',1.8);s+=K(Array.from({length:7},(_,i)=>{const a=i*.9;return`M${n1(x+Math.cos(a)*r*.35)} ${n1(y+Math.sin(a)*r*.35)}q${n1(Math.cos(a+1)*r*.3)} ${n1(Math.sin(a+1)*r*.3)} ${n1(Math.cos(a)*r*.4)} ${n1(Math.sin(a)*r*.4)}`}).join(''),1.1);return s};
export const garland=(x1,y1,x2,y2,sag,n,r=5)=>{let s='';for(let i=0;i<=n;i++){const t=i/n,mx=(x1+x2)/2,my=(y1+y2)/2+sag*2;s+=F(circ(n1((1-t)**2*x1+2*t*(1-t)*mx+t*t*x2),n1((1-t)**2*y1+2*t*(1-t)*my+t*t*y2),r),i%3===1?'#f7c531':'#f08a1d',1.5)}return s};
/* roofs and temples. cx,y is the eave line centre */
export const roof=(cx,y,half,h,th,c='#c65a3c',tip=1)=>{const d=`M${cx-half} ${y}Q${cx-half-3} ${y-3} ${cx-half-7} ${y-9}Q${cx-half*.72} ${y-h*.28} ${cx-th} ${y-h}H${cx+th}Q${cx+half*.72} ${y-h*.28} ${cx+half+7} ${y-9}Q${cx+half+3} ${y-3} ${cx+half} ${y}Z`;let l='';for(let i=-6;i<=6;i++)l+=`M${n1(cx+i/6.5*th)} ${y-h+2}Q${n1(cx+i/6.5*(half*.6))} ${n1(y-h*.36)} ${n1(cx+i/6.5*half)} ${y-3}`;return F(d,c)+C(`M${cx+th*.3} ${y-h}H${cx+th}Q${cx+half*.72} ${y-h*.28} ${cx+half+7} ${y-9}L${cx+half} ${y}H${cx+half*.35}Z`,'#4a2a55',.2)+K(l,1)+F(`M${cx-half} ${y}H${cx+half}V${y+6}H${cx-half}Z`,'#8a4a2c',1.6)};
export const struts=(cx,y,a,b,h)=>{let l='';for(let i=0;i<5;i++){const t=i/4;l+=`M${n1(cx-a+t*8)} ${y+h}L${n1(cx-b+t*18)} ${y+6}M${n1(cx+a-t*8)} ${y+h}L${n1(cx+b-t*18)} ${y+6}`}return S(l,'#a86a32',3)+K(l,1.5)};
export const nwin=(x,y,w,h)=>F(`M${x-w*.32} ${y-3}H${x+w*1.32}L${x+w+3} ${y+4}V${y+h-3}L${x+w*1.25} ${y+h+4}H${x-w*.25}L${x-3} ${y+h-3}V${y+4}Z`,'#8a4f2d',1.8)+F(`M${x+3} ${y+6}H${x+w-3}V${y+h-4}H${x+3}Z`,'#3a2a3a',1.3)+S(`M${x+3} ${y+6}L${x+w-3} ${y+h-4}M${x+w-3} ${y+6}L${x+3} ${y+h-4}M${x+w/2} ${y+6}V${y+h-4}`,'#a86a32',1.6);
export const finial=(x,y,s=1)=>F(`M${x-7*s} ${y}Q${x-9*s} ${y-9*s} ${x-3*s} ${y-12*s}Q${x-5*s} ${y-18*s} ${x-1.500*s} ${y-20*s}L${x} ${y-34*s}L${x+1.5*s} ${y-20*s}Q${x+5*s} ${y-18*s} ${x+3*s} ${y-12*s}Q${x+9*s} ${y-9*s} ${x+7*s} ${y}Z`,'#e6ac2e',1.8);
export const bricks=(x,y,w,h,s=5)=>{const r=rng(s);let l='';for(let i=0;i<w*h/520;i++){const X=x+4+r()*(w-18),Y=y+5+Math.floor(r()*(h-8)/7)*7;l+=`M${n1(X)} ${n1(Y)}h${n1(6+r()*8)}`}return K(l,1)};
export const temple=(tiers=3)=>{let s='';const P=[[150,14],[126,14],[102,14],[80,14]];let y=0;P.forEach(([w,h],i)=>{s+=F(`M${-w} ${y}V${y-h}H${w}V${y}Z`,'#c9785a')+K(`M${-w+4} ${y-h+5}H${w-4}`,1);y-=h});
 s+=F(`M-16 0L-13 ${y}H13L16 0Z`,'#dcb79a');for(let i=1;i<9;i++)s+=K(`M${n1(-16+i*.35)} ${n1(i*y/9)}H${n1(16-i*.35)}`,1.1);
 const T=tiers===3?[[56,52,104],[40,40,78],[26,32,54]]:[[50,50,94],[30,36,60]];
 T.forEach(([w,h,e],i)=>{s+=F(`M${-w} ${y}V${y-h}H${w}V${y}Z`,'#bf6245')+bricks(-w,y-h,2*w,h,i+3);if(!i){s+=F(`M-11 ${y}V${y-34}H11V${y}Z`,'#e6ac2e',2)+K(`M0 ${y}V${y-34}`,1.2);s+=F(`M-44 ${y}V${y-36}h6V${y}ZM-26 ${y}V${y-36}h6V${y}ZM20 ${y}V${y-36}h6V${y}ZM38 ${y}V${y-36}h6V${y}Z`,'#7c4426',1.5)}else s+=nwin(-8,y-h+8,16,h-16);
  s+=struts(0,y-h-6,w,e*.8,12);const rh=[40,34,34][i];s+=roof(0,y-h,e,rh,T[i+1]?T[i+1][0]-2:7,i===T.length-1?'#e2ab35':'#c65a3c');y-=h+rh-1});return s+finial(0,y,1.1)};
export const shikhara=()=>F('M-62 0V-16H62V0Z','#cdbba6')+F('M-52 -16V-30H52V-16Z','#d8c8b2')+F('M-40 -30V-82H40V-30Z','#dccab0')+F('M-12 -30V-62Q0 -78 12 -62V-30Z','#5a4350',2)+[-32,-20,18,30].map(x=>F(`M${x} -30V-76h5V-30Z`,'#cbb596',1.4)).join('')+F('M-48 -82H48V-90H-48Z','#cbb596')+F('M-34 -90C-34 -150 -20 -196 -9 -214H9C20 -196 34 -150 34 -90Z','#dccab0')+C('M8 -90C10 -150 8 -196 6 -214H9C20 -196 34 -150 34 -90Z','#6b5a86',.25)+K('M-12 -92C-12 -150 -7 -196 -3 -212M12 -92C12 -150 7 -196 3 -212M-33 -110H33M-31 -130H31M-28 -150H28M-23 -172H23M-16 -192H16',1.2)+[[-40,1],[40,1]].map(([x])=>F(`M${x-11} -90V-112Q${x-9} -128 ${x} -138Q${x+9} -128 ${x+11} -112V-90Z`,'#d8c8b2',1.8)+K(`M${x} -138v-8`,2)).join('')+finial(0,-213,.8);
export const pillar=()=>F('M-22 0H22V-10H-22ZM-9 -10H9V-150H-9Z','#b9b2b4')+C('M2 -10H9V-150H2Z','#5a4a78',.25)+F('M-9 -150Q-24 -160 -20 -172H20Q24 -160 9 -150Z','#aaa2a8')+K('M-12 -154Q-16 -164 -12 -171M0 -151V-171M12 -154Q16 -164 12 -171',1.2)+F('M-14 -172H14V-176H-14Z','#aaa2a8')+F('M-12 -176C-12 -186 -4 -188 -3 -192C-8 -202 -4 -212 2 -212S10 -204 6 -194C12 -190 12 -182 13 -176Z','#e6ac2e')+F('M-5 -211L2 -220 9 -210Z','#e6ac2e',1.6)+K('M4 -190L14 -194',2.6);
export const house=(w=150,o={})=>F(`M0 0V-56H${w}V0Z`,o.a||'#c8623f')+F(`M0 -56V-112H${w}V-56Z`,o.b||'#fbf4e8')+F(`M${w*.44} 0V-40h24V0Z`,'#5a3626',2)+[.14,.8].map(x=>F(`M${w*x} -38h16v20h-16z`,'#4a3340',2)).join('')+[.16,.46,.76].map(x=>F(`M${w*x} -98h18v26h-18z`,'#5a3a4a',2)+K(`M${w*x+9} -98v26`,1.1)).join('')+F(`M-10 -56H${w+10}V-50H-10Z`,'#7c4a2e',1.8)+F(`M-20 -106L${w*.16} -152H${w*.84}L${w+20} -106Z`,o.r||'#7b869c')+K(Array.from({length:4},(_,i)=>`M${n1(-14+i*7)} ${-112-i*9}H${n1(w+14-i*7)}`).join(''),1.1);
/* chariot. ground at y=0, date plate centre at 0,-150 */
export const wheel=(r=46)=>F(circ(0,0,r),'#8a4326')+F(circ(0,0,r*.8),'#c8202f')+Array.from({length:8},(_,i)=>`<g transform="rotate(${i*45})">${F(`M-4 0L-7 ${-r*.8}H7L4 0Z`,'#edb63a',1.6)}</g>`).join('')+F(circ(0,0,r*.36),'#fff')+F(ell(0,0,r*.27,r*.15),'#3f7fc4',1.6)+(M.mode==='wash'?'':`<circle r="${n1(r*.09)}" fill="${M.ink}"/>`);
export const rath=()=>{let s='';s+=F('M-118 -52H120C160 -52 186 -76 192 -118C194 -132 208 -136 214 -124C216 -72 178 -30 120 -30H-118Z','#a8562c')+S('M-108 -41H122C158 -42 186 -62 200 -112','#edb63a',4)+at(206,-128,1,F('M-24 -8C-26 -30 -14 -42 0 -42S26 -30 24 -8C22 10 12 20 0 20S-22 10 -24 -8Z','#c8202f')+F('M-24 -20L-28 -40L-15 -34L-10 -50L0 -38L10 -50L15 -34L28 -40L24 -20Q0 -30 -24 -20Z','#edb63a',2)+F(ell(-9,-10,6.5,5),'#fff',1.6)+F(ell(9,-10,6.5,5),'#fff',1.6)+K('M-9 -10h.1M9 -10h.1',4.5)+K('M-15 -18q6 -4 11 0M4 -18q5 -4 11 0M0 -8v6',1.8)+F('M-12 4Q0 0 12 4Q8 13 0 13T-12 4Z','#fff',1.8)+K('M-6 3v5M0 2.5v6M6 3v5',1.2)+F(ell(0,-24,2.6,3.6),'#fff',1.2)+C(circ(-24,2,3.4),'#edb63a')+C(circ(24,2,3.4),'#edb63a'))+F('M-106 -52H106V-68H-106Z','#c8202f')+[-90,-60,-30,0,30,60,90].map(x=>F(`M${x-9} -60L${x} -66L${x+9} -60L${x} -54Z`,'#edb63a',1.3)).join('');
 s+=F('M-84 -68V-232H84V-68Z','#8a4326')+F('M-62 -82V-218H62V-82Z','#fff8e6')+[-84,68].map(x=>F(`M${x} -68V-232h16V-68Z`,'#b3672f')+K(`M${x} -90h16M${x} -104h16M${x} -196h16M${x} -210h16`,1.4)+F(`M${x+8} -166l6 11 -6 11 -6 -11z`,'#edb63a',1.3)).join('');
 s+=struts(0,-240,84,112,18)+roof(0,-232,128,44,48,'#edb63a')+F('M-44 -274V-300H44V-274Z','#b3672f')+[-30,-10,10,30].map(x=>F(`M${x-6} -278v-16h12v16z`,'#4a2a3a',1.4)).join('')+roof(0,-300,70,36,9,'#edb63a')+finial(0,-335,1.3);
 s+=garland(-84,-226,0,-226,16,11,5.5)+garland(0,-226,84,-226,16,11,5.5);
 [-1,1].forEach(k=>{s+=K(`M${k*122} -238v14`,1.5)+F(`M${k*122-5} -214q0 -11 5 -11t5 11l3 5h-16z`,'#edb63a',1.6)});return s};
/* food */
export const yo=(x,y,s=1,r=0)=>at(x,y,s,F('M0 -26C2 -14 8 -10 14 -2C20 8 14 20 0 20S-20 8 -14 -2C-8 -10 -2 -14 0 -26Z','#f7ecd6')+C('M1 -22C3 -12 9 -9 14 -2C20 8 14 20 0 20C10 14 12 6 8 -1C3 -8 0 -12 1 -22Z','#d9b98a',.7)+K('M-8 8q1 5 5 7',1.2),r);
export const sel=(x,y,s=1)=>at(x,y,s,F(ell(0,0,26,19),'#c9762c')+F(ell(0,0,12,8),'#fff',2)+K('M-20 -4q3 -8 9 -10M16 8q-4 5 -9 6',1.3));
export const steam=(x,y)=>K(`M${x} ${y}q-8 -12 0 -22t0 -22M${x+14} ${y+2}q-8 -10 0 -19t0 -18`,1.6);
export const tree=(x,y,s,c='#6d9a4c')=>at(x,y,s,F('M-5 0Q-2 -24 -6 -46H6Q3 -24 6 0Z','#8a5a3c')+F('M0 -112C16 -114 26 -102 24 -92C38 -88 40 -70 28 -62C26 -48 8 -42 0 -48C-10 -40 -28 -46 -28 -60C-40 -66 -38 -86 -26 -92C-26 -104 -14 -114 0 -112Z',c)+C('M8 -108C22 -106 26 -98 24 -92C38 -88 40 -70 28 -62C26 -48 8 -42 0 -48C14 -58 20 -82 8 -108Z','#24406b',.22)+K('M-14 -80q6 -6 12 0M4 -70q6 -6 12 0M-4 -94q5 -5 10 0M-18 -62q5 -4 9 0',1.3));
