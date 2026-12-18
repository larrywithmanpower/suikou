// 預算看板：平常／快超支切換（換金額、進度條、啵啵表情）
document.querySelectorAll('.seg button').forEach(b=>b.addEventListener('click',()=>{
  const mood=b.dataset.mood;
  document.querySelectorAll('.seg button').forEach(x=>x.setAttribute('aria-selected',x===b));
  document.querySelectorAll('#moodPhone [data-ok]').forEach(el=>{
    const v=el.dataset[mood];
    if(el.tagName==='IMG')el.src=v;else if(el.tagName==='I')el.style.width=v;else el.textContent=v;
  });
}));
