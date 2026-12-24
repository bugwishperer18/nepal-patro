// Turns drawings made with folk.mjs into ink over loose watercolour, on a transparent ground.
import {M,rng} from './folk.mjs';
const filters=(k,bleed)=>`<filter id="wc" x="-10%" y="-10%" width="120%" height="120%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${.022/k}" numOctaves="4" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${13*k*bleed}" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="${.007/k} ${.011/k}" numOctaves="5" seed="17" result="m"/><feColorMatrix in="m" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -.98" result="mw"/><feComposite in="mw" in2="d" operator="in" result="b"/><feTurbulence type="fractalNoise" baseFrequency="${.55/k}" numOctaves="2" seed="2" result="g"/><feColorMatrix in="g" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 1 0 0 -.42" result="gw"/><feComposite in="gw" in2="d" operator="in" result="gg"/><feMerge><feMergeNode in="d"/><feMergeNode in="b"/><feMergeNode in="gg"/></feMerge></filter>
<filter id="ik" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="${.035/k}" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="${4.5*k}" xChannelSelector="R" yChannelSelector="G"/></filter>`;
const calm=k=>filters(k,.7).split('<filter id="ik"')[0].replace('id="wc"','id="wf"').replace('2.2 0 0 0 -.98','1.1 0 0 0 -.62');
const passes=draw=>{M.lw=2.2;M.ink='#2a2433';M.mode='wash';const wash=draw();M.mode='ink';const ink=draw();M.mode='flat';return[wash,ink]};
const svg=(w,h,body,vb=`0 0 ${w} ${h}`)=>`<svg width="${w}" height="${h}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

// A wide scene that fades into the paper on the left and lower edge.
export function painting(draw,seed=5,W=1360,H=600){const[wash,k]=passes(draw),[w,front='']=wash.split('<!--front-->');
 const r=rng(seed*7);let sp='';for(let i=0;i<34;i++){const a=r(),x=420+r()*930,y=a<.5?r()*120+20:500+r()*95;sp+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(r()*2+.4).toFixed(1)}" fill="${['#c65a3c','#6f86b8','#e0a23a','#2a2433'][i%4]}" opacity=".55"/>`}
 return svg(W,H,`<defs>${filters(1,1)}${calm(1)}<filter id="edge" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="20" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".013" numOctaves="5" seed="21" result="n"/><feDisplacementMap in="b" in2="n" scale="120" xChannelSelector="R" yChannelSelector="G"/></filter>
<mask id="v"><rect width="${W}" height="${H}" fill="#000"/><path d="M400 ${H-75}C340 440 430 300 540 190S820 20 1100 20H${W+90}V${H-62}Q900 ${H-38} 400 ${H-75}Z" fill="#fff" filter="url(#edge)"/></mask>
<mask id="v2"><linearGradient id="lg" x1="0" x2="1"><stop offset=".22" stop-color="#000"/><stop offset=".36" stop-color="#fff"/></linearGradient><rect width="${W}" height="${H}" fill="url(#lg)"/></mask></defs>
<g mask="url(#v)"><g filter="url(#wc)" transform="translate(3 4)" opacity=".94">${w}</g></g><g filter="url(#wf)" transform="translate(3 4)" opacity=".94">${front}</g>${sp}<g style="mix-blend-mode:multiply" mask="url(#v2)"><g filter="url(#ik)">${k}</g></g>`)}

// A small drawing on its own. k sets how coarse the paint and line wobble are.
export function spot(draw,W,H,k=.5,vb,fade){const[w,i]=passes(draw);
 return svg(W,H,`<defs>${filters(k,.8)}<filter id="soft"><feGaussianBlur stdDeviation="9"/></filter><mask id="f"><rect x="22" y="-20" width="${W-44}" height="${H+4}" rx="40" fill="#fff" filter="url(#soft)"/></mask></defs><g${fade?' mask="url(#f)"':''}><g filter="url(#wc)" transform="translate(${2.4*k} ${3*k})" opacity=".94">${w}</g><g style="mix-blend-mode:multiply"><g filter="url(#ik)">${i}</g></g></g>`,vb)}
