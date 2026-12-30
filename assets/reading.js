'use strict';
// Tokenize on device. Keep model / archive data out of HTML attributes and navigation
// except for escaped, validated absolute HTTPS destinations.
const HomeReading=(()=>{
 const e=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
 const entities=x=>String(x||'').replace(/&(amp|quot|lt|gt|#39|nbsp);/gi,(_,k)=>({amp:'&',lt:'<',gt:'>',quot:'"', '#39':"'",nbsp:'\u00a0'})[k.toLowerCase()]);
 function safeLink(raw){
  try{const a=new URL(entities(raw));return a.protocol==='https:'&&!a.username&&!a.password?a.href:''}catch{return ''}
 }
 function render(source){
  function walk(items,depth=0){
   if(depth>32)throw Error('Document imbriqué');
   return (items||[]).map(t=>{
    const child=()=>t.tokens?walk(t.tokens,depth+1):e(entities(t.text));
    switch(t.type){
     case 'space':return '';
     case 'heading':{const k=Math.max(2,Math.min(5,t.depth+1));return '<h'+k+'>'+child()+'</h'+k+'>'}
     case 'paragraph':return '<p>'+child()+'</p>';
     case 'text':return child();
     case 'escape':return e(t.text);
     case 'strong':return '<strong>'+child()+'</strong>';
     case 'em':return '<em>'+child()+'</em>';
     case 'del':return '<s>'+child()+'</s>';
     case 'hr':return '<hr>';
     case 'br':return '<br>';
     case 'html':return /^<br\s*\/?>$/i.test(t.raw.trim())?'<br>':e(t.raw);
     case 'codespan':return '<code>'+e(t.text)+'</code>';
     case 'code':return '<pre tabindex="0"><code>'+e(t.text)+'</code></pre>';
     case 'checkbox':return t.checked?'☑ ':'☐ ';
     case 'list':{const k=t.ordered?'ol':'ul',n=Number(t.start);
      return '<'+k+(t.ordered&&Number.isInteger(n)&&n!==1?' start="'+n+'"':'')+'>'+walk(t.items,depth+1)+'</'+k+'>'}
     case 'list_item':return '<li>'+child()+'</li>';
     case 'blockquote':return '<blockquote>'+child()+'</blockquote>';
     case 'image':case 'link':{
      const url=safeLink(t.href),label=t.type==='image'?e(t.text||'Illustration'):child();
      return url?'<a rel="noopener noreferrer" href="'+e(url)+'">'+(label||e(url))+'</a>':label
     }
     case 'table':{
      const n=t.header.length,cell=(x,k)=>'<'+k+(x.align==='right'||x.align==='center'?' class="al-'+x.align+'"':'')+'><span>'+walk(x.tokens,depth+1)+'</span></'+k+'>';
      const result='<table><thead><tr>'+t.header.map(x=>cell(x,'th')).join('')+'</tr></thead><tbody>'+t.rows.map(r=>'<tr>'+r.map(x=>cell(x,'td')).join('')+'</tr>').join('')+'</tbody></table>';
      return '<div class="grid5'+(n>3?' wide5':'')+'"><div class="scroll5" tabindex="0" role="region" aria-label="Tableau, '+n+' colonnes">'+result+'</div>'+
       (n>=3?'<button type="button" class="rows5" aria-pressed="false">Lire par ligne</button>':'')+'</div>'
     }
     default:return e(t.raw);
    }
   }).join('')
  }
  try{return walk(marked.lexer(source,{gfm:true,breaks:true}))}catch{return '<p class="fallback5">'+e(source)+'</p>'}
 }
 function toggle(b){
  const g=b.closest('.grid5'),on=g.classList.toggle('stacked5'),table=g.querySelector('table');
  if(on){
   const names=Array.from(table.tHead.rows[0].cells,c=>c.textContent.trim());
   for(const r of table.tBodies[0].rows)for(const c of r.cells)c.dataset.label=names[c.cellIndex]||'';
   g.querySelector('.scroll5').scrollLeft=0;
  }
  b.setAttribute('aria-pressed',String(on));b.textContent=on?'Voir le tableau':'Lire par ligne';
  g.scrollIntoView({block:'start',behavior:'instant'})
 }
 // Keep both a plain-text rendition for messengers and HTML for rich text editors.
 function copy(source){
  const d=document.createElement('div');d.innerHTML=render(source);d.querySelectorAll('button').forEach(x=>x.remove());
  const html=d.innerHTML;
  for(const a of d.querySelectorAll('a'))if(a.textContent!==a.href)a.append(' ('+a.href+')');
  for(const br of d.querySelectorAll('br'))br.replaceWith('\n');
  for(const tr of d.querySelectorAll('tr'))tr.replaceWith(Array.from(tr.cells,c=>c.textContent.trim()).join('\t')+'\n');
  for(const li of Array.from(d.querySelectorAll('li')).reverse()){
   const list=li.parentElement;li.prepend(list.tagName==='OL'?(list.start+Array.from(list.children).indexOf(li))+'. ':'• ');li.append('\n')
  }
  for(const x of d.querySelectorAll('p,h2,h3,h4,h5,blockquote,table,pre,ol,ul,hr'))x.append('\n\n');
  return {html,text:d.textContent.replace(/\n{3,}/g,'\n\n').trim()}
 }
 document.addEventListener('click',ev=>{const b=ev.target.closest('button.rows5');if(b)toggle(b)});
 return {render,copy}
})();
