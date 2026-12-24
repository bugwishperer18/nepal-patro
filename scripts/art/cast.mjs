import {fig,HAT,I,at,K,F,M} from './folk.mjs';
// the cast. o = pose overrides
export const cast={
 dhimay:o=>fig({sk:2,look:.5,hat:HAT.topi('#2a2430'),top:'#f7f1e4',daura:1,vest:'#3a3444',sash:'#c8202f',low:{t:'legs',c:'#f7f1e4',coat:'#f7f1e4',p:[-16,36,-20,76],q:[16,34,20,78]},aL:[-40,-26,-30,-8,20],aR:[38,-46,44,-24],mid:()=>K('M-17 -60C0 -34 18 -20 30 -16',4)+at(6,2,.98,I.dhimay(),12),front:()=>at(48,-28,1,I.stick(),110),...o}),
 madal:o=>fig({sk:0,look:-.4,hat:HAT.topi('#fbf4e4','#c8202f','#2f8f6f'),top:'#fbf6ea',daura:1,vest:'#24507e',sash:'#edb63a',low:{t:'legs',c:'#e9e2d2',coat:'#fbf6ea',p:[-18,34,-26,74],q:[12,36,10,79]},aL:[-34,-24,-24,-6],aR:[36,-26,28,-8],mid:()=>K('M-15 -60Q0 -30 24 -10',3)+at(0,0,1,I.madal(),-6),...o}),
 flute:o=>fig({sk:1,look:.6,tilt:-6,hair:'braid',ear:'#edb63a',tika:1,flower:'#e4463b',top:'#a82232',beads:[['#fff',-36]],sash:'#fff',low:{t:'skirt',c:'#26202a',b:[[60,9,'#c8202f'],[74,8,'#c8202f']],fold:'#6b5f70',sw:4},aL:[-34,-44,2,-80,0],aR:[42,-56,30,-82,0],front:()=>at(22,-83,.9,I.flute(),-6),...o}),
 cymbal:o=>fig({sk:3,look:-.5,hair:'bun',ear:'#dfe4ea',sir:'#dfe4ea',top:'#26202a',half:1,beads:[['#dfe4ea',-30,5]],drape:'#fff',drapeE:'#c8202f',low:{t:'skirt',c:'#fff',b:[[62,5,'#c8202f'],[70,5,'#2f8f6f']],sw:-4},bang:'#dfe4ea',aL:[-42,-48,-14,-34],aR:[46,-44,20,-36],front:()=>at(-6,-36,1,I.cymbal(),-10)+at(12,-38,1,I.cymbal(),10,-1),...o}),
 horn:o=>fig({sk:2,look:.6,tilt:-12,must:1,hat:HAT.wrap('#c8202f','#edb63a'),top:'#fff',daura:1,low:{t:'legs',c:'#fff',coat:'#fff',p:[-14,34,-16,76],q:[18,34,24,76]},sash:'#2f8f6f',aL:[-20,-30,30,-60,0],aR:[52,-50,48,-86,0],front:()=>at(16,-84,.92,I.horn(),6,-1),...o}),
 sherpa:o=>fig({sk:0,look:.4,hair:'braid',hat:HAT.fur,ear:'#2fa39a',top:'#e88fae',vest:'#3a2546',beads:[['#2fa39a',-38],['#e4463b',-28]],low:{t:'skirt',c:'#3a2546',b:[8,18,28,38,48,58,68].map((y,i)=>[y,5,['#e4463b','#edb63a','#2f8f6f','#5a8fd0','#e88fae','#fff','#e4463b'][i]]),fold:'#1d1a24'},...o}),
 magar:o=>fig({sk:1,look:.4,hair:'bun',sir:'#edb63a',ear:'#edb63a',earR:5,top:'#7e1d33',beads:[['#edb63a',-32,5],['#2f8f6f',-44]],locket:1,sash:'#edb63a',drape:'#2f8f6f',low:{t:'skirt',c:'#2f8f6f',dots:'#edb63a',b:[[72,9,'#c8202f']]},...o}),
 tharu:o=>fig({sk:2,look:-.4,hair:'long',sir:'#dfe4ea',ear:'#dfe4ea',top:'#26202a',half:1,bang:'#dfe4ea',beads:[['#dfe4ea',-40,5]],low:{t:'skirt',c:'#fff',b:[[60,6,'#c8202f'],[69,5,'#edb63a']]},drape:'#fff',...o}),
 madhesi:o=>fig({sk:0,look:-.3,hair:'bun',veil:'#ee7a2d',veilE:'#edb63a',tika:1,top:'#2f8f6f',half:1,bang:'#c8202f',drape:'#ee7a2d',drapeE:'#edb63a',low:{t:'skirt',c:'#ee7a2d',b:[[70,8,'#edb63a']],dots:'#c8202f'},...o}),
 muslim:o=>fig({sk:1,look:.4,beard:'#231a20',hat:()=>F('M-19 -104C-19 -118 -10 -123 0 -123S19 -118 19 -104Q0 -99 -19 -104Z','#fff')+K('M-19 -109Q0 -104 19 -109',1.3),top:'#dfeaf2',vest:'#24507e',low:{t:'legs',c:'#dfeaf2',coat:'#dfeaf2'},...o}),
 gurung:o=>fig({sk:1,look:.4,hat:HAT.topi('#26202a'),top:'#fff',vest:'#26202a',drape:'#f1e7d3',low:{t:'legs',c:SKN,coat:'#fff',lw:12},...o}),
 newarF:o=>fig({sk:1,look:.3,hair:'bun',ear:'#edb63a',tika:1,top:'#a82232',drape:'#fff',drapeE:'#c8202f',sash:'#fff',low:{t:'skirt',c:'#26202a',b:[[58,9,'#c8202f'],[73,9,'#c8202f']],fold:'#6b5f70'},...o}),
 kidB:o=>fig({sk:1,look:.3,hat:HAT.topi('#edb63a','#c8202f','#24507e'),top:'#2f8f6f',low:{t:'legs',c:'#edb63a',coat:'#2f8f6f'},eyes:'open',...o}),
 kidG:o=>fig({sk:2,look:-.3,hair:'pony',top:'#e4463b',half:1,low:{t:'skirt',c:'#24507e',h:50,w:32,dots:'#fff'},eyes:'open',tika:1,...o}),
 elder:o=>fig({sk:1,look:.5,old:1,hc:'#d8d5d6',hat:HAT.topi('#fbf4e4','#c8202f','#24507e'),top:'#d59a3c',daura:1,vest:'#4a4350',must:1,low:{t:'sit',c:'#efe6d4'},...o}),
 gran:o=>fig({sk:2,look:.3,old:1,hc:'#d8d5d6',hair:'bun',ear:'#edb63a',tika:1,top:'#7e1d33',drape:'#c9743c',drapeE:'#edb63a',low:{t:'sit',c:'#a8433c'},...o}),
};
const SKN='#cf9365';
