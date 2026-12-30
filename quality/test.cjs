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
await p.addInitScript(()=>{
 window.logs4=[];window.HomeOS={
 load:k=>localStorage.getItem('mock'+k)||'',store:(k,s)=>{localStorage.setItem('mock'+k,s);return true},open(){},minimize(){},shared(){return ''},abort(){},
 request:(id,a,b)=>{if(a==='export'){window.exported=JSON.parse(b);part4(id,'ok');done4(id,'');return}
 if(a==='calendar'){part4(id,'[{"title":"Test","start":456,"end":789}]');done4(id,'');return}
 if(a!=='net')return done4(id,'bad mock');
 let {url,method,body,headers}=JSON.parse(b),g=url.includes('api.openai.com'),j=g?{data:[{slug:'gpt-6.3-astra',name:'GPT-6.3-Astra',visibility:'list',supported_reasoning_levels:['low','medium','high','xhigh','max','ultra','persistent']}]}:{data:[{id:'claude-sonnet-5-6',display_name:'Sonnet 5.6'}]};
 if(url.includes('notion.com'))j=url.endsWith('search')?{results:[{id:'aaaabbbb111122223333444455556666',properties:{title:{type:'title',title:[{plain_text:'Ma page'}]}}}]}:{markdown:'# TEST NOTION'};
 else if(method==='POST'){
  window.logs4.push({url,body:JSON.parse(body)});
  j=g?{output_text:'Réponse GPT',model:'gpt-6.3-astra',output:[]}:{model:'claude-sonnet-5-6',content:[{type:'text',text:'Réponse Claude'},{type:'web_fetch_tool_result',content:{type:'web_fetch_result',url:'https://example.org/'}}],usage:{output_tokens:25,input_tokens:255}}
 }
 setTimeout(()=>{part4(id,'200\njson\n'+JSON.stringify(j));done4(id,'')},g&&method==='POST'?900:20)}
 }
});
let click=(a,v)=>p.locator('[data-a="'+a+'"]'+(v==null?'':'[data-v="'+v+'"]')).first().click(),scr=async a=>{await p.waitForTimeout(300);await p.screenshot({path:'quality/'+a+'.png'})};
const expect=async x=>await p.getByText(x,{exact:false}).first().waitFor({state:'visible'});
await p.goto('https://appassets.androidplatform.net/index.html');
await scr('intro');await click('blank4');await click('connect','claude');await p.fill('#secret','test123');await click('authorize');await expect('Autoriser la recherche web');await click('web');await click('select','claude');
await p.evaluate(()=>{let a=JSON.parse(HomeOS.load('accounts'));a.users=[{cid:'id',access:'example',expires:Date.now()+999999}];a.active='id';HomeOS.store('accounts',JSON.stringify(a))});
await p.reload();await p.waitForTimeout(250);await click('menu');await click('settings');await click('connections');await scr('list');await click('connect','gpt');await click('pickSettings','gpt');await scr('tune');await click('select','gpt');
const send=async q=>{await p.fill('#draft',q);await click('send');await expect('Partager ce contexte');await click('confirm')};
await send('GPT et Claude, quelles sont les dates des congés ?');await expect('Réponse Claude');assert.equal(await p.locator('.byline').count(),1);await expect('Réponse GPT');await scr('duo');
console.log(await p.locator('.byline').allTextContents());
let hist=await p.evaluate(()=>logs4);console.log(hist.map(x=>[x.url,x.body.tools]));hist.sort((a,b)=>a.body.input?-1:1);assert(hist[1].body.tools.some(x=>x.name==='web_fetch'));assert.equal(hist[1].body.messages[0].content.at(-1).text,hist[0].body.input[0].content.at(-1).text);
await click('thread');await click('audit4');await p.fill('#auditText','Vérifier le montant\nLe prix inclut-il la TVA ?');await click('addAudit');await click('checkAudit');await scr('audit');await p.evaluate(()=>hide());
await click('menu');await click('settings');await click('memory');await click('newnote');await p.fill('#nTitle','Repère');await p.fill('#nText','Le nom de code des vacances est FRAMBOISE.');await click('keepnote');await scr('memory');await p.evaluate(()=>hide());await click('new');
await p.fill('#draft','Claude, quel est le nom de code des vacances ?');await click('send');await expect('Partager ce contexte');await scr('sharing');await click('confirm');
await p.waitForTimeout(200);hist=await p.evaluate(()=>logs4);assert(hist.at(-1).body.messages[0].content[0].text.includes('FRAMBOISE'));console.log('contexte ok');
await p.evaluate(()=>{thread().private=true;save();fresh()});assert(await p.evaluate(async()=>!(await retrieve('dates des vacances')).some(m=>m.text.includes('FRAMBOISE')&&m.tid)));
await p.evaluate(()=>page('sources4'));
await p.setInputFiles('#ingest',[{name:'claude.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify([{name:'Exemple Claude',chat_messages:[{sender:'human',text:'Bonjour'},{sender:'assistant',text:'Exemple A'}]}]))},{name:'conversations-000.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify([{title:'Exemple GPT',mapping:{'1':{message:{author:{role:'user'},content:{parts:['Maison']}}},'2':{parent:'1',message:{author:{role:'assistant'},content:{parts:['Pièce B']}}}},current_node:'2'}]))}]);
await expect('Choisir les éléments');await click('all4');await scr('review');await click('commit4');await p.waitForTimeout(200);console.log(await p.evaluate(()=>S.threads.map(t=>t.title)));
await p.evaluate(()=>{hide();page('data')});await click('export');await p.waitForTimeout(200);console.log('export',await p.evaluate(()=>[exported.name,atob(exported.base64).includes('test123'),validateSave(S)]));assert(await p.evaluate(()=>!atob(exported.base64).includes('test123')));
await p.evaluate(()=>read4(new Blob([raw64(exported.base64)])));await expect('Restaurer Home');await click('restoreNow');await p.waitForTimeout(200);assert.equal(await p.evaluate(()=>S.threads.length),4);
console.log('scores',await p.evaluate(async()=>{await loadModel();return ['trouver un crédit immobilier','dette et emprunt bancaire','framboises de saison','contrat de confidentialité','trouver un prêt pour une maison'].map(x=>[x,dot(embed(x),embed('financement pour acheter un logement'))])}));
await p.evaluate(()=>{page('sources4');let b=fflate.zipSync({'test.md':enc.encode('Quelques nouvelles notes')});return loadImports([new File([b],'memory.zip')])});await expect('Choisir les éléments');await click('commit4');console.log('zip',await p.evaluate(()=>S.memory.map(m=>m.title)));
await p.evaluate(()=>{hide();page('sources4')});await click('cal4');await expect('Choisir les éléments');await p.evaluate(()=>goBack());await click('notion');await p.fill('#notionSecret','test');await click('notionList');await click('notionGet');await expect('Choisir les éléments');
await p.evaluate(()=>{hide();fresh();page('choose')});await click('span','one');await p.evaluate(()=>hide());await send('Claude, FRAMBOISE et vacances');await p.waitForTimeout(200);console.log('isolated message',await p.evaluate(()=>logs4.at(-1).body.messages[0].content.at(-1).text));
await p.evaluate(()=>{hide();page('settings')});await scr('settings');
await p.evaluate(()=>{hide();page('data')});await click('seal4');await p.fill('#pass4','a test password 1');await p.fill('#repeat4','a test password 1');await click('saveSeal4');
await p.waitForFunction(()=>exported.name==='Home_protege.json');assert(await p.evaluate(()=>!atob(exported.base64).includes('FRAMBOISE')));
await p.evaluate(()=>read4(new Blob([raw64(exported.base64)])));await p.fill('#pass4','fail');await click('openSeal4');await expect('incorrecte');await p.fill('#pass4','a test password 1');await click('openSeal4');await expect('Restaurer Home');await click('restoreNow');await p.waitForTimeout(300);assert.equal(await p.evaluate(()=>S.memory.length),2);
console.log('Sealed restore OK');
await p.evaluate(async()=>{
 let copy=JSON.parse(JSON.stringify(S));delete copy.v4;delete copy.scope;delete copy.memory;delete copy.started;delete copy.fetchPages;
 copy.v3=true;copy.threads=copy.threads.slice(-1);let t=copy.threads[0];delete t.audit;t.title='Projet essai V3';t.turns[0].docs=[{name:'note.pdf',size:4,file:'abc3'}];copy.current=t.id;copy.pieces={abc3:btoa('memo')};
 await read4(new Blob([JSON.stringify(copy)]))
});
await expect('Restaurer Home');await click('restoreNow');await p.waitForTimeout(300);
assert.deepEqual(await p.evaluate(async()=>[thread().title,S.memory.length,(await (await vault('get',thread().turns[0].docs[0].file)).text()),S.models.includes('claude')]),['Projet essai V3',0,'memo',true]);console.log('Restore V3 incl. binary attachment OK');
await p.evaluate(()=>{hide();page('connect','claude')});await click('rotate4');await p.fill('#secret','test456');await p.fill('#until4','2027-01-30');await click('authorize');await expect('Autoriser la recherche web');assert(await p.evaluate(()=>JSON.parse(HomeOS.load('accounts')).keys.claude.until==='2027-01-30'));
console.log('Rotate key OK')
await p.evaluate(()=>{hide();page('sources4')});await click('how4');await scr('how');await p.evaluate(()=>{hide();fresh()});
const large=await p.evaluate(async()=>{
 let a=[{name:'Général',chat_messages:[{sender:'human',text:'une question ?'},{sender:'assistant',text:'Réponse avec un " et }'}]},{name:'Audit',chat_messages:[{sender:'human',text:'x'.repeat(160000)+' Monsieur Érable'},{sender:'assistant',text:'ok'}]}], outs=[];
 const j=enc.encode(JSON.stringify(a)),z=fflate.zipSync({'folder/conversations.json':j,'images/test.jpg':j});
 const m=enc.encode('From a@example.com Mon Nov 25 03:06:27 2026\nSubject: =?UTF-8?B?U3VqZXQ=?=\nTo: a@example.com\nContent-type: multipart/alternative; boundary="b"\n\n--b\nContent-type: text/plain; charset=UTF-8\nContent-transfer-encoding: quoted-printable\n\n=C3=89rable\n--b--\nFrom b@foreign.com Tue Jun 15 13:15:03 2025\nSubject: different\n\nAnother unrelated topic');
 for(const [bin,name] of [[j,'conversations.json'],[z,'GPT.zip'],[m,'courriel.mbox']]){
   hide();page('big4');await largeImport(new File([bin],name),'erable');outs.push(incoming.map(x=>x.title));
 }
 return outs
});console.log('large filtered import',large);assert.deepEqual(large,[['Audit'],['Audit'],['Sujet']]);

