import { chromium } from '@playwright/test';
import fs from 'node:fs';
const browser=await chromium.launch({channel:'chrome'});const page=await browser.newPage({viewport:{width:1280,height:900}});
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const files=[['project-files','evidence/reports/project-files.txt'],['git-history','evidence/reports/git-history.txt'],['pages-settings','evidence/reports/pages-settings.json'],['component-code','src/components/Common.tsx'],['state-code','src/store/tasks.ts'],['test-code','src/test/tasks.test.tsx'],['gitignore','.gitignore'],['test-output','evidence/reports/unit-tests.txt'],['browser-output','evidence/reports/browser-tests.txt']];
for(const [name,file] of files){if(!fs.existsSync(file))continue;await page.setContent(`<html><body style="margin:32px;font-family:Arial;background:#f7f7f8;color:#20232b"><h1>${file}</h1><p>Captured from the actual project file.</p><pre style="background:white;padding:24px;border:1px solid #ccc;font:14px/1.7 Consolas,monospace;white-space:pre-wrap">${escape(fs.readFileSync(file,'utf8').split('\n').slice(0,65).join('\n'))}</pre></body></html>`);await page.screenshot({path:`evidence/screenshots/${name}.png`,fullPage:true});}
for(const name of ['home','tasks']){await page.goto(`file:///${process.cwd().replaceAll('\\','/')}/evidence/reports/lighthouse-${name}.html`);await page.waitForTimeout(1200);await page.screenshot({path:`evidence/screenshots/lighthouse-${name}.png`,fullPage:true});}
await browser.close();
