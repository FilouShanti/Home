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
 window.reqs=[];window.wantError=false;window.HomeOS={
 load:k=>localStorage.getItem('mock'+k)||'',store:(k,s)=>{localStorage.setItem('mock'+k,s);return true},
 open(){},minimize(){},shared(){return ''},abort(){},takeGuardian(){return false},watch(){return true},agendaOK(){return false},alertsOK(){return false},
 request:(id,a,b)=>{if(a!=='net')throw Error('Unexpected request');
 const {url,method,body}=JSON.parse(b);
 let resp={data:[{slug:'gpt-test',name:'GPT test',visibility:'list'}]};
 let delay=5,err=false;
 if(method==='POST'){
  const obj=JSON.parse(body);
  reqs.push({url,obj});
  if(url.includes('openai.com')){
   resp={output_text:'Synthèse fictive 756',model:'gpt-test',output:[]};
   delay=500;err=wantError
  }else if(url.includes('anthropic.com')){
   resp={model:'claude-test',content:[{type:'text',text:'AVIS CLAUDE'}],usage:{output_tokens:10,input_tokens:9}};
   delay=100
  }else resp={model:'grok-test',output_text:'AVIS GROK',output:[]}
 }
 setTimeout(()=>{part4(id,(err?'400':'200')+'\njson\n'+JSON.stringify(resp));done4(id,'')},delay)
 }
 };
});
let click=(a,v)=>p.locator('[data-a="'+a+'"]'+(v==null?'':'[data-v="'+v+'"]')).first().click(),scr=async a=>{await p.waitForTimeout(300);await p.screenshot({path:'quality/'+a+'.png'})};
await p.goto('https://appassets.androidplatform.net/index.html');
await click('blank4');await click('hide');
await p.evaluate(()=>{
 const a=JSON.parse(HomeOS.load('accounts'));a.users=[{cid:'id',access:'example',expires:Date.now()+999999}];a.active='id';a.keys={claude:{key:'fake'},grok:{key:'fake'}};HomeOS.store('accounts',JSON.stringify(a));
 S.chosen={claude:'claude-test',grok:'grok-test',gpt:'gpt-test'};S.web={gpt:true,claude:true};
 S.threads=[{id:'one',title:'Devis',parent:'solo',turns:[],audit:[{text:'Vérifier la date.',done:false}],scratch:{docs:[],text:'draft'}},{id:'two',title:'Privé',private:true,parent:'solo',turns:[],audit:[{text:'DONNEE_PRIVEE',done:false}],scratch:{docs:[],text:''}}];
 S.memory=[{id:'m1',title:'Question',text:'From · demo@example.test\n\nPourriez-vous confirmer MAIL_PRIVE ?',mail6:Date.now(),on:true,parent:''}];S.current='one';draw()
});
await p.reload();await p.waitForTimeout(350);
await click('angelMain');await click('angelSettings');await click('angelTeam');await click('angelLead','gpt');await click('angelReview','claude');await click('angelReview','grok');await scr('team');
await click('angelAccept');await click('hide');await p.reload();await p.waitForTimeout(350);
await click('angelMain');await click('angelBrief');await scr('consent');
assert.equal((await p.evaluate(()=>reqs)).length,0);
await click('angelSend');await p.waitForFunction(()=>!busy&&thread()?.turns.length);
let [req,t]=await p.evaluate(()=>[reqs,thread()]);assert.equal(req.length,3);assert.equal(t.turns[0].replies.length,3);
assert(req[0].url.includes('openai.com'));for(const [i,x] of req.entries()){
 const s=JSON.stringify(x.obj);assert(s.includes('Vérifier la date'));assert(!s.includes('MAIL_PRIVE')&&!s.includes('DONNEE_PRIVEE'));assert(!x.obj.tools);
 if(i>0){assert(s.includes('Synthèse fictive 756'));assert(!s.includes('AVIS CLAUDE')&&!s.includes('AVIS GROK'))}
}
await scr('results');assert.equal(await p.locator('.byline').count(),3);
await p.evaluate(()=>{window.wantError=true;window.reqs=[]});await click('angelMain');await click('angelBrief');await click('angelSend');await p.waitForFunction(()=>!busy);assert.equal(await p.evaluate(()=>reqs.length),1);assert(await p.evaluate(()=>thread().turns[0].auditSkipped61));
await p.evaluate(()=>{window.wantError=false;window.reqs=[]});await click('angelMain');await click('angelBrief');await click('angelSend');await click('stop');await p.waitForTimeout(740);assert.equal(await p.evaluate(()=>reqs.length),1);assert.equal(await p.evaluate(()=>S.threads.find(t=>t.id==='one').scratch.text),'draft');assert.deepEqual(errs,[]);console.log('PASS 6.1 roles, persistence, approval, data isolation, error, abort, draft preserved')
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
