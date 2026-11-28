const { chromium } = require('D:/Antigravity IDE/resources/app/node_modules/playwright');
(async()=>{
 const b=await chromium.launch({headless:true,executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'});
 const p=await b.newPage({viewport:{width:1440,height:1000},deviceScaleFactor:1});
 await p.goto('https://cannele.framer.website/',{waitUntil:'networkidle',timeout:60000});
 const metrics=await p.evaluate(()=>({height:document.documentElement.scrollHeight,els:[...document.querySelectorAll('h1,h2,h3')].map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return {tag:e.tagName,text:e.innerText.replace(/\s+/g,' ').slice(0,80),y:Math.round(r.y+scrollY),x:Math.round(r.x),w:Math.round(r.width),h:Math.round(r.height),font:s.fontFamily,size:s.fontSize,weight:s.fontWeight,color:s.color}}),bg:[...new Set([...document.querySelectorAll('body,main,section,footer,header,nav')].map(e=>getComputedStyle(e).backgroundColor))]}));
 require('fs').writeFileSync('D:/portfolio/.reference-metrics.json',JSON.stringify(metrics,null,2));
 for(let i=0;i<10;i++){await p.evaluate(y=>scrollTo(0,y),i*1000);await p.waitForTimeout(700);await p.screenshot({path:`D:/portfolio/.ref-${i}.png`});}
 await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
