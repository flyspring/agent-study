const el=id=>document.getElementById(id),lab=el('lab'),chapter=+document.body.dataset.id
const button=(id,t)=>'<button id="'+id+'">'+t+'</button>', select=(id,label,items)=>'<label>'+label+'<select id="'+id+'">'+items.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')+'</select></label>',input=(id,label,v,max=100)=>'<label>'+label+'<input type="number" min="0" max="'+max+'" id="'+id+'" value="'+v+'"></label>',num=id=>Math.min(+el(id).max||100,Math.max(0,Math.round(+el(id).value))),box=(s)=>{lab.innerHTML=s+'<pre id="out" aria-live="polite"></pre>'},show=s=>el('out').textContent=s,on=(id,f)=>el(id).onclick=f, val=id=>el(id).value,chk=(id,label)=>'<label><input type="checkbox" id="'+id+'">'+label+'</label>',yes=id=>el(id).checked
if(chapter===0){
box(select('fault','远端行为',['正常回执','发送后丢回执','快照不完整','重复返回旧快照'])+input('budget','模型轮次',3,8)+button('step','推进一个事件')+button('reset','重放')+'<div id="timeline"></div>')
let s,log
function reset(){s={state:'构建上下文',left:num('budget'),evidence:[],effects:0,action:'',ctx:'目标 G1 · 无证据'};log=[];draw()}
function draw(){show('状态  '+s.state+'    剩余轮次  '+s.left+'    外部发信  '+s.effects+'\n本轮模型可见  '+s.ctx+'\n已提交观察  '+(s.evidence.join(' / ')||'无')+'\n待办  '+(s.action||'无')+'\n\n'+log.join('\n'));el('step').disabled=s.stop===true}
function move(){let fault=+val('fault'),next=(state,msg,stop=false)=>{log.push((log.length+1)+' · '+s.state+' → '+msg);s.state=state;s.stop=stop}
switch(s.state){
case '构建上下文':
if(!s.left){next('预算耗尽','保留证据，未获发送资格',true);break}
s.ctx='G1 / '+(s.evidence.join(' / ')||'无观察')+' / 已授权演示收件人';s.left--;s.action=!s.evidence.length?'快照 c1':s.evidence.includes('齐备')?'发送 c3 · intent K':'补查 c2';next('工具校验',s.action);break
case '工具校验':next('工具执行','演示身份、目标与参数通过');break
case '工具执行':
if(s.action.startsWith('发送')){s.effects++;s.action='意图 K';if(fault===1){next('待对账','远端已接收，本地未获回执');break}s.evidence.push('回执 R');s.action='';next('已完成','凭回执交付',true);break}
let obs=fault===3?'旧快照':fault===2&&!s.evidence.length?'覆盖八成':'齐备';s.action='';if(s.evidence.includes(obs)){next('停滞','同一证据版本重复，转人工',true);break}
s.evidence.push(obs);next('构建上下文','提交 '+obs);break
case '待对账':s.evidence.push('回执 R');s.action='';next('已完成','按 K 查到 R，不重发',true);break}
draw()}
on('step',move);on('reset',reset);lab.onchange=reset;reset()
}
if(chapter===1){
box('<label>合成指令 · 仅识别整数小时，如“以后上午9点发”<input id="phrase" value="以后上午9点发"></label>'+select('mode','确认作用域',['长期','仅当天','同级冲突待核'])+input('day','虚拟日',1,365)+button('parse','提取候选')+button('save','确认写入')+button('cor','采用冲突新值')+button('reject','保留原值')+'<label>查询<input id="query" value="周报几点发"></label>'+button('ask','检索')+button('forget','撤回全部')+button('sample','载入冲突例'))
let facts=[],draft=null,pending=null,seq=0
function report(msg){let d=num('day'),ok=/周报|时间|几点/.test(val('query')),list=facts.filter(f=>f.start<=d&&d<f.end).sort((a,b)=>b.temp-a.temp||b.id-a.id)
show(msg+'\n候选  '+(draft?draft.h+'点 / '+draft.d+'日 / '+['长期','当天','待核'][draft.m]:'无')+'\n冲突  '+(pending?pending.h+'点，待裁决':'无')+'\n读取结果  '+(!ok?'不支持该属性':pending?'待澄清，暂停自动发送':list.length?list[0].h+' 点 · 依据 v'+list[0].id:'无可用偏好')+'\n\n版本台账 · 左闭右开\n'+facts.map(f=>'v'+f.id+'  '+f.h+'点  ['+f.start+', '+f.end+') '+(f.temp?'例外':'默认')+(list.includes(f)?' · 有效，时效 '+Math.pow(.5,(d-f.start)/7).toFixed(2):' · 未生效或过期')).join('\n'))}
function parse(){let a=val('phrase').match(/\d+\s*点/g)||[];let h=parseInt(a[0]);draft=a.length===1&&h>=0&&h<24?{h,d:num('day'),m:+val('mode')}:null;report(draft?'请核对小时和作用域，限定语由你确认':'需要一个 0–23 的整数小时与“点”')}
function commit(x){let temp=x.m===1;if(facts.some(f=>f.start>x.d))return report('演示只允许按时间顺序写入')
for(let f of facts)if(f.temp===temp&&f.end>x.d)f.end=x.d
facts.push({id:++seq,start:x.d,end:temp?x.d+1:Infinity,h:x.h,temp});draft=pending=null;report('已提交')}
on('parse',parse);on('save',()=>{if(!draft||pending)return report('先提取候选，或解决现有冲突');if(draft.m===2){pending=draft;draft=null;report('等待裁决')}else commit(draft)})
on('cor',()=>pending?commit(pending):report('暂无冲突'));on('reject',()=>{pending=null;report('已保留原值')});on('ask',()=>report('按属性、日期和作用域读取'));on('forget',()=>{facts=[];pending=draft=null;el('phrase').value='';report('本页事实与候选已清空')});on('sample',()=>{facts=[];seq=0;el('day').value=2;commit({d:1,h:9,m:0});pending={d:2,h:11,m:2};report('新来源建议 11 点，先裁决')});lab.oninput=e=>{if(['phrase','day','mode'].includes(e.target.id))draft=null};report('先提取，再确认写入。数据仅存本页内存。')
}
if(chapter===2){
box(select('event','日历事件',['会议提前到 09:00','取消本次','会议仍为 09:30'])+chk('revoke','执行前撤回企业授权')+chk('quiet','静默到 09:10')+chk('late','数据仍有迟报')+button('run','推演当天')+button('again','重投相同事件'))
let prior=''
function run(again){let e=+val('event'),key=[e,yes('revoke'),yes('quiet'),yes('late')].join('-');if(again&&prior===key){show(el('out').textContent+'\n事件号已存在 · 未增加任务');return}
prior=key;let log=['07:00  实例 #1 · 09:20 交付','08:00  '+['改期，创建 #2 · 08:50 交付','取消 #1，保留下周规则','无修订'][e]]
if(e!==1){let at=e?'09:20':'08:50';log.push(at+'  '+(yes('revoke')?'授权已撤回，不读企业数据':yes('late')?'数据不齐，仅准备缺口说明':'生成工作区报告引用'));if(!yes('revoke'))log.push(yes('quiet')&&!e?'静默超出交付期限，仅存工作区，不补发':'仅向本人提示，未向经理发信')}
if(e!==2)log.push('09:20  旧定时器触发，实例 #1 已失效')
show(log.join('\n'))}on('run',()=>run(false));on('again',()=>run(true));run(false)
}
if(chapter===3){
box(input('weight','本周甲区占比 %',50)+input('a','甲区到店率 %',82)+input('b','乙区到店率 %',42)+select('order','分解次序',['先换到店率','先换权重','两种取平均'])+'<div id="bars"></div>'+button('reset','恢复样本'))
function calc(){let w=num('weight')/100,a=num('a'),b=num('b'),r=w*a+(1-w)*b,u=.75*a+.25*b-70,v=w*(a-80)+(1-w)*(b-40),inside=[u,v,(u+v)/2][+val('order')],mix=r-70-inside;el('bars').innerHTML=[['基期',70],['本期',r],['沿用旧权重',70+u]].map(([k,n])=>'<p>'+k+' '+n.toFixed(2)+'%<meter min="0" max="100" value="'+n+'"></meter></p>').join('')
show('组内贡献 '+inside.toFixed(2)+' pp\n构成贡献 '+mix.toFixed(2)+' pp\n净变化 '+(r-70).toFixed(2)+' pp\n闭合误差 '+Math.abs(r-70-inside-mix).toFixed(6)+'\n'+(w===0||w===1?'边界情景，缺组比率视作外给假设':'算术贡献不代表因果效应'))}
lab.oninput=calc;on('reset',()=>{['weight','a','b','order'].forEach((k,i)=>el(k).value=[50,82,42,0][i]);calc()});calc()
}
if(chapter===4){
box(select('policy','补丁策略',['只隐藏页面','校验授权代次','禁止所有结果'])+chk('test','未改动独立验收集')+chk('approve','已获负责人复核')+button('run','运行乱序与正例'))
function run(){let p=+val('policy'),guard=(version,current,allowed)=>p===0||p===1&&version===current&&allowed,old=guard(7,8,false),valid=guard(8,8,true),pass=!old&&valid&&yes('test')&&yes('approve')
show(['① 请求 A 携带 v7，挂起','② 收到撤权 v8，清空视图','③ A 晚到 → '+(old?'失败，旧值重现':'通过，旧值不可见'),'④ 合法区域 B 返回 v8 → '+(valid?'通过，展示 B':'失败，误伤正常读取'),'⑤ 验收集 '+(yes('test')?'可信':'待独立复跑')+' · 人审 '+(yes('approve')?'已记录':'待处理'),pass?'演示门槛通过，仍须验证服务端 AC-1 与重连 AC-3':'阻止合并'].join('\n'))}on('run',run);run()
}