// All course content and stroke data are served from this site. See SOURCES.md.
const hskPage=(()=>{
 const focusPy=u=>u.samples[0].py[u.samples[0].tokens.indexOf(u.focus)].toLowerCase()
 const tabs={write:'Luyện nét',rad:'Bộ thủ',words:'Từ vựng',learn:'Bài học',review:'Ôn lại'}
 const all=Object.keys(hanziIndex).sort((a,b)=>hanziIndex[a].n-hanziIndex[b].n)
 const levels=[1,2,3]
 const units=l=>hskGrammar.filter(x=>x.level===l)
 const chars=l=>all.filter(c=>hanziIndex[c].level===l)
 const label=r=>r+(radShapes[r]?' / '+radShapes[r]:'')+' · '+radNames[r]
 const shape=r=>radShapes[r]?.[0]
 const ext=(url,title)=>`<a class="purple sm" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(title)} ↗</a>`
 const memories={
 一:'Kẻ một đường chân trời, từ trái sang phải.',二:'Nhìn hai đường ngang. Đường dưới dài hơn.',三:'Đếm ba tầng. Nét giữa ngắn, chân đế dài.',十:'Kẻ ngang trước rồi hạ nét sổ qua giữa.',人:'Hai chân đang bước. Phẩy trái trước, mác phải sau.',大:'Hình người dang hai tay thật rộng.',天:'Thêm một đường trên đầu 大 để nhớ bầu trời.',太:'Đặt một chấm dưới chỗ giao nhau của 大.',本:'Tưởng tượng nét ngắn đánh dấu gốc một thân cây 木.',木:'Thân cây ở giữa, hai cành xòe ra hai phía.',好:'Nhìn 女 bên trái và 子 bên phải như hai người đứng cạnh nhau.',你:'Đầu tiên viết 亻 như người đối diện, rồi viết 尔 ở bên phải.',他:'Ghép dáng người 亻 với 也. Đổi bên trái thành 女 sẽ được 她.',她:'Bên trái là 女, bên phải giữ 也 như trong 他.',们:'Hình dung nhiều người 亻 đi qua cánh cửa 门.',休:'Một người 亻 dựa vào cây 木 để nghỉ.',体:'Nhớ một người 亻 đứng cạnh 本. So sánh với 休, tìm nét ngang nhỏ.',男:'Tưởng tượng một người dùng sức 力 ngoài ruộng 田.',明:'Đặt mặt trời 日 và mặt trăng 月 cạnh nhau để gợi ánh sáng.',日:'Một khung kín chia hai tầng. Đáy khung viết sau cùng.',目:'Thêm một vạch bên trong 日 để hình dung con mắt có hai mí.',月:'Nét trái uốn xuống, hai vạch ngắn ở trong như hai vệt sáng.',口:'Hình miệng mở. Cạnh trên và cạnh phải là một nét gập.',中:'Một nét sổ xuyên giữa khung 口.',喝:'Nhìn 口 bên trái. Tưởng tượng miệng chạm vào cốc khi uống.',吃:'Miệng 口 ở trái, 乞 ở phải. Chú ý chiếc móc ở nét cuối.',吗:'Miệng 口 đặt câu hỏi, 马 bên phải nhắc âm ma.',妈:'Đổi miệng 口 trong 吗 thành 女 để nhớ mā, mẹ.',字:'Hãy hình dung đứa trẻ 子 ngồi học chữ dưới mái nhà 宀.',学:'Nhìn ba nét nhỏ trên cùng và 子 ở dưới như em bé đi học.',看:'Hình dung bàn tay che nắng phía trên mắt 目 khi nhìn xa.',晴:'Ngày nắng có mặt trời 日. Bên phải là 青 giống 睛.',睛:'Con mắt 目 bên trái có hai vạch trong. So sánh với 日 trong 晴.',草:'Cỏ mọc trên đầu 早, tạo thành 艹.',花:'Hai mầm cây 艹 trên 化 gợi một bông hoa.',林:'Hai cây 木 cạnh nhau thành rừng.',树:'Cây 木 đứng bên trái. Tìm 又 rồi 寸 ở bên phải.',水:'Nhìn dòng nước ở giữa rồi thêm các nhánh chảy ra hai bên.',茶:'Nhớ lá trà 艹 trên cao, người 人 ở giữa và phần giống cây ở dưới.',问:'Miệng 口 ở trong cửa 门 như khách đang hỏi đường.',间:'Tia nắng 日 lọt qua khe cửa 门.',早:'Mặt trời 日 nhô trên chiếc cọc 十 vào buổi sớm.',雨:'Đếm bốn giọt mưa dưới mái ngang.',坐:'Hai người 人 cùng ngồi trên mặt đất 土.',从:'Hai người 人 nối đuôi nhau, người bên trái nhỏ hơn.',朋:'Hai hình 月 đứng cạnh nhau như đôi bạn.',意:'Phần trên là 音, bên dưới là 心. Thử nhớ một âm thanh đọng trong lòng.',想:'Tưởng tượng điều mình nhìn thấy từ 相 còn lưu trong tim 心.',安:'Hình dung một người phụ nữ 女 ở yên dưới mái 宀.',家:'Mái 宀 che phần 豕 bên dưới. Nhớ mái nhà trước.',力:'Nét móc giữ chắc rồi thêm nét phẩy như cánh tay dùng sức.',山:'Một đỉnh núi ở giữa cao hơn hai bên.',火:'Hai đốm lửa nhỏ phía trên, hai nét tỏa xuống dưới.',手:'Hãy đếm ba nét đầu, rồi kéo nét móc qua giữa bàn tay.',小:'Hai chấm nhỏ nằm hai bên nét sổ móc.',下:'Dấu nhỏ ở dưới đường ngang.',上:'Nét ngắn nằm trên đường ngang dài.',回:'Một khung 口 nhỏ quay về bên trong khung lớn.'
 }
 const deck=s=>`<div class="hzGrid">${[...s].map(c=>btn('hzPick:'+c,`<b>${c}</b>${(state.pinyin||view.tab==='write')?'<span class="pinyin">'+hanziIndex[c].py+'</span>':''}${state.hsk.written[c]?' <small>✓</small>':''}`,c===view.c?'selected':'')).join('')}</div>`
 const paint=html=>$('#hzContent').innerHTML=html
 const list=()=>view.group?view.chars.filter(c=>hanziIndex[c].rad===view.group):view.chars
 const currentUnit=()=>units(view.l)[view.unit]
 const origin=s=>ext('https://tatoeba.org/en/sentences/show/'+s.num,'Tatoeba #'+s.num+' · '+s.author)
 const sample=(s)=>`<div class="hzExample"><div lang="zh-Hans" class="han">${s.tokens.join('')}</div>${state.pinyin?'<div class="pinyin mt8">'+s.py.join(' ')+'</div>':''}<p class="mt8">${s.vi}</p>${origin(s)}</div>`
 function page(tab,n){
  const l=state.hsk.level
  view={l,chars:chars(l),tab:Object.hasOwn(tabs,tab)?tab:'write',unit:0}
  view.c=view.chars.includes(state.hsk.last[l])?state.hsk.last[l]:view.chars[0]
  if(/^\d{1,5}$/.test(n)){
   const c=String.fromCharCode(+n)
   if(view.chars.includes(c))view.c=c
  }
  unload=stop
  shell()
 }
 function shell(){
  const {l,tab,chars:cs}=view
  history.replaceState(null,'','#hsk/'+tab)
  main.innerHTML=`<div class="hz ${state.pinyin?'':'hzNoPy'}"><div class="pageTitle between wrap g12"><div><div class="kicker gold mb8">Tiếng Trung · Giản thể</div><h1>Phòng luyện Hán tự</h1></div><div class="row g8">${levels.map(x=>btn('hzLevel:'+x,'HSK '+x,'compact '+(l===x?'selected':''),'aria-pressed="'+(l===x)+'"')).join('')}</div></div>
  <div class="between wrap g12 mb20"><div class="hzTabs">${Object.entries(tabs).map(([key,title])=>link('hsk/'+key,title,key===tab?'on':'')).join('')}</div><div class="row wrap g12">${sw('hzPin','Pinyin',state.pinyin)}${plain('hzSources','Nguồn học','muted sm')}</div></div>
  <div id="hzContent"></div><div class="between mt20 wrap g12"><span class="muted sm" id="hzCount">${count()}</span><span class="muted tiny">HSK 2.0 · ${hskWords[l].length} mục từ chọn lọc · ${cs.length} chữ mới</span></div></div>`
  draw()
 }
 function count(){return 'HSK '+view.l+' · Đã viết '+view.chars.filter(c=>state.hsk.written[c]).length+' / '+view.chars.length+' chữ'}
 function draw(){
  stop()
  if(view.tab==='write'||view.part)return write()
  if(view.tab==='rad')return radicals()
  if(view.tab==='words')return words()
  if(view.tab==='learn')return learn()
  review()
 }
 // One SVG target for the lifetime of the page, including on touch screens.
 const board=document.createElement('div')
 board.id='hzBoard'
 let instance,loader,run=0
 function stop(){run++;instance?.cancelQuiz()}
 function load(){
  if(!loader)loader=Promise.all(['hanzi-writer','hanzi-strokes'].map(file=>new Promise((resolve,reject)=>{
    const script=document.createElement('script')
    script.onload=resolve;script.onerror=reject;script.src='js/'+file+'.js';document.head.append(script)
  }))).catch(e=>{loader=null;throw e})
  return loader
 }
 async function mount(c){
  const id=++run
  try{
   await load()
   if(id!==run)return
   $('#hzCanvas').replaceChildren(board)
   if(!instance)instance=new HanziWriter(board,{width:268,height:268,padding:14,strokeColor:'#f4e7cc',radicalColor:'#c0a3ff',outlineColor:'#374665',highlightColor:'#f9cf79',drawingColor:'#ffde94',drawingWidth:7,strokeAnimationSpeed:1.15,delayBetweenStrokes:220,showHintAfterMisses:2,charDataLoader:(ch,done)=>{
    const [key,k]=ch.split(':')
    const d=hacStrokes[key]
    done(k===undefined?d:{strokes:[d.strokes[k]],medians:[d.medians[k]]})
   }})
   await instance.setCharacter(view.single==null?c:c+":"+view.single)
   if(id!==run)return
   instance.showCharacter({duration:0});instance.showOutline({duration:0})
   $$('#hzControls button').forEach(b=>b.disabled=false)
   const selected=hacStrokes[c].radStrokes||[]
   if(view.single==null&&!view.part&&selected.length)$('#hzHelp').textContent='Phần tô tím theo dữ liệu nét nằm ở nét '+selected.map(k=>k+1).join(', ')+'.'
  }catch(e){if(id===run)$('#hzCanvas').innerHTML=`<p class="pad">Chưa tải được nét chữ.</p>${btn('hzRetry','Thử lại')}`}
 }
 function write(){
  const {part,l}=view,c=part||view.c,h=hanziIndex[c],n=part?hskParts[c]:h.n,w=state.hsk.written[c],saved=state.hsk.stars.includes(c)
  const group=part?view.group:h.rad
  const more=view.chars.filter(t=>hanziIndex[t].rad===group&&(part||t!==c))
  const uses=Object.values(hskWords).flat().filter(([word])=>word.includes(c)).sort((a,b)=>a[0].length-b[0].length).slice(0,4)
  const hint=part?null:memories[c]|| (c===group?'Ghi nhớ hình bộ '+group+' bằng cách viết chậm '+n+' nét, rồi che mẫu và viết lại.':`Tìm dấu hiệu của bộ ${label(group)} trong ${c}. ${more.length?'Đối chiếu với '+more[0]+', che phần giống nhau rồi viết lại phần khác.':'Ghi nhớ cụm '+h.sample+' và đếm '+n+' nét khi viết lại.'}`)
  const single=view.single
  paint(`<div class="hzCols"><section class="panel pad"><div class="between mb12">${part?plain('hzBackRad','← Nhóm bộ '+group,'purple'):plain('hzMove:-1',i('ArrowLeft',18)+'Trước','sm')}<span class="gold sm">${single!=null?'Nét '+(single+1)+' của '+c:part?'Viết bộ':c+' · '+n+' nét'}</span>${part?tag(n+' nét'):plain('hzMove:1','Tiếp'+i('ArrowRight',18),'sm')}</div>
  <div id="hzCanvas" aria-label="Ô luyện viết ${c}"><p class="pad">Đang tải nét…</p></div>
  <p class="sm silver mt12" id="hzInfo" role="status">Xem mẫu hoặc chọn một chế độ để viết.</p>
  <div id="hzControls"><div class="row g8 wrap mt16 hzCenter">${btn('hzMode:play',i('Play',16)+'Xem nét','compact','disabled')}${btn('hzMode:trace','Tô theo','cta compact','disabled')}${btn('hzMode:free','Tự viết','compact','disabled')}</div>
  <div class="between mt20 mb8"><b class="sm">Xem từng nét</b>${plain('hzRetry',i('RotateCcw',16)+'Đặt lại','muted sm','disabled')}</div>
  <div class="row wrap g8 hzSteps">${single!=null?btn('hzWhole','Viết cả chữ','compact','disabled'):Array.from({length:n},(_,j)=>btn('hzStep:'+j,j+1,'','disabled aria-label="Xem nét '+(j+1)+'"')).join('')}</div></div>
  ${single==null?'<div id="hzOne" class="mt12"></div>':''}
  <p class="sm mt12 muted" id="hzHelp">Viết bằng chuột hoặc ngón tay. Sau hai lần sai cùng nét, chữ sẽ hiện gợi ý.</p></section>
  <div class="col g16"><section class="panel pad"><div class="between"><div class="row g12"><span class="han gold">${c}</span>${!part?'<span class="pinyin">'+h.py+'</span>':''}</div>${part?tag('Bộ thủ'):plain('hzStar',i('Star',19,'',saved)+(saved?'Đã lưu':'Lưu chữ'),'gold sm')}</div>
  <div class="mt16">${plain('hzRad:'+group,'Bộ '+label(group)+' →','purple sm')}</div>
  ${part?'':`<div class="mt16">${['觉','调','便','干'].includes(c)?'<p class="sm muted mb8">Chữ có nhiều cách đọc. Khi ghép từ, đọc theo pinyin của cả từ.</p>':''}${uses.map(([a,p,t])=>`<p class="hzUse"><b>${a}</b> <span class="pinyin">${p}</span> · ${t}</p>`).join('')}</div>`}
  <div class="fix mt16"><b class="gold sm">Mẹo liên tưởng</b><p class="mt8">${part?'Viết riêng hình '+c+' rồi tìm phần tương ứng trong nhóm chữ bên dưới. Chú ý các biến thể khi bộ ghép vào chữ.':hint}</p></div>
  <p class="sm mt16" id="hzHistory">${historyLine(w)}</p><div class="mt16">${plain('hzBasics',i('BookOpen',17)+'Nét cơ bản và thứ tự viết','purple sm')}</div></section>
  <section class="panel pad"><div class="between g12"><h3>Cùng bộ ${group}</h3>${plain('hzRad:'+group,'Cả nhóm →','purple sm')}</div>${deck(more.slice(0,6))||''}${!more.length?'<p class="mt12 sm">Chỉ có một chữ trong nhóm ở cấp này.</p>':''}
  ${!part?`<div class="row wrap mt16 g12">${plain('hzBrowse','Chọn chữ khác','sm purple')}${view.group?plain('hzUngroup','Bỏ lọc bộ','sm gold'):''}</div>`:''}</section></div></div>`)
  mount(c)
 }
 const historyLine=w=>w?'Đã viết '+w.count+' lần · '+w.clean+' lần không sai nét'+(w.free?' · Đã tự viết đúng':''):'Chưa có lần viết hoàn chỉnh.'
 function mode(type){
  document.getElementById("hzCanvas").scrollIntoView({block:'center',behavior:'instant'})
  stop()
  const id=run,c=view.part||view.c,n=view.single!=null?1:view.part?hskParts[c]:hanziIndex[c].n,free=type==='free'
  const say=t=>{if(id===run)$('#hzInfo').textContent=t}
  $$('.hzSteps button').forEach(b=>b.classList.remove('selected'))
  instance.showOutline({duration:0})
  if(type==='play'){
   say('Xem thứ tự và hướng của '+n+' nét…')
   return instance.animateCharacter({onComplete:()=>say('Đến lượt bạn. Chọn Tô theo hoặc Tự viết.')})
  }
  if(free)instance.hideOutline({duration:0})
  say((free?'Tự viết':'Tô theo mẫu')+' · Nét 1 / '+n)
  instance.quiz({
   onMistake:({strokeNum,mistakesOnStroke})=>say('Thử lại nét '+(strokeNum+1)+' · Chú ý điểm bắt đầu và hướng viết.'+(mistakesOnStroke>=2?' Xem nét gợi ý.':'')),
   onCorrectStroke:({strokeNum})=>{
    if(id!==run)return
    $$('.hzSteps button')[strokeNum]?.classList.add('selected')
    if(strokeNum+1<n)say('Đúng rồi · Viết nét '+(strokeNum+2)+' / '+n)
   },
   onComplete:({totalMistakes})=>{
    if(id!==run)return
    if(view.single!=null){say(totalMistakes?'Đã viết xong nét này. Thử lại để viết liền mạch.':'Đúng nét '+(view.single+1)+' rồi. Thử ghép vào cả chữ.');return}
    const w=state.hsk.written[c]??={count:0,clean:0,free:false}
    w.count++;w.last=dateKey()
    if(!totalMistakes){w.clean++;if(free)w.free=true}
    $('#hzHistory').textContent=historyLine(w)
    $('#hzCount').textContent=count()
    say(totalMistakes?'Hoàn tất · '+totalMistakes+' lượt sai nét. Thử viết lại một lần.':'Chính xác cả '+n+' nét!')
    activity();save()
   }
  })
 }

 function radicals(){
  const groups=[...new Set(view.chars.map(c=>hanziIndex[c].rad))].sort((a,b)=>hanziIndex[view.chars.find(c=>hanziIndex[c].rad===a)].num-hanziIndex[view.chars.find(c=>hanziIndex[c].rad===b)].num)
  if(!groups.includes(view.group))view.group=groups.includes('人')?'人':groups[0]
  const r=view.group,cs=list()
  paint(`<div class="hzCols"><section class="panel pad"><div class="between g8 mb16"><h2>Chọn bộ thủ</h2>${tag(groups.length+' bộ')}</div>
  <select id="hzSelect" aria-label="Nhóm bộ thủ">${groups.map(x=>'<option value="'+x+'" '+(r===x?'selected':'')+'>'+label(x)+'</option>').join('')}</select>
  <div class="hzGrid hzRads">${groups.map(x=>btn('hzRad:'+x,'<b>'+x+'</b><span>'+radNames[x].split(' · ')[0]+'</span>',x===r?'selected':'','title="'+label(x)+'"')).join('')}</div></section>
  <section class="panel pad"><div class="kicker gold mb12">Bộ số ${hanziIndex[cs[0]].num}</div><h2>${label(r)}</h2>
  <p class="mt12 sm">Viết riêng bộ rồi chọn chữ để luyện trong nhóm. Bộ dùng để tra cứu có thể thay đổi hình dáng khi ghép chữ.</p>
  <div class="row wrap g8 mt16">${[r,shape(r)].filter(x=>x&&hskParts[x]).map(x=>btn('hzPart:'+x,i('PencilLine',17)+'Viết '+x+' · '+hskParts[x]+' nét','compact')).join('')}</div>
  <div class="between mt24"><h3>${cs.length} chữ cùng bộ</h3>${plain('hzQuiz:'+cs[0],'Đố nhanh →','purple sm')}</div>${deck(cs)}</section></div>`)
  $('#hzSelect').onchange=e=>actions.hzRad(e.target.value)
 }
 const simple=t=>t.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d').replace(/\s+/g,'')
 function words(){
  paint(`<section class="panel pad"><div class="between wrap g12"><h2>Tra từ theo cấp</h2><input type="search" id="hzSearch" placeholder="Chữ, pinyin hoặc nghĩa" aria-label="Tra từ HSK"></div><p class="mt12 sm">Chọn từng chữ để tập viết. Chữ đã gặp ở cấp trước sẽ mở ở cấp đó.</p><div id="hzWords" class="mt16"></div></section>`)
  const render=()=>{
   const q=simple($('#hzSearch').value)
   const entries=hskWords[view.l].filter(a=>a.some(v=>simple(v).includes(q)))
   $('#hzWords').innerHTML=entries.map(([a,p,t])=>`<div class="hzWord"><div>${[...a].map(c=>btn('hzPick:'+c,c,'han','aria-label="Viết '+c+'"')).join('')}</div><div>${state.pinyin?'<div class="pinyin">'+p+'</div>':''}<p>${t}</p></div></div>`).join('')||'<p>Không tìm thấy từ này trong cấp đã chọn.</p>'
  }
  $('#hzSearch').value=view.q||''
  $('#hzSearch').oninput=e=>{view.q=e.target.value;render()}
  render()
 }
 function learn(){
  const u=currentUnit()
  paint(`<div class="hzCols"><section class="panel pad"><div class="kicker gold mb16">Bài giảng · HSK ${view.l}</div>
  ${units(view.l).map((x,k)=>`${btn('hzUnit:'+k,'<span>'+two(k+1)+' · '+x.title+'</span>'+i('ChevronRight',17),'hzUnit '+(x===u?'selected':''))}`).join('')}
  <div class="fix mt20"><h3 class="gold">${u.rule}</h3><p class="mt12">${u.desc}</p><div class="mt12">${ext(u.url,'Chinese Grammar Wiki')}</div></div></section>
  <section class="panel pad"><div class="between"><h2>Đọc trong câu</h2>${tag(score()+' / 4 đúng')}</div>${u.samples.map(sample).join('')}
  <div class="row wrap g8 mt20">${btn('hzTask:0','Điền từ','compact')}${btn('hzTask:1','Ghép câu '+i('ArrowRight',16),'cta compact')}</div></section></div>`)
 }
 const score=()=>[0,1,2,3].filter(k=>state.hsk.answers[taskKey(k)]?.right).length
 const taskKey=k=>[view.l,view.unit,k>>1,k%2].join('-')
 function record(k,right){
  const a=state.hsk.answers[k]??={tries:0,hits:0}
  a.tries++;a.right=right;if(right)a.hits++
  activity();save()
 }
 function reordered(tokens){
  const a=shuffle(tokens.map((_,j)=>j))
  if(a.map(j=>tokens[j]).join('')===tokens.join(''))a.reverse()
  return a
 }
 function task(k){
  const u=currentUnit(),s=u.samples[k>>1]
  window.scrollTo(0,0);view.test={k,s,u,pool:reordered(s.tokens),picked:[],options:shuffle(units(view.l).map(x=>x.focus))}
  exercise()
 }
 function exercise(){
  const {k,s,u,pool,picked,options,done,right}=view.test,order=k%2
  const tile=(j,placed=false)=>btn('hzTile:'+j,zhTile(s.tokens[j],s.py[j]||''),'han '+(placed?'placed':''),done||!placed&&picked.includes(j)?'disabled':'')
  const gap=s.tokens.map(t=>t===u.focus?' ＿ ':t).join('')
  const ready=order?picked.length===pool.length:picked.length===1
  paint(`<section class="panel pad hzTask"><div class="between">${plain('hzUnit:'+view.unit,'← '+u.title,'purple sm')}${tag((k+1)+' / 4')}</div><div class="kicker gold mt24">${order?'Xếp lại câu gốc, gồm cả dấu câu':'Điền từ theo mẫu vừa học'}</div>
  <h2 class="mt16">${s.vi}</h2>
  ${order?`<div class="arranged row wrap g8 mt20 mb16">${picked.map(j=>tile(j,true)).join('')||'<span class="sm muted">Chọn từ để ghép câu…</span>'}</div><div class="row wrap g8">${pool.map(j=>tile(j)).join('')}</div>`:
  `<p class="han mt24 mb20" lang="zh-Hans">${gap}</p><div class="row wrap g12">${options.map((t,j)=>btn('hzOption:'+j,zhTile(t,focusPy(units(view.l).find(x=>x.focus===t))),'han '+(picked[0]===j?'selected':''),done?'disabled':'')).join('')}</div>`}
  ${done?`<div role="status" class="fix mt20"><strong class="${right?'purple':'gold'}">${right?'Đúng câu mẫu':'Đối chiếu với câu trong bài'}</strong>${sample(s)}<p class="sm mt12">${u.desc}</p></div>`:''}
  <div class="row wrap g12 mt24">${!done?primary('hzCheck','Kiểm tra','Check',!ready):(!right?btn('hzTask:'+k,'Làm lại'):'')+(k<3?primary('hzTask:'+(k+1),'Tiếp theo'):primary('hzUnit:'+view.unit,'Xem kết quả'))}</div></section>`)
 }
 function review(){
  const h=state.hsk,cs=view.chars,saved=cs.filter(c=>h.stars.includes(c)),weak=cs.filter(c=>h.written[c]&&!h.written[c].free)
  const wrong=Object.keys(h.answers).filter(k=>!h.answers[k].right)
  const mistakes=cs.filter(c=>wrong.includes('r-'+c))
  const failed=wrong.filter(k=>k.startsWith(view.l+'-')&&units(view.l)[+k[2]]&&+k[4]<2&&+k[6]<2)
  paint(`<div class="hzCols"><section class="panel pad"><h2>Nhận diện bộ thủ</h2><p class="mt12">Nhìn mặt chữ và chọn bộ dùng để tra từ điển. Ôn lại những chữ từng chọn sai trước.</p><div class="mt16">${primary('hzQuiz:'+(mistakes[0]||shuffle(cs)[0]),'Bắt đầu')}</div>
  <h3 class="mt24">Bộ dễ nhầm · ${mistakes.length}</h3>${deck(mistakes)}
  <h3 class="mt24">Câu cần làm lại · ${failed.length}</h3>
  ${failed.map(k=>btn('hzRedo:'+k,units(view.l)[+k[2]].title+' · '+(+k[4]*2+(+k[6])+1),'hzUnit')).join('')||'<p class="sm mt12">Chưa có lỗi bài học ở cấp này.</p>'}</section>
  <section class="panel pad"><h2>Chữ đã lưu · ${saved.length}</h2>${deck(saved)}${saved.length?'':'<p class="sm">Chọn ngôi sao trong phần Luyện nét để lưu chữ.</p>'}
  <h3 class="mt24">Thử viết không mẫu · ${weak.length}</h3><p class="sm mt12">Viết đúng một lần ở chế độ Tự viết để đưa chữ ra khỏi danh sách này.</p>${deck(weak)}</section></div>`)
 }
 function quiz(c){
  const r=hanziIndex[c].rad
  const others=[...new Set(view.chars.map(x=>hanziIndex[x].rad))].filter(x=>x!==r)
  window.scrollTo(0,0);view.quiz={c,r,choices:shuffle([r,...shuffle(others).slice(0,2)])}
  showQuiz()
 }
 function showQuiz(){
  const {c,r,choices,choice}=view.quiz
  paint(`<section class="panel pad hzTask"><div class="between mb20">${plain('hzEnd','← Quay lại','purple sm')}${tag('HSK '+view.l)}</div><h2>Chữ này thuộc bộ nào?</h2><div class="hzBig han gold">${c}</div>
  <div class="row wrap g8 hzCenter">${choices.map(x=>btn('hzChoose:'+x,x,'han '+(choice&&x===r?'selected':''),choice?'disabled':'')).join('')}</div>${choice?`<div class="mt20 fix" role="status"><b>${choice===r?'Đúng rồi':'Xem lại bộ thủ'}</b><p class="mt8">${c} → ${label(r)}</p><div class="mt16 row wrap g12">${btn('hzPick:'+c,'Viết chữ này','compact')}${btn('hzQuiz:'+shuffle(view.chars.filter(t=>t!==c))[0],'Câu tiếp','cta compact')}</div></div>`:''}</section>`)
 }
 function pick(c){
  closeModal();if(!hanziIndex[c])return
  const level=hanziIndex[c].level
  state.hsk.level=level;state.hsk.last[level]=c;save()
  if(view.tab!=='write'||level!==view.l){
   const group=view.tab==='rad'?view.group:null
   view={tab:'write',l:level,chars:chars(level),unit:0,group}
  }
  if(view.group!==hanziIndex[c].rad||!view.chars.includes(c))view.group=null
  view.c=c;view.part=null;view.single=null
  shell()
  window.scrollTo(0,0)
 }
 Object.assign(actions,{
  hzLevel:k=>{state.hsk.level=+k;save();page(view.tab)},
  hzPin:()=>{
   state.pinyin=!state.pinyin;save()
   const s=$('[data-do="hzPin"]');s.setAttribute('aria-checked',String(state.pinyin));s.querySelector('.switch').classList.toggle('off',!state.pinyin)
   $('.hz').classList.toggle('hzNoPy',!state.pinyin);if(view.test)return exercise()
   if(view.quiz)return showQuiz()
   if(view.tab==='write'||view.part)return
   draw()
  },
  hzBasics:()=>openModal('Nét cơ bản và thứ tự viết',`<p>Chọn chữ mẫu, bấm số nét rồi chọn “Luyện riêng nét này”. Dùng Tô theo để tập hướng bút trước khi Tự viết.</p>
  ${[['三','Viết từ trên xuống. Nét ngang đi từ trái sang phải.'],['十','Ngang trước, sổ sau. Kéo nét sổ từ trên xuống.'],['八','Phẩy xuống trái trước, mác xuống phải sau.'],['六','Bắt đầu bằng nét chấm phía trên.'],['口','Nét thứ hai gập từ ngang xuống dọc, không nhấc bút.'],['小','Viết sổ móc ở giữa trước, rồi mới đến hai bên.'],['回','Dựng khung ngoài, viết phần trong rồi khép đáy.'],['你','Viết bộ nhân đứng bên trái trước, rồi đến phần bên phải.']].map(([c,t])=>btn('hzPick:'+c,'<b class="han gold">'+c+'</b><span>'+t+'</span>','hzUnit')).join('')}
  <p class="mt16 sm">Đây là quy tắc thường gặp. Khi có ngoại lệ, xem mẫu riêng của từng chữ. ${ext('https://www.archchinese.com/chinese_stroke_order_rules.html','Arch Chinese')}</p>`),
  hzOne:j=>{view.single=+j;draw()},
  hzWhole:()=>{view.single=null;draw()},
  hzRetry:draw,hzMode:mode,hzPick:pick,hzStep:j=>{
   document.getElementById("hzCanvas").scrollIntoView({block:"center",behavior:"instant"})
   stop();instance.showOutline({duration:0})
   $('#hzInfo').textContent='Đang xem nét số '+(+j+1)+'.'
   $$('.hzSteps button').forEach((b,k)=>b.classList.toggle('selected',k===+j))
   $('#hzOne').innerHTML=btn('hzOne:'+j,'Luyện riêng nét này · '+(+j+1),'compact')
   instance.animateStroke(+j)
  },
  hzMove:d=>{const cs=list();pick(cs[(cs.indexOf(view.c)+cs.length+(+d))%cs.length])},
  hzUngroup:()=>{view.group=null;draw()},
  hzBrowse:()=>openModal('Chọn chữ · HSK '+view.l,deck(list())),
  hzStar:(_,node)=>{
   const h=state.hsk,c=view.part||view.c,on=!h.stars.includes(c)
   h.stars=on?[...h.stars,c]:h.stars.filter(x=>x!==c)
   node.innerHTML=i('Star',19,'',on)+(on?'Đã lưu':'Lưu chữ');save()
  },
  hzRad:r=>{view.group=r;view.tab='rad';view.single=null;view.part=null;view.quiz=null;shell();if(matchMedia('(max-width:800px)').matches)document.querySelector('.hzCols>section:last-child').scrollIntoView({block:'center'})},
  hzPart:c=>{view.part=c;draw();window.scrollTo(0,0)},
  hzBackRad:()=>{view.single=null;view.part=null;draw()},
  hzQuiz:quiz,hzEnd:()=>{view.quiz=null;draw()},
  hzChoose:x=>{const q=view.quiz;q.choice=x;record('r-'+q.c,x===q.r);showQuiz()},
  hzUnit:j=>{view.unit=+j;view.test=null;learn();if(matchMedia("(max-width:800px)").matches)document.querySelector(".hzCols .fix").scrollIntoView({block:"center"})},
  hzRedo:k=>{view.tab='learn';view.unit=+k[2];shell();task(+k[4]*2+(+k[6]))},
  hzTask:k=>task(+k),
  hzTile:j=>{
   const p=view.test.picked
   if(p.includes(+j))p.splice(p.indexOf(+j),1);else p.push(+j)
   exercise()
  },
  hzOption:j=>{view.test.picked=[+j];exercise()},
  hzCheck:()=>{
   const t=view.test
   if(t.done)return
   t.right=t.k%2?t.picked.map(j=>t.s.tokens[j]).join('')===t.s.tokens.join(''):t.options[t.picked[0]]===t.u.focus
   t.done=true;record(taskKey(t.k),t.right);exercise()
  },
  hzSources:()=>openModal('Nguồn và cách học',`<p>Ba cấp dựa trên danh sách HSK 2.0 chọn lọc. Mỗi chữ được xếp ở cấp đầu tiên xuất hiện. Cách đọc riêng và cách đọc trong từ có thể khác nhau.</p>
  <p class="mt16">${ext('https://github.com/drkameleon/complete-hsk-vocabulary','Complete HSK Vocabulary')} · ${ext('https://www.unicode.org/reports/tr38/','Unicode Unihan')} · ${ext('https://hanziwriter.org/','Hanzi Writer')} · ${ext('https://github.com/skishore/makemeahanzi','Make Me a Hanzi')}</p>
  <p class="mt16">Bài học tóm lược từ Chinese Grammar Wiki. Mỗi câu gốc liên kết tới tác giả trên Tatoeba theo ${ext('https://creativecommons.org/licenses/by/2.0/fr/','CC BY 2.0 FR')}. Phần dịch, phiên âm và bài tập do Hacubus biên soạn. Mẹo liên tưởng chỉ để nhớ hình dạng chữ, không giải thích nguồn gốc chữ.</p>`)
 })
 return page
})()

