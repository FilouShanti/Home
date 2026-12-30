/* Launch with node quality/check-memory.cjs (Node 20+), from the project root.
   Only synthetic data and packaged model weights are used. */
const assert=require('node:assert/strict'),fs=require('fs'),vm=require('node:vm');
const root=process.argv[2]||'assets/',src=fs.readFileSync(root+'app.js','utf8');
const readPart=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const S={scope:'all',folders:[],threads:[],memory:[]};
const mem=vm.runInNewContext(readPart('const norm=s=>','const uniq=')+readPart('const baseParent=','let memoEdit')+readPart('function privateZone(','function versionUI5(')+';({retrieve})',{
 S,thread:()=>null,entry:()=>({parent:'solo'}),folder:id=>S.folders.find(f=>f.id===id),replies:a=>a.replies||[],toast:e=>{throw Error(e)},performance,setTimeout,
 fetch:async p=>new Response(fs.readFileSync(root+p))
});
function make(q,i){return {title:'Trace',id:'th'+i,parent:'solo',turns:[{q,id:'i'+i,docs:[],replies:[]}]}}
(async()=>{
 const A=Array.from({length:1201},(_,i)=>make('Rapprochement trimestriel des actions et des obligations sur les marchés asiatiques, rapport '+i,i));
 A[1200]=make('Une voiture stationnée dans un garage fermé.',1200);
 const hits=[];
 for(const i of [809,810,811,812,813]){
  S.threads=A.slice();[S.threads[1200],S.threads[i]]=[S.threads[i],S.threads[1200]];
  const matches=await mem.retrieve('A car parked in a building');
  hits.push(matches.some(m=>m.tid==='th1200'))
 }
 console.log('retrieval at 5 positions',hits);
 if(process.argv[2])return;
 assert(hits.every(Boolean));
 const a="Le client finance le fournisseur.",b="Le fournisseur finance le client.";
 S.threads=[make(a,0),make(b,1)];
 for(const order of [false,true]){
  if(order)S.threads.reverse();
  for(const name of [a,b])assert((await mem.retrieve(name))[0].text.includes(name))
 }
 console.log('Exact word sequence, both directions OK');
 S.threads=[make(a,0),make(a,1)];S.threads[0].private=true;
 S.folders=[{id:'p',isolated5:true},{id:'c',parent:'p'}];S.threads[1].parent='c';
 assert.equal((await mem.retrieve(a)).length,0);
 S.threads[0].private=false;assert.equal((await mem.retrieve(a)).length,1);
 S.scope='off';assert.equal((await mem.retrieve(a)).length,0);S.scope='all';
 S.threads=Array.from({length:25},(_,i)=>make(a+' '+i,i));
 assert.equal((await mem.retrieve(a)).length,6);
 console.log('Privacy and limit of 6 excerpts OK');
})().catch(err=>{console.error(err);process.exit(1)});
