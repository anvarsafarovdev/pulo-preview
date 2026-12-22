/* The bottom view bar: wire its segments, add the fold button. Pages call kitBar(S, render). */
/* The app sets html{font-size:clamp(16px,4.6vw,19px)}: on a 360 phone that is 16.56px, on 320 it is 16px. A desktop
   window would give 19px and draw every rem 15% too big, so the page's root size follows the phone being drawn. */
function kitRem(S){const w=S&&S.phone==='320'?320:360;document.documentElement.style.fontSize=Math.min(19,Math.max(16,w*0.046))+'px';}
function kitBar(S,render){
  const bar=document.querySelector('.strip'); if(!bar) return;
  const f=document.createElement('button'); f.className='fold'; f.type='button'; f.textContent='Hide';
  f.onclick=()=>{bar.classList.toggle('min'); f.textContent=bar.classList.contains('min')?'Views':'Hide';};
  bar.appendChild(f);
  const sync=()=>document.querySelectorAll('.strip .seg').forEach(s=>s.querySelectorAll('button').forEach(b=>b.classList.toggle('on',S[s.dataset.k]===b.dataset.v)));
  document.querySelectorAll('.strip .seg').forEach(s=>s.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S[s.dataset.k]=b.dataset.v;sync();kitRem(S);render();}));
  try{window.Telegram&&Telegram.WebApp&&(Telegram.WebApp.ready(),Telegram.WebApp.expand())}catch(e){}
  const q=new URLSearchParams(location.search);for(const k in S){if(q.get(k)!==null)S[k]=q.get(k);}
  sync(); kitRem(S); return sync;
}
