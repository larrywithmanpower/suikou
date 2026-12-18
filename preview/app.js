// 有 JS 才把區塊先藏起來等捲到再浮出（沒 JS 時內容照常顯示）
document.documentElement.classList.add('js');

// 預算看板：平常／快超支切換（換金額、進度條、啵啵表情）
document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{
  const mood=b.dataset.mood;
  document.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-selected',x===b));
  document.querySelectorAll('#moodPhone [data-ok]').forEach(el=>{
    const v=el.dataset[mood];
    if(el.tagName==='IMG')el.src=v;else if(el.tagName==='I')el.style.width=v;else el.textContent=v;
  });
}));

// 捲到才浮出：每個區塊裡的內容依序淡入往上
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('section:not(.hero) .w>*').forEach(el=>{el.classList.add('rv');io.observe(el)});

// 首屏：說話泡泡輪流換句子，手機裡的金額、最近一筆跟著換
{
  const hero=document.querySelector('.hero'),voice=hero.querySelector('.f-voice');
  const list=[...document.getElementById('sayList').content.querySelectorAll('i')].map(i=>{const [say,cat]=i.textContent.split('|');return{say,cat,n:+i.dataset.n,img:i.dataset.img}});
  const fmt=n=>'NT$ '+n.toLocaleString('en-US');
  let k=0;
  voice.addEventListener('animationiteration',()=>{
    k=(k+1)%list.length;const p=list[k];
    voice.querySelector('b').textContent='「'+p.say+'」';
    hero.querySelector('.f-done b').firstChild.textContent=p.cat;
    hero.querySelector('.f-done em').textContent='−NT$'+p.n;
    hero.querySelector('.hamt .b').textContent=fmt(748-p.n);
    hero.querySelector('.mamt .b').textContent=fmt(6620+p.n);
    hero.querySelector('.kpi .cx .b').textContent=fmt(180+p.n);
    const row=hero.querySelector('.lrow .in.b');
    row.querySelector('img').src='../img/app/'+p.img+'.webp';
    row.querySelector('.t b').textContent=p.cat;
    row.querySelector('.amt').textContent='-'+p.n;
  });
}
