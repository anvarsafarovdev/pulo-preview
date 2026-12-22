/* The bottom view bar: wire its segments, add the fold button. Pages call kitBar(S, render). */
function kitBar(S,render){
  const bar=document.querySelector('.strip'); if(!bar) return;
  const f=document.createElement('button'); f.className='fold'; f.type='button'; f.textContent='Hide';
  f.onclick=()=>{bar.classList.toggle('min'); f.textContent=bar.classList.contains('min')?'Views':'Hide';};
  bar.appendChild(f);
  const sync=()=>document.querySelectorAll('.strip .seg').forEach(s=>s.querySelectorAll('button').forEach(b=>b.classList.toggle('on',S[s.dataset.k]===b.dataset.v)));
  document.querySelectorAll('.strip .seg').forEach(s=>s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S[s.dataset.k]=b.dataset.v;sync();render();}));
  try{window.Telegram&&Telegram.WebApp&&(Telegram.WebApp.ready(),Telegram.WebApp.expand())}catch(e){}
  const q=new URLSearchParams(location.search);for(const k in S){if(q.get(k)!==null)S[k]=q.get(k);}
  sync(); return sync;
}
