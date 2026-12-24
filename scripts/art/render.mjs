// Draws every picture in art/. Usage: node scripts/art/render.mjs [name ...]
// Needs Playwright's Chromium and Python with Pillow. Run it only when a drawing changes.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {execFile} from 'node:child_process';import {promisify} from 'node:util';
import {createRequire} from 'node:module';
import {painting,spot} from './ink.mjs';import {scenes} from './scenes.mjs';import {months} from './months.mjs';import {spots} from './spots.mjs';
const run=promisify(execFile);
const {chromium}=createRequire(import.meta.url)('@playwright/test');
const here=path.dirname(fileURLToPath(import.meta.url)),out=path.join(here,'../../art'),tmp=fs.mkdtempSync('/tmp/patro-art-');
const only=process.argv.slice(2),jobs=[];
Object.entries({...scenes,...months}).forEach(([n,draw],i)=>jobs.push({n:`month-${n}`,svg:()=>painting(draw,i+3),w:1360,h:600,kind:'month'}));
Object.entries(spots).forEach(([n,s])=>jobs.push({n,svg:()=>spot(s.draw,s.w,s.h,s.k,s.vb,s.fade),w:s.w,h:s.h,kind:'spot'}));
const browser=await chromium.launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
const queue=jobs.filter(j=>!only.length||only.some(o=>j.n===o||(o.endsWith('*')&&j.n.startsWith(o.slice(0,-1)))));
const work=async()=>{const page=await browser.newPage({deviceScaleFactor:2});
 for(let j;(j=queue.shift());){
  await page.setViewportSize({width:j.w,height:j.h});
  await page.setContent(`<body style="margin:0;background:transparent">${j.svg()}</body>`);
  const png=path.join(tmp,j.n+'.png');await page.screenshot({path:png,omitBackground:true});
  await run('python3',[path.join(here,'encode.py'),png,out,j.n,j.kind]);console.log(j.n)}};
await Promise.all([work(),work(),work()]);
await browser.close();fs.rmSync(tmp,{recursive:true});
