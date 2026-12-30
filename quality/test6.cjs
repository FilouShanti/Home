const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict');
const root='assets/';
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM || chromium.executablePath(),headless:true,args:['--no-sandbox','--disable-gpu','--disable-dev-shm-usage']})
try{
const p=await browser.newPage({viewport:{width:393,height:806},isMobile:true,hasTouch:true,locale:'fr-FR'});
p.setDefaultTimeout(12000);
p.on('pageerror',e=>console.log('PAGE ERROR',e));p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log(m.text().slice(0,200))});
await p.route('https://appassets.androidplatform.net/**',async route=>{
 const name=route.request().url().split('/').pop();if(!fs.existsSync(root+name))return route.abort();
 await route.fulfill({path:root+name,headers:{"Content-Security-Policy":"default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; font-src data:; img-src data:; connect-src 'self'; frame-src 'none'; base-uri 'none'; form-action 'none'; object-src 'none'"}})
});
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{
 window.mock={calls:[],alert:false,cal:false,plan:'',routes:[]};
 const ts=Date.now()+1000*60*55;
 window.HomeOS={
 load:k=>localStorage.getItem('mock'+k)||'',store:(k,s)=>{localStorage.setItem('mock'+k,s);return true},
 open(){},minimize(){},shared(){return ''},abort(){},takeGuardian(){return false},
 watch(data){mock.plan=data;return true},agendaOK(){return mock.cal},alertsOK(){return mock.alert},
 request:(id,a,b)=>{mock.calls.push(a);
 const done=x=>{part4(id,x);done4(id,'')};
 if(a==='agendaPermission'||a==='calendar'){mock.cal=true;return done('[]')}
 if(a==='alerts'){mock.alert=true;return done('ok')}
 if(a==='agenda6')return done(JSON.stringify([{title:'Réunion Nacre',at:ts,key:'e789t'+ts}]));
 if(a==='net')throw Error('Network access unexpected');
 done4(id,'Unrecognized')
 }
 };
});
let click=(a,v)=>p.locator('[data-a="'+a+'"]'+(v==null?'':'[data-v="'+v+'"]')).first().click(),scr=async a=>{await p.waitForTimeout(300);await p.screenshot({path:'quality/'+a+'.png'})};
await p.goto('https://appassets.androidplatform.net/index.html');
await click('blank4');await click('hide');await click('angelMain');await scr('empty6');assert((await p.locator('#modbody').innerText()).includes('Rien à signaler'));
await click('angelAgenda');await click('angelSettings');await click('angelAlert');await scr('settings6');await click('hide');
await p.evaluate(()=>{
 const t=id=>({id,title:'Projet '+id,parent:'solo',turns:[{id:id+'turn',q:'Note',at:Date.now()-4000000,docs:[],replies:[{m:'gpt',text:'Fiche de travail'}],ms:['gpt'],answer:'Fiche'}],scratch:{docs:[],text:''},audit:[{text:'Vérifier le montant du dernier devis.',done:false}]});
 S.folders.push({id:'priv',name:'secret',parent:'',isolated5:true},{id:'desc',name:'descendant',parent:'priv'});
 S.threads=[t('Nacre'),{...t('secret1'),private:true},{...t('secret2'),parent:'desc'},t('Documents')];
 S.threads[3].turns[0].q='Je dois relancer le studio vendredi.';S.threads[3].audit=[];
 S.memory=[{id:'m1',title:'Demande de précision',text:'From · test@example.org\n\nPourriez-vous confirmer la date proposée ?',mail6:Date.now(),on:true,parent:''}];
 S.current='Nacre';draw();
});
await p.waitForTimeout(400);await scr('chat6');
let data=await p.evaluate(()=>[Guardian.signals(),mock.plan]);assert.equal(data[0].length,4);assert(!JSON.stringify(data).includes('secret'));assert(!data[1].includes('Nacre'));assert(!data[1].includes('devis'));assert.equal(data[0][0].tid,'Nacre');
assert(await p.locator('.angelButton').evaluate(x=>x.classList.contains('new6')));
await click('angelMain');await scr('guard6');assert.equal(await p.locator('.gCard').count(),4);await click('angelLater');assert.equal(await p.locator('.gCard').count(),3);await click('angelUndo');assert.equal(await p.locator('.gCard').count(),4);
await click('angelHide');assert.equal(await p.locator('.gCard').count(),3);await click('angelQueue');await click('angelShow');assert.equal(await p.locator('.gCard').count(),4);
await click('angelBrief');await click('angelDraft');
assert((await p.inputValue('#draft')).includes('Réunion Nacre'));assert(!(await p.inputValue('#draft')).includes('Pourriez-vous'));assert.equal(await p.evaluate(()=>S.current),'');
await p.evaluate(()=>{openThread('Nacre')});await click('angelMain');await click('angelGo',0);assert((await p.inputValue('#draft')).includes('Réunion Nacre'));assert.equal(await p.evaluate(()=>S.current),'Nacre');assert.equal((await p.evaluate(()=>mock.calls)).includes('net'),false);
await click('angelMain');await click('angelRemind');await p.fill('#gNote','Penser aux deux annexes');await click('angelSave');await click('hide');await p.waitForTimeout(400);
assert(await p.evaluate(()=>JSON.parse(mock.plan).pending.some(x=>x[0]>Date.now())));
await p.reload();await p.waitForTimeout(400);assert.equal(await p.evaluate(()=>thread().reminder6.text),'Penser aux deux annexes');
await p.evaluate(()=>{mock.cal=mock.alert=true;thread().reminder6.at=Date.now()-10000;draw()});
await click('angelMain');assert((await p.locator('#modbody').innerText()).includes('Penser aux deux annexes'));await click('angelSettings');await click('angelToggle');assert.equal(await p.evaluate(()=>mock.plan),'');await click('angelToggle');await click('hide');
await p.evaluate(()=>{thread().private=true;draw()});assert(!(await p.evaluate(()=>Guardian.signals().some(x=>x.tid||x.mid))));
await p.evaluate(()=>{thread().private=false;thread().title='Ce titre est très long pour vérifier la place occupée par le bouton de veille';draw()});
for(let w of [320,360,393,430,768]){
 await p.setViewportSize({width:w,height:760});await p.waitForTimeout(200);
 assert(await p.locator('#header').evaluate(el=>el.scrollWidth<=el.clientWidth));
 await click('angelMain');assert(await p.locator('#modbody').evaluate(el=>el.scrollWidth<=el.clientWidth));await click('hide')
}
await click('menu');await click('settings');await click('data');assert(!(await p.locator('#modbody').innerText()).includes('Partager l’application'));assert.deepEqual(errs,[]);console.log('PASS 6.1 · all suggestions, isolation, snooze, dismiss, draft, reminder, pause, persistence, no API, no app export, 5 mobile widths')
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