let authResult=await p.evaluate(async()=>{
 const jwts=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify']);
 let auth,nonce,cid='fake_h4_oauth',format=s=>safe64(enc.encode(JSON.stringify(s)));
 HomeOS.request=async(id,a,b)=>{
   let req=JSON.parse(b),ret=j=>{part4(id,typeof j==='string'?j:'200\njson\n'+JSON.stringify(j));done4(id,'')};
   if(a==='login'){auth=new URL(req.url).searchParams;nonce=auth.get('nonce');return ret('code=test123&client_id='+cid+'&state='+auth.get('state'))}
   if(req.url.endsWith('/oauth/token')){
    let body=new URLSearchParams(req.body);if(await digest(body.get('code_verifier'))!==auth.get('code_challenge'))return done4(id,'PKCE problem');
    const data=format({alg:'RS256',kid:'1'})+'.'+format({iss:'https://auth.openai.com',nonce,sub:'unique_user',aud:cid,exp:Date.now()/1000+1200});
    const sig=await crypto.subtle.sign({name:'RSASSA-PKCS1-v1_5'},jwts.privateKey,enc.encode(data));
    return ret({access_token:'dummy',scope:'chatgpt.tokens.use.direct',id_token:data+'.'+safe64(new Uint8Array(sig))});
   }
   if(req.url.endsWith('jwks.json'))return ret({keys:[{...await crypto.subtle.exportKey('jwk',jwts.publicKey),kid:'1'}]});
   if(req.url.endsWith('/responses')&&req.headers.Authorization==='Bearer dummy')return ret('200\nevent\ndata: {"type":"response.output_text.delta","delta":"bonjour"}\ndata: {"type":"response.completed","response":{"status":"completed","model":"test"}}\n');
   done4(id,'bad mock')
 };
 await api('oauth',{});let r=await api('chat',{m:'gpt',model:'test',prompt:'hello',web:false,files:[]});
 return [r.text,(await api('status')).users.some(x=>x.cid===cid&&x.connected)]
});assert.deepEqual(authResult,['bonjour',true]);console.log('Mock OAuth and SSE OK')

console.log('DONE TEST')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
