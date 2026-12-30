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
let sample=fs.readFileSync('quality/lecture.md','utf8');
await send('GPT, reprends la note.');await expect('Réponse GPT');
await p.evaluate(s=>{
 let t=thread(),a=t.turns[0];t.title='Lecture et audit';a.replies[0].text=s;a.docs=[{name:'Original.txt',text:'JUSTIFICATIF'},{name:'Comparaison.txt',text:'ERREUR_ANTERIEURE'}];t.audit=[{text:'INDICE-AUDIT',done:false}];S.memory=[{id:'m5',title:'Règle',text:'INDICE-SOUVENIR',on:true,pin:true}];drawChat();$('stream').scrollTop=0;save()
},sample);
await scr('lecture');assert.equal(await p.locator('.read5 table').count(),3);assert.equal(await p.locator('.read5 ol li').count(),3);
await p.locator('.rows5').first().click();await scr('lignes');await p.locator('.rows5').first().click();
for(let width of [320,360,393,430,768]){
 await p.setViewportSize({width,height:820});
 let stats=await p.evaluate(()=>{let s=$('stream'),e=s.querySelector('.read5 .wide5 .scroll5');return [s.scrollWidth-s.clientWidth,e.scrollWidth-e.clientWidth]});
 assert.equal(stats[0],0);console.log('mobile widths',width,stats)
}
await p.setViewportSize({width:393,height:806});await p.evaluate(()=>{S.theme='night';applyStyle();document.querySelector('.wide5').scrollIntoView({block:'end'})});await scr('wide');
await p.evaluate(()=>{S.theme='light';applyStyle()});
const data=await p.evaluate(s=>{
 let d=document.createElement('div');d.innerHTML=HomeReading.render('**Oui** [Source](https://example.org/) ![imagette](https://example.org/image) <script>log(5)</script> [bad](javascript:alert()) <iframe src="http://example.org"></iframe>');
 return [!!d.querySelector('img,script,iframe,[onclick]'),[...d.querySelectorAll('a')].map(e=>e.href),HomeReading.copy(s).text]
},sample);
assert(!data[0]);assert(data[1].every(x=>x.startsWith('https://')));assert(!data[2].includes('**')&&!data[2].includes('|---'));console.log('rich text OK')
await p.fill('#draft','GPT et Claude, examinez cette clause.');await click('send');await expect('Avis à l’aveugle');await click('blind5');await p.locator('[data-prior5="0"]').check();await scr('blind');await click('confirm');await p.waitForFunction(()=>!busy&&thread()?.turns.length===2);
let prompts=await p.evaluate(()=>logs4.slice(-2).map(x=>x.body.input?.[0].content.at(-1).text||x.body.messages[0].content.at(-1).text));assert.equal(prompts[0],prompts[1]);assert(prompts[0].includes('JUSTIFICATIF'));assert(!/ERREUR_ANTERIEURE|INDICE-|reprends la note|Historique transcrit|contextuelle/.test(prompts[0]));
await send('Claude, confronte les avis');await p.waitForFunction(()=>!busy&&thread()?.turns.length===3);
let next=await p.evaluate(()=>logs4.at(-1).body.messages[0].content.at(-1).text);assert(next.includes('Réponse GPT')&&next.includes('Réponse Claude')&&next.includes('INDICE-AUDIT'));console.log('Blind mode & follow-up OK')
await p.evaluate(()=>{hide();page('memory')});await click('note','m5');await p.fill('#nText','Décision neuve');await click('keepnote');await click('note','m5');await p.locator('details').last().locator('summary').click();await click('oldnote5','0');assert.equal(await p.inputValue('#nText'),'INDICE-SOUVENIR');
await p.evaluate(()=>{hide();thread().parent='work';page('item','work')});await click('zone5');let res=await p.evaluate(async()=>{
 hide();fresh('ideas');let first=(await retrieve('reprends la note')).map(x=>x.title);fresh('work');let second=(await retrieve('reprends la note')).map(x=>x.title);return [first,second]
});assert(!res[0].includes('Lecture et audit')&&res[1].includes('Lecture et audit'));console.log('sealed folders & version history OK')
await p.evaluate(async()=>{hide();await vault('put','binarytest',new Blob(['sample document']));S.threads[0].turns[0].docs.push({file:'binarytest',name:'test.pdf',size:15});page('data')});await click('zip5');await click('zipConfirm5');
await p.waitForFunction(()=>window.exported?.name==='Home_lecture.zip');
let z=await p.evaluate(()=>{
 const docs=fflate.unzipSync(raw64(exported.base64)),values=Object.values(docs).map(v=>dec.decode(v));return [Object.keys(docs),values.some(x=>x==='sample document'),values.join(' ').includes('test123'),values.some(x=>x.includes('INDICE-SOUVENIR'))]
});assert(z[1]&&!z[2]&&z[3]&&z[0].some(k=>k.endsWith('Conversation.md')));assert.equal(z[0].filter(f=>f.endsWith('Original.txt')).length,1);assert(!z[0].some(f=>f.endsWith('.txt.txt'))); console.log('Portable ZIP OK',z[0]);
console.log('V5 DONE')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
