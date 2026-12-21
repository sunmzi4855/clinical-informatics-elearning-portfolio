const {chromium} = require('playwright');
const {createServer} = require('node:http');
const {readFileSync} = require('node:fs');
const {join,extname} = require('node:path');
const assert = require('node:assert/strict');
(async()=>{
  const server = createServer((req,res)=>{
    const p = req.url === '/' ? 'index.html' : req.url.slice(1);
    if (!/^[a-z0-9-]+\.(?:html|js)$/.test(p)) { res.writeHead(404).end(); return; }
    try { res.setHeader('Content-Type',extname(p)==='.html'?'text/html':'application/javascript'); res.end(readFileSync(join(__dirname,p))); }
    catch{res.writeHead(404).end();}
  });
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  let browser;
  try{
    browser = await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox']});
    const context = await browser.newContext();
    const a=await context.newPage(), b=await context.newPage(), errors=[];
    for(const page of [a,b])page.on('pageerror',e=>errors.push(e.message));
    const url='http://127.0.0.1:'+server.address().port+'/';
    await Promise.all([a.goto(url),b.goto(url)]);
    await b.selectOption('#peer-role','clinician');
    assert.equal(await a.locator('#peer-join').isDisabled(),true);
    await a.check('#peer-consent');await a.click('#peer-join');
    assert.match(await a.locator('#peer-status').innerText(),/Waiting/);
    assert.equal(await b.locator('#peer-join').isDisabled(),true);
    await b.check('#peer-consent');await b.click('#peer-join');
    await Promise.all([a,b].map(p=>p.waitForFunction(()=>document.querySelector('#peer-status').textContent.startsWith('Connected:'),null,{timeout:20000})));
    await Promise.all([a,b].map(p=>p.waitForFunction(()=>{const v=document.querySelector('#peer-remote');return v.srcObject?.getVideoTracks().length===1&&v.readyState>=2&&v.videoWidth>0},null,{timeout:10000})));
    assert.equal(await a.locator('#peer-local').evaluate(v=>v.srcObject.getAudioTracks().length),0);
    assert.equal(await b.locator('#peer-local').evaluate(v=>v.srcObject.getAudioTracks().length),0);
    await a.uncheck('#peer-consent');
    await Promise.all([a,b].map(p=>p.waitForFunction(()=>!document.querySelector('#peer-local').srcObject&&!document.querySelector('#peer-remote').srcObject,null,{timeout:8000})));
    assert.match(await b.locator('#peer-status').innerText(),/left|ended/);
    assert.deepEqual(errors,[]);
    console.log('Browser test passed: independent consent, bidirectional WebRTC synthetic video, no audio tracks, and cleanup in both tabs.');
  } finally { if(browser)await browser.close(); await new Promise(r=>server.close(r)); }
})().catch(e=>{console.error(e);process.exitCode=1});
