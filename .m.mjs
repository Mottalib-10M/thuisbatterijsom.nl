import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 320, height: 800 } });
await p.goto('file://' + process.cwd() + '/dist/nl/salderingsregeling-zonnepanelen/index.html');
console.log(await p.evaluate(() => [...document.querySelectorAll('main form input, main form select')].map(e => e.id + ' ' + Math.round(e.getBoundingClientRect().height) + ' ' + e.className).join('\n')));
const p2 = await b.newPage({ viewport: { width: 390, height: 800 } });
await p2.goto('file://' + process.cwd() + '/dist/nl/thuisbatterij-kosten/index.html');
console.log(await p2.evaluate(() => { const W = document.documentElement.clientWidth; return [...document.querySelectorAll('main *')].filter(e => e.getBoundingClientRect().right > W + 5).slice(0, 5).map(e => e.tagName + '.' + e.className.toString().slice(0, 60) + ' ' + Math.round(e.getBoundingClientRect().right)).join('\n'); }));
await b.close();
