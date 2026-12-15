{const el=document.getElementById('say'),w=['「咖啡 65」','「午餐 120」','「美金 100」','「藍瓶咖啡 180」'];let i=0;
el.addEventListener('animationiteration',()=>{i=(i+1)%w.length;el.textContent=w[i]})}
