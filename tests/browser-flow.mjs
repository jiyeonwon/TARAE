import {chromium} from 'playwright';
import assert from 'node:assert/strict';

const url=process.env.TARAE_URL??'http://127.0.0.1:5187/TARAE/';
const ids=Array.from({length:22},(_,index)=>`major-${String(index).padStart(2,'0')}`);
const session=(overrides={})=>({
 screen:'ritual',question:'회사에서 너무 지쳐서 이직할지 고민인데 미래가 불안해',
 deck:{phase:'SHUFFLING',deck:ids,selected:[],progress:0,shuffles:2},
 unlocked:0,guide:0,readerNote:'',questionerNote:'',id:'browser-check',...overrides
});

const browser=await chromium.launch({headless:true});
let page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
await page.addInitScript(value=>localStorage.setItem('tarae.session.v1',JSON.stringify(value)),session({deck:{phase:'SELECTING',deck:ids.slice(1),selected:['major-00'],progress:1,shuffles:2}}));
await page.goto(url,{waitUntil:'networkidle'});
assert.equal(await page.locator('[data-testid="deck"]').getAttribute('data-phase'),'SELECTING');
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
assert.equal(await page.getByRole('button',{name:'마우스 모드'}).count(),0);
assert.equal(await page.getByRole('button',{name:'손동작 모드'}).count(),0);
assert.equal(await page.getByText(/키보드로 카드/).count(),0);
assert.ok(await page.locator('[data-testid="deck-card"]').evaluateAll(cards=>cards.every(card=>card.tabIndex===-1)));
const layers=await page.evaluate(()=>({fan:getComputedStyle(document.querySelector('.fan-deck')).zIndex,tray:Number(getComputedStyle(document.querySelector('.selection-tray')).zIndex),pointer:Number(getComputedStyle(document.querySelector('.deck-hand-pointer')).zIndex)}));
assert.equal(layers.fan,'auto');
assert.equal(layers.tray,100);
assert.equal(layers.pointer,160);
const activeLayer=await page.locator('[data-testid="deck-card"]').first().evaluate(card=>{card.dataset.drawState='holding';return Number(getComputedStyle(card).zIndex);});
assert.ok(activeLayer>layers.tray);
await page.screenshot({path:'/tmp/tarae-selection.png',fullPage:true});

const selected=['major-00','major-10','major-17'];
const remaining=ids.filter(id=>!selected.includes(id));
await page.close();
page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
await page.addInitScript(value=>localStorage.setItem('tarae.session.v1',JSON.stringify(value)),session({screen:'guide',deck:{phase:'DRAWN',deck:remaining,selected,progress:1,shuffles:2},unlocked:3,guide:2}));
await page.goto(url,{waitUntil:'networkidle'});
assert.equal(await page.locator('.topic-cluster .topic').count(),4);
assert.equal(await page.locator('.structured-guide li').count(),15);
const panel=await page.locator('.guide-panel').evaluate(element=>({client:element.clientHeight,scroll:element.scrollHeight,overflow:getComputedStyle(element).overflowY}));
assert.equal(panel.overflow,'auto');
assert.ok(panel.scroll>=panel.client);
await page.getByRole('button',{name:/함께 해석 마무리하기/}).click();
await page.locator('.conversation-prompts').waitFor();
await page.waitForTimeout(380);
assert.equal(await page.locator('.conversation-prompts li').count(),3);
assert.ok((await page.locator('.connection-summary').first().innerText()).includes('바보'));
await page.screenshot({path:'/tmp/tarae-guide-desktop.png',fullPage:true});

for(const viewport of [{width:1280,height:800},{width:1024,height:768}]){
 await page.setViewportSize(viewport);
 await page.reload({waitUntil:'networkidle'});
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.ok(await page.locator('.guide-panel').isVisible());
 assert.ok(await page.locator('.guide-actions').isVisible());
}

await page.setViewportSize({width:390,height:844});
await page.reload({waitUntil:'networkidle'});
await page.getByRole('button',{name:/함께 해석 마무리하기/}).click();
await page.locator('.conversation-prompts').waitFor();
await page.waitForTimeout(380);
assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
assert.ok(await page.locator('.guide-actions').isVisible());
await page.screenshot({path:'/tmp/tarae-guide-mobile.png',fullPage:true});
await page.close();
page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
await page.addInitScript(value=>localStorage.setItem('tarae.session.v1',JSON.stringify(value)),session({screen:'camera',deck:{phase:'IDLE',deck:ids,selected:[],progress:0,shuffles:0}}));
await page.goto(url,{waitUntil:'networkidle'});
assert.equal(await page.getByRole('button',{name:'마우스로 진행하기'}).count(),0);
assert.equal(await page.getByText('마우스 모드',{exact:true}).count(),0);
assert.equal(await page.getByText('손동작 모드',{exact:true}).count(),0);
const readyButton=await page.getByRole('button',{name:'준비 완료'}).boundingBox();
const instructions=await page.locator('.instructions').boundingBox();
assert.ok(readyButton&&instructions&&Math.abs(readyButton.width-instructions.width)<2);
await page.screenshot({path:'/tmp/tarae-camera-ready.png',fullPage:true});
await page.close();
page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1});
await page.addInitScript(value=>localStorage.setItem('tarae.session.v1',JSON.stringify(value)),session({screen:'reflect',deck:{phase:'DRAWN',deck:remaining,selected,progress:1,shuffles:2},unlocked:3,guide:3}));
await page.goto(url,{waitUntil:'networkidle'});
const saveButton=page.getByRole('button',{name:'리딩 결과 저장하기'});
const saveStyle=await saveButton.evaluate(element=>{const style=getComputedStyle(element);const rect=element.getBoundingClientRect();const textarea=element.parentElement.querySelector('textarea').getBoundingClientRect();return {background:style.backgroundColor,color:style.color,border:style.border,borderRadius:style.borderRadius,width:rect.width,gridWidth:textarea.width,left:rect.left,gridLeft:textarea.left};});
assert.equal(saveStyle.background,'rgba(255, 255, 255, 0.05)');
assert.equal(saveStyle.color,'rgb(255, 235, 203)');
assert.equal(saveStyle.border,'1px solid rgb(255, 235, 203)');
assert.equal(saveStyle.borderRadius,'16px');
assert.ok(Math.abs(saveStyle.width-saveStyle.gridWidth)<2);
assert.ok(Math.abs(saveStyle.left-saveStyle.gridLeft)<2);
await page.screenshot({path:'/tmp/tarae-reflect-cta.png',fullPage:true});
await browser.close();
console.log(JSON.stringify({ok:true,panel,screenshots:['/tmp/tarae-selection.png','/tmp/tarae-guide-desktop.png','/tmp/tarae-guide-mobile.png','/tmp/tarae-camera-ready.png','/tmp/tarae-reflect-cta.png']}));
