import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';
const require = createRequire(process.env.LIGHTHOUSE_TOOLS_DIR ? path.resolve(process.env.LIGHTHOUSE_TOOLS_DIR,'package.json') : import.meta.url);
const puppeteer = require('puppeteer-core');
const {startFlow} = await import(pathToFileURL(require.resolve('lighthouse')).href);
const base = process.env.APP_URL ?? 'http://127.0.0.1:5174/Personal-Task-Manager/';
const browser = await puppeteer.launch({executablePath:process.env.CHROME_PATH ?? (process.platform==='win32'?'C:/Program Files/Google/Chrome/Application/chrome.exe':'/usr/bin/google-chrome'),headless:true});
try {
 const page=await browser.newPage();
 await page.setViewport({width:375,height:812,isMobile:true,deviceScaleFactor:1});
 await page.goto(`${base}#/login`);
 await page.type('#email','student@example.com');await page.type('#password','demo123');await page.click('button');
 await page.waitForFunction(()=>document.querySelector('h1')?.textContent==='Your overview');
 for(const [name,route] of [['home','/'],['tasks','/tasks']]) {
  await page.goto(`${base}#${route}`);await page.waitForFunction(()=>document.querySelectorAll('.task-card').length>0);
  const flow=await startFlow(page,{name:`Final graphite ${name} mobile accessibility`,configContext:{settingsOverrides:{onlyCategories:['accessibility'],formFactor:'mobile',screenEmulation:{mobile:true,width:375,height:812,deviceScaleFactor:1,disabled:false}}}});
  await flow.snapshot({stepName:`${name} page`});
  fs.writeFileSync(`evidence/reports/lighthouse-${name}.html`,await flow.generateReport());
  const result=await flow.createFlowResult();
  fs.writeFileSync(`evidence/reports/lighthouse-${name}.json`,JSON.stringify(result,null,2));
  console.log(name,result.steps[0].lhr.categories.accessibility.score);
 }
} finally {await browser.close();}
