// One HTMLAudioElement per page. The question panel changes without restarting playback.
function playerUI(l){
 return `<div class="panel audioPanel"><div class="rel portrait">${art(l.speaker.toLowerCase(),'shadow')}<div class="caption"><div class="kicker gold mb8">Tin nhắn thoại</div><h2>From ${l.speaker}</h2></div></div>
 <div class="player"><div id="scrub" class="rel"><div class="wave">${l.audio.peaks.map(p=>`<i style="height:${p}%"></i>`).join('')}</div><input type="range" min="0" max="${l.audio.duration}" step="0.05" value="0" aria-label="Vị trí nghe" id="seek"></div>
 <div class="between tiny muted playTimes"><span id="currentTime">00:00</span><span>${minutes(Math.round(l.audio.duration))}</span></div>
 <div class="between mt8"><label aria-label="Tốc độ"><select id="speed" aria-label="Tốc độ phát">${[.75,.9,1,1.1,1.25,1.5].map(v=>`<option value="${v}" ${v===(b2()?1.1:1)?'selected':''}>${v}×</option>`).join('')}</select></label>
 <div class="row g16">${ib('back5','RotateCcw','Lùi 5 giây','silver',23)}${plain('play',i('Play',23,'',true),'round cta','aria-label="Phát" id="playerBtn"')}${ib('ahead5','RotateCw','Tiến 5 giây','silver',23)}</div>
 <div class="center vol">${ib('mute','Volume2','Bật hoặc tắt âm thanh','silver',23)}</div></div>
 <div class="line mt20"></div><div class="between mt16 sm">${plain('transcript',i('Captions',20)+'Xem lời thoại','silver sm','id="scriptToggle" aria-expanded="false"')}<span class="muted tiny">Tính là dùng gợi ý</span></div>
 <div id="transcript" hidden class="mt16">
 <div class="feedback mb12"><div class="row wrap g10">${sw('shadow','Nghe nhại 3 lượt',!!view.shadow)}</div><p class="sm mt8" id="shadowStatus" role="status">Chọn câu để nghe riêng. Bật nghe nhại để có khoảng nghỉ cho bạn nói theo.</p></div>${l.audio.lines.map(({text,time},j)=>plain('segment:'+j,`<span class="purple tiny">${minutes(time)}</span><span lang="en">${text}</span>`,'scriptLine sm')).join('')}</div><div id="audio-error" class="gold sm" role="alert"></div></div></div>`
}
function makePlayer(l){
 const audio=new Audio()
 audio.preload='auto'
 audio.defaultPlaybackRate=audio.playbackRate=b2()?1.1:1
 let end=Infinity,live=true,loop=null,delay,sourceURL
 let pendingSeek=null,requestedPlay=false
 // Keep the small, selected track seekable even on static hosts without HTTP Range support.
 const request=new AbortController()
 const source=assetUrl(l.audio.file)
 if(location.protocol==='file:'||source.startsWith('data:')) audio.src=source
 else fetch(source,{signal:request.signal})
  .then(response=>{if(!response.ok)throw Error(response.status);return response.blob()})
  .then(blob=>{
   if(!live)return
   sourceURL=URL.createObjectURL(blob)
   audio.src=sourceURL
  })
  .catch(()=>{if(live)audio.src=source})
 function shadowMessage(message){
  const status=$('#shadowStatus')
  if(status&&live)status.textContent=message
 }
 function cancelShadow(){
  clearTimeout(delay)
  if(loop)shadowMessage('Đã dừng. Chọn một câu để bắt đầu lại.')
  loop=null
 }
 function finishLine(){
  end=Infinity
  audio.pause()
  if(!loop)return
  const {start,count}=loop
  if(count===3){
   shadowMessage('Đã nghe 3 lượt. Hãy nói lại câu vừa rồi mà không nhìn lời thoại.')
   loop=null
   return
  }
  if(delay)clearTimeout(delay)
  const gap=((l.audio.lines[start+1]?.time??l.audio.duration)-l.audio.lines[start].time)/audio.playbackRate
  shadowMessage('Đến lượt bạn nói · Nghỉ khoảng '+Math.ceil(gap)+' giây.')
  delay=setTimeout(()=>{if(live&&loop)shadowLine(start,count+1)},gap*1000)
 }
 function shadowLine(start,count=1){
  cancelShadow()
  loop={start,count}
  shadowMessage('Lượt '+count+' / 3 · Nghe rồi nói theo trong khoảng nghỉ.')
  playLine(start,start)
 }
 const bars=$$('#scrub i'),toggle=$('#playerBtn')
 const render=()=>{
  if(!toggle||!live)return
  toggle.innerHTML=i(audio.paused?'Play':'Pause',23,'',true)
  toggle.setAttribute('aria-label',audio.paused?'Phát':'Tạm dừng')
 }
 function tick(){
  if(!live)return
  if(audio.currentTime>=end-.025)finishLine()
  if(!toggle)return
  $('#seek').value=audio.currentTime
  $('#currentTime').textContent=minutes(audio.currentTime)
  bars.forEach((el,k)=>el.classList.toggle('played',k/bars.length<audio.currentTime/l.audio.duration))
  const active=l.audio.lines.findLastIndex(line=>audio.currentTime>=line.time)
  $$('.scriptLine').forEach((el,k)=>el.classList.toggle('playing',!audio.paused&&k===active))
 }
 const frame=setInterval(()=>{if(!audio.paused)tick()},45)
 function report(){
  if(!live)return
  const msg='Chưa phát được âm thanh. Hãy thử lại hoặc dùng lời thoại.'
  if($('#audio-error'))$('#audio-error').textContent=msg
  else notify(msg)
 }
 audio.onerror=report
 audio.onended=()=>{if(live&&loop&&Number.isFinite(end))finishLine()}
 audio.onplay=render;audio.onpause=()=>{render();tick()}
 audio.onseeked=tick
 function setPosition(time){
  if(!audio.readyState)pendingSeek=time
  else audio.currentTime=time
 }
 audio.onloadedmetadata=()=>{
  if(!live)return
  if(pendingSeek!=null){audio.currentTime=pendingSeek;pendingSeek=null}
  if(requestedPlay)play()
 }
 function play(){
  if(!live)return
  if(audio.error&&audio.src)audio.load()
  if(!audio.readyState){requestedPlay=true;return}
  requestedPlay=false
  if($('#audio-error'))$('#audio-error').textContent=''
  audio.play().catch(e=>{if(e.name!=='AbortError')report()})
 }
 function segment(start,last=start){cancelShadow();playLine(start,last)}
 function playLine(start,last){
  if(!live)return
  end=l.audio.lines[last+1]?.time??(loop?l.audio.duration:Infinity)
  setPosition(l.audio.lines[start].time)
  play()
 }
 function seek(n){cancelShadow();end=Infinity;setPosition(Math.max(0,Math.min(n,l.audio.duration)));tick()}
 if(toggle){
  $('#seek').oninput=e=>seek(+e.target.value)
  $('#speed').onchange=e=>audio.defaultPlaybackRate=audio.playbackRate=+e.target.value
 }
 return {audio,segment,seek,shadowLine,cancelShadow,play:()=>{cancelShadow();end=Infinity;if(audio.paused)play();else audio.pause()},dispose(){live=false;cancelShadow();clearInterval(frame);audio.pause();audio.removeAttribute('src');audio.load();request.abort();if(sourceURL)URL.revokeObjectURL(sourceURL)}}
}
function listenPage(l){
 const r=rec(l)
 const chosen=location.hash.split('/')[3]
 view.q=/^[0-3]$/.test(chosen)?+chosen:Math.min(4,r.cursor[0])
 view.support=false
 main.innerHTML=intro(l,0)+`<div class="lesson-grid">${playerUI(l)}<section class="panel p32 col questionBox" id="questions"></section></div>`+foot()
 const player=view.player=makePlayer(l)
 unload=()=>player.dispose()
 drawQuestion()
}
const optUI=(a,index,label,text,selected,checked,correct)=>btn(a+':'+index,`<span>${label}</span><div>${text}</div>${checked&&correct?i('Check',19,'gold'):''}`,'opt '+(selected?'on ':'')+(checked?(correct?'correct':selected?'wrong':''):''),`aria-pressed="${selected}" ${checked?'disabled':''}`)
function drawQuestion(){
 const q=lesson.questions[view.q]
 if(!q)return dictationPanel()
 const [prompt,choices,answer,why,line]=q
 const chosen=view.choice,checked=view.checked
 const locked=b2()&&!view.reveal
 $('#questions').innerHTML=`<div class="between mb20"><div class="row g10 purple kicker">${i('Headphones',19)}Câu ${two(view.q+1)} / 04</div><span class="muted sm">${['Nắm ý','Suy luận','Chi tiết','Vận dụng'][view.q]}</span></div>
 <h2 class="question mb24" lang="en">${prompt}</h2>
 ${locked?`<p class="mb16">Trả lời ngắn bằng tiếng Anh trước khi xem lựa chọn. Bạn sẽ tự đối chiếu ý chính.</p><textarea lang="en" maxlength="400" id="prediction" placeholder="I think…" aria-label="Câu trả lời dự kiến"></textarea><div class="mt20">${primary('reveal','Xem lựa chọn')}</div>`:
 `${view.prediction?'<p class="tiny mb12">Bạn viết: '+esc(view.prediction)+'</p>':''}<div class="col g12" lang="en">${choices.map((choice,k)=>optUI('choose',k,'ABC'[k],choice,chosen===k,checked,k===answer)).join('')}</div>
 ${checked?`<div class="feedback mt16" role="status"><b class="${answer===chosen?'purple':'gold'}">${answer===chosen?'Chính xác':'Đáp án '+ 'ABC'[answer]}</b><p class="sm mt8">${why}</p>${plain('flagQuestion:'+view.q,i('Bookmark',16,'',rec(lesson).flagged[view.q])+(rec(lesson).flagged[view.q]?'Bỏ khỏi mục ôn':'Ôn lại câu này'),'gold sm mt8')}</div>`:''}
 <div class="row g8 mt20 sm">${plain((checked?'segment:':'clue:')+line,i(checked?'AudioLines':'Lightbulb',17,'gold')+(checked?'Nghe câu chứa đáp án':'Nghe riêng manh mối'),'muted sm')}${!checked&&(view.support||view.script)?tag('Có gợi ý','sm g'):''}</div>`}
 <div class="between auto btnRow">${view.q?btn('prevQ',i('ArrowLeft',17)+'Câu trước','clear'):'<span></span>'}${locked?'':checked?primary('nextQ',view.q===3?'Chép chính tả':'Câu tiếp'):primary('checkQ','Kiểm tra','Check',chosen==null)}</div>`
}
// Highlight target words outside the longest common subsequence, ignoring punctuation.
function compareDictation(target,input){
 const words=target.split(' '),a=words.map(normalize),b=normalize(input).split(' ')
 const scores=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0))
 for(let r=1;r<=a.length;r++)for(let c=1;c<=b.length;c++)
  scores[r][c]=a[r-1]===b[c-1]?scores[r-1][c-1]+1:Math.max(scores[r-1][c],scores[r][c-1])
 let r=a.length,c=b.length
 const hits=new Set()
 while(r&&c){
 if(a[r-1]===b[c-1]){hits.add(--r);c--}
 else if(scores[r-1][c]>=scores[r][c-1])r--
 else c--
 }
 const extras=b.length-hits.size
 return words.map((w,k)=>hits.has(k)?w:'<mark class="amber">'+w+'</mark>').join(' ')+(extras>0?'<span lang="vi" class="sm muted extraNote">Có '+extras+' từ thừa hoặc khác câu gốc.</span>':'')
}
function dictationPanel(){
 const target=lesson.audio.lines[lesson.dictate].text, r=rec(lesson)
 const val=r.dictation
 $('#questions').innerHTML=`<div class="kicker purple mb16">Nghe chi tiết &nbsp; / &nbsp; Chính tả</div><h2 class="question mb12">Listen and write the sentence.</h2>
 <p class="mb16">Nghe, chép lại rồi đối chiếu với câu gốc. Bỏ qua dấu câu và chữ hoa.</p><div class="row g12 mb20">${btn('segment:'+lesson.dictate,i('Play',17)+'Phát câu','compact')}${plain('dictHint','Gợi ý','purple sm')}</div>
 ${view.hint?`<p class="sm gold mb8">${target.split(' ').map(w=>w[0]+'…').join(' ')}</p>`:''}
 <textarea id="dict" lang="en" aria-label="Chép chính tả" placeholder="Type what you hear…" maxlength="400" spellcheck="false">${esc(val)}</textarea>
 <div id="dictResult" role="status">${view.checked?`<div class="feedback mt16"><strong class="${view.right?'purple':'gold'}">${view.right?'Bạn đã chép đúng!':'Đối chiếu rồi nói bám theo câu gốc'}</strong><p class="mt8 silver" lang="en">${compareDictation(target,val)}</p>${plain('retryDict','Che đáp án và thử lại','sm purple mt8')}</div>`:''}</div>
 <div class="between auto btnRow">${btn('prevQ',i('ArrowLeft',16)+'Câu trước','clear')}${view.checked?primary('nextStage','Xong phần nghe'):primary('checkDict','Đối chiếu','Check')}</div>`
 $('#dict').oninput=e=>{
 r.dictation=e.target.value;save()
 if(view.checked){view.checked=false;dictationPanel();$('#dict').focus()}
 }
}
function changeQuestion(n){
 view.player.cancelShadow();view.q=n;rec(lesson).cursor[0]=n
 view.support=false;view.checked=false;view.choice=null;view.prediction='';view.reveal=false
 save();drawQuestion()
 if(n===4)view.player.segment(lesson.dictate)
 if(innerWidth<800)$('#questions').scrollIntoView({block:'start'})
}
Object.assign(actions,{
 flagQuestion:k=>{const r=rec(lesson);r.flagged[k]=!r.flagged[k];save();drawQuestion();notify(r.flagged[k]?'Đã lưu câu trong Ôn tập':'Đã bỏ khỏi mục ôn')},
 play:()=>view.player.play(),
 segment:(k,el)=>view.shadow&&el.classList.contains('scriptLine')?view.player.shadowLine(+k):view.player.segment(+k),
 shadow:(_,el)=>{
 view.shadow=!view.shadow
 el.setAttribute('aria-checked',view.shadow)
 el.querySelector('.switch').classList.toggle('off',!view.shadow)
 view.player.cancelShadow()
 view.player.audio.pause()
 $('#shadowStatus').textContent=view.shadow?'Chọn một câu. Nghe 3 lượt, mỗi lượt có khoảng nghỉ để bạn nhại theo.':'Chọn từng câu để nghe riêng.'
 },
 back5:()=>view.player.seek(view.player.audio.currentTime-5),
 ahead5:()=>view.player.seek(view.player.audio.currentTime+5),
 mute:(_,e)=>{let a=view.player.audio;a.muted=!a.muted;e.innerHTML=i(a.muted?'VolumeX':'Volume2',23)},
 transcript:()=>{
  view.script=!view.script
  if(!view.script&&view.shadow){view.player.cancelShadow();view.player.audio.pause()}
  $('#transcript').hidden=!view.script
  $('#scriptToggle').innerHTML=i('Captions',20)+(view.script?'Ẩn lời thoại':'Xem lời thoại')
  $('#scriptToggle').setAttribute('aria-expanded',view.script)
  if(view.script){view.support=true;rec(lesson).dictHelp=true;save()}
  if(!view.checked&&view.q<4&&(!b2()||view.reveal))drawQuestion()
 },
 clue:k=>{view.support=true;view.player.segment(+k);drawQuestion()},
 choose:k=>{view.choice=+k;drawQuestion();$('#questions [aria-pressed=true]')?.focus({preventScroll:true})},
 reveal:()=>{view.prediction=$('#prediction').value.trim();if(normalize(view.prediction).length<3)return notify('Hãy ghi lại ý bạn nghe được.');view.reveal=true;drawQuestion()},
 checkQ:()=>{if(view.choice==null||view.checked)return;view.checked=true;trackAnswer(view.q,view.choice,view.choice===lesson.questions[view.q][2],!!(view.support||view.script));drawQuestion()},
 nextQ:()=>changeQuestion(view.q+1),prevQ:()=>changeQuestion(view.q-1),
 dictHint:()=>{view.hint=true;rec(lesson).dictHelp=true;save();drawQuestion()},
 retryDict:()=>{view.hint=false;view.checked=false;rec(lesson).dictation='';save();drawQuestion();view.player.segment(lesson.dictate);$('#dict').focus()},
 checkDict:()=>{
  const r=rec(lesson),t=normalize(r.dictation)
  if(!t)return notify('Hãy thử chép câu trước khi đối chiếu.')
  view.right=t===normalize(lesson.audio.lines[lesson.dictate].text)
  trackAnswer(4,0,view.right,r.dictHelp)
  view.checked=true;drawQuestion()
 },
 nextStage:completeStage
})

