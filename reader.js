const $=id=>document.getElementById(id), app=$("app"),ph="核心原理 核心能力 Personal_Agent 生产工程 海外实战 Coding_与创新".split(" "),types=["Core Theory","Architecture","Engineering Lab","Global Agent Case","AI Product Studio"],pages=["home","front","show","lab","know","me"],labels=["Academy","Frontier","Showcase","Lab","Knowledge","My Learning"],S=JSON.parse(localStorage.as4||'{}'),save=()=>localStorage.as4=JSON.stringify(S),id=n=>String(n).padStart(2,'0'),titles=outline.flat(),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
$("nav").innerHTML=pages.map((p,i)=>'<a href="#'+p+'">'+labels[i]+'</a>').join('')
$("theme").onclick=()=>{S.dark=document.body.classList.toggle('dark');save()}
document.body.classList.toggle('dark',!!S.dark)
const link=i=>'<a href="#'+(i+1)+'">'+titles[i]+'</a>',row=i=>'<a class="row" href="#'+(i+1)+'"><small style="grid-column:1">'+id(i+1)+'</small><small>'+types[i%5]+'</small><b>'+titles[i]+'</b><em>'+(S[i]?.done?'✓':S[i]?.star?'★':'↗')+'</em></a>',cards=x=>'<div class="grid">'+x.join('')+'</div>',ref=k=>'<a href="'+refs[k][1]+'" target="_blank" rel="noopener">'+refs[k][0]+' ↗</a>',flow=a=>'<div class="flow" onclick="this.classList.toggle(&quot;big&quot;)">'+a.map(x=>'<span>'+x+'</span>').join('<u>→</u>')+'</div>'
let scope=0,q=''
function render(){
let h=location.hash.slice(1)||'home',i=Number(h)-1,d=Math.floor(i/5),j=i%5,count=titles.filter((_,k)=>S[k]?.done).length,next=titles.findIndex((_,k)=>!S[k]?.done)
document.title=(titles[i]||labels[pages.indexOf(h)]||'Academy')+' · Agent Study'
if(titles[i]){
let [body,map,question,answer,key]=lessons[i],s=S[i]??={},demo=labs[d],src=demo.toString(),project=projects[projectIds[d]]
app.innerHTML='<article><small>DAY '+id(d+1)+'　/　'+types[j]+'　·　'+id(i+1)+' / 150</small><h1>'+titles[i]+'</h1><a href="#home">← 学习路线</a>　<button id="star">'+(s.star?'★ 已收藏':'☆ 收藏')+'</button><h3>'+question+'</h3><p>'+body+'</p>'+(j>=3?'<small>公开记录 · '+refs[key][2]+'<br>课程中的实现、验收和商业建议均为教学推演。</small>':'')+flow(map.split('>'))+'<small>点图缩放 · 逐步查看节点</small> <button id="step">下一步</button> <button id="reset">重置</button><p id="trace"></p>'+
(j===2?'<h3>运行实验 · JavaScript</h3><pre><code>'+esc(src).replace(/\b(const|return|let|if|else|for|true|false)\b/g,'<i>$1</i>')+'</code></pre><button id="copy">复制函数</button> <label>输入 x <input id="x" type="number" min="0" max="100" value="1" style="width:90px"></label> <button id="run">运行</button><p class="console"><output id="result"></output></p>':'')+
(j===1||j===2?'<h3>源码对读 · '+project[0]+'</h3><p>'+project[1]+'</p><a href="'+project[2]+'">查看核心模块 ↗</a>':'')+
'<details><summary>先回答开头的问题，再展开核对</summary><p>'+answer+'</p><button id="ok">已掌握</button> <button id="again">需要复习</button> <small id="grade">'+(s.grade||'')+'</small></details><p>延伸阅读 · '+ref(key)+'</p><small>同日关联</small><p>'+outline[d].map((_,a)=>d*5+a===i?'本节':link(d*5+a)).join('　')+'</p><textarea id="memo" placeholder="记录自己的推导和疑问 · 仅存于此浏览器"></textarea><footer>'+(i?'<a href="#'+i+'">上一节</a>':'')+'<button class="primary" id="done">'+(s.done?'撤销完成':'标为完成')+'</button>'+(i<149?'<a href="#'+(i+2)+'">下一节 →</a>':'<a href="#me">复盘</a>')+'</footer></article>'
let pos=-1,nodes=app.querySelectorAll('.flow span')
function show(){nodes.forEach((n,k)=>n.classList.toggle('on',k===pos));$('trace').textContent=pos<0?'':map.split('>').slice(0,pos+1).join(' → ')}
$('step').onclick=()=>{pos=(pos+1)%nodes.length;show()};$('reset').onclick=()=>{pos=-1;show()}
$('memo').value=s.note||'';$('memo').oninput=e=>{s.note=e.target.value;save()}
for(let a of ['star','done'])$(a).onclick=()=>{s[a]=!s[a];s.date=Date.now();save();render()}
for(let a of ['ok','again'])$(a).onclick=()=>{$('grade').textContent=s.grade=$(a).textContent;save()}
if(j===2){$('run').onclick=()=>{$('result').textContent=JSON.stringify(demo(Math.min(100,Math.max(0,+$('x').value))),null,2)};$('run').click();$('copy').onclick=async()=>{await navigator.clipboard.writeText('const lab = '+src+';\\nconsole.log(lab(1))');$('copy').textContent='已复制'}}
return}
let ids=titles.map((_,n)=>n),p=pages.indexOf(h)
if(p<=0){
app.innerHTML='<aside><svg viewBox="0 0 460 300" aria-hidden="true">'+Array.from({length:32},(_,k)=>'<ellipse cx="225" cy="150" rx="174" ry="69" fill="none" stroke="hsl('+(165+k*3)+' 91% 75%)" transform="rotate('+k*5+' 225 150)"/>').join('')+'</svg><small>AGENT STUDY　 /　 04　　30 DAYS</small><h1>从原理到智能体实战</h1>六个阶段　·　每天五节　·　已完成 '+count+' / 150<br><a href="#'+(next<0?'me':next+1)+'">'+(next<0?'学习复盘':count?'继续学习 →':'开始第一课 →')+'</a></aside><input id="query" type="search" placeholder="搜索课程、技术或案例"><footer><select id="scope"><option>全部阶段</option>'+ph.map((v,k)=>'<option>'+id(k+1)+'　'+v.replaceAll('_',' ')+'</option>').join('')+'</select><a href="lessons/01-agent-boundaries.html">原课 · 决策边界</a><a href="lessons/02-tool-contracts.html">原课 · 工具契约</a></footer><div id="list"></div>'
function list(){$('list').innerHTML=outline.map((a,k)=>{let items=a.map((v,l)=>k*5+l).filter(t=>(!scope||Math.floor(t/25)===scope-1)&&(titles[t]+lessons[t].join(' ')).toLowerCase().includes(q.toLowerCase()));return items.length?'<section id="day'+k+'"><small>'+ph[Math.floor(k/5)].replaceAll('_',' ')+'</small><h2>Day '+id(k+1)+'　'+a[0]+'</h2>'+items.map(row).join('')+'</section>':''}).join('')||'未找到课程'}
$('scope').selectedIndex=scope;$('scope').onchange=e=>{scope=e.target.selectedIndex;list()};$('query').value=q;$('query').oninput=e=>{q=e.target.value;list()};list();return}
app.innerHTML='<h1>'+labels[p]+'</h1>'
if(p===1)app.innerHTML+='<p>研究札记 · 首期选读</p>'+cards(front.map(([k,v,n])=>'<section>'+ref(k)+'<p>'+v+'</p>'+link(n)+'</section>'))
if(p===2)app.innerHTML+=cards(Object.keys(refs).filter(k=>refs[k][2]).map(k=>'<section>'+ref(k)+'<p>'+refs[k][2]+'</p>'+ids.filter(t=>lessons[t][4]===k&&t%5>=3).map(row).join('')+'</section>'))
if(p===3)app.innerHTML+='<section>30 个本地实验 · 改变数值，观察输出差异。'+ids.filter(t=>t%5===2).map(row).join('')+'</section>'
if(p===4)app.innerHTML+='<section><h2>知识路径 · 点击概念跳转</h2>'+paths.map(a=>flow(a.map(link))).join('')+'</section>'+cards(projects.map(([n,v,u])=>'<section><a href="'+u+'">'+n+' ↗</a><p>'+v+'</p></section>'))
if(p===5)app.innerHTML+='<section>已完成 '+count+' / 150　<progress value="'+count+'" max="150"></progress><p>近七天标记完成 '+ids.filter(t=>S[t]?.done&&Date.now()-S[t].date<604800000).length+' 节 · 记录仅存本机</p>'+outline.map((a,k)=>'<a href="#'+(5*k+1)+'">D'+id(k+1)+'　'+a.filter((_,l)=>S[5*k+l]?.done).length+'/5</a>').join('　')+'</section>'+['收藏','笔记','需要复习'].map((v,k)=>'<section><h2>'+v+'</h2>'+ids.filter(t=>[S[t]?.star,S[t]?.note,S[t]?.grade===v][k]).map(t=>row(t)+(k===1?'<p>'+esc(S[t].note)+'</p>':'')).join('')+'</section>').join('')
}
onhashchange=()=>{render();scrollTo(0,0)};render()