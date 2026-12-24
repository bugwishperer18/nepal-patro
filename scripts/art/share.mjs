// Draws build/social-preview.png, the picture shown when someone shares the link.
// Usage: node scripts/art/share.mjs. Needs the same tools as render.mjs.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {execFileSync} from 'node:child_process';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('@playwright/test');
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.join(here,'../..');
const data=(file,type)=>`data:${type};base64,${fs.readFileSync(path.join(root,file)).toString('base64')}`;
const font=(name,file,weight)=>`@font-face{font-family:${name};font-weight:${weight};src:url(${data(`fonts/${file}.woff2`,'font/woff2')})}`;
const tmp=fs.mkdtempSync('/tmp/patro-share-'),png=path.join(tmp,'share.png');
const browser=await chromium.launch(process.env.CHROMIUM?{executablePath:process.env.CHROMIUM}:{});
const page=await browser.newPage({viewport:{width:1200,height:630}});
await page.setContent(`<style>
${font('GotuL','gotu-latin-400-normal',400)}${font('GotuD','gotu-devanagari-400-normal',400)}${font('Hind','hind-latin-400-normal',400)}
body{margin:0;width:1200px;height:630px;position:relative;overflow:hidden;background:#fff;color:#2a2433}
.painting{position:absolute;right:-24px;top:26px;width:920px}
h1,.ne,p{position:absolute;left:64px;margin:0}
h1{top:64px;font:400 84px/1.1 GotuL}
.ne{top:166px;color:#b8372c;font:400 50px/1.5 GotuD}
p{top:548px;color:#5f5868;font:400 29px/1.4 Hind}
</style><img class="painting" src="${data('art/month-poush.webp','image/webp')}" alt=""><h1>Nepal Patro</h1><div class="ne">नेपाली पात्रो</div>
<p>Calendar, festivals, panchang, prices and everyday tools. Free, with no login.</p>`);
await page.evaluate(()=>Promise.all([document.fonts.ready,...[...document.images].map((image)=>image.decode())]));
await page.screenshot({path:png});await browser.close();
execFileSync('python3',[path.join(here,'encode.py'),png,path.join(root,'build'),'social-preview','share']);
fs.rmSync(tmp,{recursive:true});
