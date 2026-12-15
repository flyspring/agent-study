const key='bench41-'+chapter,state=JSON.parse(localStorage.getItem(key)||'{}'),saveState=()=>localStorage.setItem(key,JSON.stringify(state))
function paint(){el('done').textContent=state.done?'✓ 已完成 · 撤销':'标记完成';el('favorite').textContent=state.star?'★ 已收藏':'☆ 收藏';el('memo').value=state.note||''}
paint();on('done',()=>{state.done=!state.done;saveState();paint()});on('favorite',()=>{state.star=!state.star;saveState();paint()});el('memo').oninput=e=>{state.note=e.target.value;saveState()}
document.body.classList.toggle('night',localStorage.benchNight==='1');on('theme',()=>localStorage.benchNight=document.body.classList.toggle('night')?'1':'0')
el('menu').open=innerWidth>920;document.querySelector('.zoom').onclick=e=>e.target.parentNode.classList.toggle('wide')
for(let pre of document.querySelectorAll('pre.code')){let b=document.createElement('button');b.textContent='复制代码';b.onclick=async()=>{try{await navigator.clipboard.writeText(pre.textContent);b.textContent='已复制'}catch{b.textContent='请选中代码复制'}};pre.after(b)}
const headings=[...document.querySelectorAll('h2')];onscroll=()=>{el('bar').style.width=100*scrollY/Math.max(1,document.body.scrollHeight-innerHeight)+'%';let h=headings.filter(a=>a.getBoundingClientRect().top<160).at(-1);for(let a of document.querySelectorAll('aside a'))a.classList.toggle('active',a.hash==='#'+h?.id)}
