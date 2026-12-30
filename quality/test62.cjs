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
 open(){},minimize(){},shared(){return ''},abort(){},takeGuardian(){return false},watch(raw){window.plan=raw&&JSON.parse(raw);return true},agendaOK(){return false},alertsOK(){return window.alertFlag},point(){return window.delivery||''},clearPoint(){window.delivery=''},
 request:(id,a,b)=>{if(a==='alerts'){window.alertFlag=true;part4(id,'ok');done4(id,'');return}if(a!=='net')throw Error('Unexpected request');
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

await click('angelMain');await click('angelSettings');await click('angelTeam');await click('angelLead','gpt');await click('angelReview','claude');await click('angelReview','grok');await click('angelAuto');await scr('opt62');await click('angelAccept');await click('hide');
await p.evaluate(()=>{S.threads[0].audit.push({text:'Vérifier la date.',done:false});Guardian.applyPlan()});
const payload=await p.evaluate(()=>window.plan.auto);
assert.equal(payload.team.length,3);assert.equal(payload.rows.length,1);assert(!JSON.stringify(payload).match(/DONNEE_PRIVEE|MAIL_PRIVE|fake|access_token/));assert(payload.rows[0].text.includes('date'));
assert.equal(await p.evaluate(()=>reqs.length),0);
const credentials=await p.evaluate(()=>HomeOS.load('accounts'));
async function scenario(kind){
 const w=await browser.newPage();
 await w.route('https://appassets.androidplatform.net/**',async route=>{
  const name=route.request().url().split('/').pop();
  if(name==='work')return route.fulfill({contentType:'text/html',body:`<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; base-uri 'none'"><script src='/bridge.js'></script><script src='/pulse.js'></script>`});
  if(!['pulse.js','bridge.js'].includes(name))throw Error('Unexpected request');
  await route.fulfill({path:root+name});
 });
 w.on('pageerror',e=>errs.push(e.message));
 await w.addInitScript(({payload,credentials,kind})=>{
  window.sent=[];
  const data={...payload,items:payload.rows.map(x=>x.text),now:'30/12/2026 10:30'};
  if(kind==='revoked')data.team[0].binding='account-change';
  window.HomeOS={packet:()=>JSON.stringify(data),load:()=>credentials,store:()=>true,complete:r=>window.got=JSON.parse(r),
   request(id,action,raw){
    const req=JSON.parse(raw);window.sent.push(req);const lead=req.url.includes('openai.com'),second=req.url.includes('anthropic.com');
    const words=lead?(kind==='silent'?'RIEN':'Tu as une date à vérifier.'):(kind==='reviewSilent'?'RIEN':kind==='dispute'&&second?'Vérifie si la date est passée.':'OK');
    const resp=second?{model:'claude-test',content:[{type:'text',text:words}]}:{model:lead?'gpt-test':'grok-test',output_text:words,output:[]};
    const status=(kind==='failure'||kind==='oneBad'&&second)?'400':'200';
    setTimeout(()=>{part4(id,status+'\njson\n'+JSON.stringify(resp));done4(id,'')},3);
   }};
 },{payload,credentials,kind});
 await w.goto('https://appassets.androidplatform.net/work');await w.waitForFunction(()=>window.got,null,{timeout:4000});
 const [out,sent]=await w.evaluate(()=>[got,sent]);await w.close();
 assert.equal(sent.length,kind==='revoked'?0:['failure','silent'].includes(kind)?1:3);
 for(const req of sent){assert(!req.body.includes('DONNEE_PRIVEE'));assert(!req.body.includes('MAIL_PRIVE'));assert(!JSON.parse(req.body).tools);assert(req.body.includes('Vérifier la date.'))}
 if(kind==='failure'||kind==='revoked')assert(out.error);
 else if(kind==='silent'||kind==='reviewSilent')assert(out.silent);
 else{assert.equal(out.reviews.length,2);assert.equal(out.disputed,kind!=='normal');assert(sent[1].body.includes(out.lead.text));assert(!sent[2].body.includes('Vérifie si la date est passée.'))}
 return out
}
for(const kind of ['normal','silent','reviewSilent','failure','oneBad','revoked','dispute']){
 const result=await scenario(kind);
 if(kind==='dispute'){
  await p.evaluate(({result,payload})=>{window.delivery=JSON.stringify({...result,team:payload.team,at:Date.now(),keys:payload.rows.map(r=>r.key)})},{result,payload});
  await click('angelMain');await scr('notice62');assert((await p.locator('.note62').innerText()).includes('Vérifie si la date est passée.'));
  await click('angelNoted');assert.equal(await p.locator('.note62').count(),0);
  await click('angelSettings');await click('angelToggle');assert.equal(await p.evaluate(()=>window.plan),'');await click('angelToggle');await click('hide');
  await p.evaluate(()=>{info.bindings.gpt='changed';Guardian.applyPlan()});assert(!await p.evaluate(()=>window.plan.auto));
 }
 console.log('PASS',kind)
}
assert.deepEqual(errs,[]);console.log('PASS 6.2 · consent, isolated worker, 3 models, silence, disagreement, dismissal, pause, revoked, no private text, no mail')
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
