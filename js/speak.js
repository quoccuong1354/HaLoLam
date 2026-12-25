// Microphone data never leaves this document. Closing a lesson releases all tracks and blob URLs.
function speakPage(l){
 const who=l.speaker
 const quote=l.quote.map(k=>l.audio.lines[k].text).join(' ')
 main.innerHTML=intro(l,1)+`<div class="lesson-grid speaking"><section class="panel promptPanel">
 <div class="rel scene">${art(l.scene||l.art,'shadow')}<div class="row g12 caption">${face(l)}<div><div class="kicker gold">${who}</div><h3>${l.subtitle}</h3></div></div></div>
 <div class="pad"><blockquote class="question mb20" lang="en">“${quote}”</blockquote><div class="line mb20"></div><div class="row g8 kicker gold mb12">${i('MapPin',17)}Tình huống mới</div><p class="silver" lang="en">${l.situation}</p>
 ${plain('quote',i('Volume2',19)+'Nghe lại lời '+who,'purple sm bold mt20','id="quote"')}</div></section>
 <section class="panel p32 col rec" id="recordPanel"></section></div>`+foot('Bản thu chỉ ở trên thiết bị cho đến khi rời bài.','ShieldCheck')
 const player=view.player=makePlayer(l)
 player.audio.onpause=()=>{if($('#quote'))$('#quote').innerHTML=i('Volume2',19)+'Nghe lại lời '+who}
 view.phase='idle';view.duration=0;view.limit=b2()?90:60
 view.marks=new Set()
 view.status='';view.live=true
 unload=()=>{
  view.live=false
  player.dispose()
  stopRecording()
  releaseBlob()
 }
 showRec()
}
function releaseBlob(){
 if(view.url)URL.revokeObjectURL(view.url)
 view.url=null
}
function stopRecording(){
 clearInterval(view.clock)
 const m=view.recorder
 if(m?.state==='recording')m.stop()
 view.stream?.getTracks().forEach(t=>t.stop())
}
const goalList=(self=false)=>`<div class="checklist col g12" lang="en">${[...lesson.goals,...(b2()?['Explain a trade-off or defend an alternative.']:[])].map((g,j)=>self?`<label class="row g12"><input type="checkbox" data-mark="${j}" ${view.marks.has(j)?'checked':''}>${g}</label>`:`<div>${i('CircleDashed',17)}${g}</div>`).join('')}</div>`
function showRec(){
 const {phase,limit,duration}=view, recording=phase==='live',review=phase==='review'
 const recordButton=recording?btn('stopRec',i('Square',16,'',true)+'Dừng và nghe lại','cta lg'):primary('startRec','Bắt đầu thu','Mic')
 $('#recordPanel').innerHTML=`<div class="between"><div class="row g8 kicker purple">${i('Mic',18)}Lượt nói của bạn</div>${tag((b2()?'60–90':'45–60')+' giây')}</div>
 ${review?`<h2 class="mt20 mb12">${view.url?'Nghe lại và tự đánh giá':'Tự đánh giá câu trả lời'}</h2>
 ${view.url?`<audio style="width:100%" controls src="${view.url}" aria-label="Bản thu của tôi"></audio>`:''}
 <p class="sm mt16 mb16">Đánh dấu từng ý bạn đã nói. Bạn có thể lưu cả những ý còn thiếu.</p>${goalList(true)}
 <details class="mt20"><summary class="purple">Tham khảo cách trả lời</summary><p lang="en" class="sm mt8 silver">${lesson.reply}</p></details>
 <div class="between btnRow auto">${btn('resetRec',i('RotateCcw',17)+'Thử lại','clear')}${primary('saveSpeaking','Lưu tự chấm')}</div>`:
 `<div class="ripple ${recording?'live':''}"><div class="wave">${lesson.audio.peaks.map((p,n)=>`<i style="height:${p}%;animation-delay:-${n*.19}s"></i>`).join('')}</div>
 ${plain(recording?'stopRec':'startRec',i('Mic',46),'orb',`aria-label="${recording?'Dừng thu':'Bật micro'}" ${phase==='waiting'?'disabled':''}`)}</div>
 <div class="center g10"><span class="timer" id="timer">${minutes(duration)}</span><span class="muted">/ ${minutes(limit)}</span></div>
 <div class="center g8 sm ${view.status?'gold':'purple'} mid" role="status">${view.status||(recording?'Đang thu trên thiết bị':phase==='waiting'?'Đang chờ quyền micro…':'Chuẩn bị câu trả lời của bạn')}</div>
 <div class="speech-goals">${goalList()}</div>
 <div class="row center g12 btnRow auto">${recording?btn('restartRec',i('RotateCcw',18)+'Thu lại'):btn('silent','Nói không thu','clear')}${phase==='waiting'?'':recordButton}</div>`}`
 $$('[data-mark]').forEach(c=>c.onchange=()=>{if(c.checked)view.marks.add(+c.dataset.mark);else view.marks.delete(+c.dataset.mark)})
}
async function startRecording(){
 const session=view
 if(session.phase!=='idle')return
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){
  view.status='Trình duyệt cần HTTPS và hỗ trợ micro. Bạn vẫn có thể nói không thu.'
  showRec();return
 }
 view.player.audio.pause()
 view.phase='waiting';view.status='';showRec()
 try{
  const stream=await navigator.mediaDevices.getUserMedia({audio:true})
  if(!session.live||session.phase!=='waiting'){
   stream.getTracks().forEach(t=>t.stop());return
  }
  session.stream=stream
  const recorder=session.recorder=new MediaRecorder(stream)
  let chunks=[]
  recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
  recorder.onstop=()=>{
   stream.getTracks().forEach(t=>t.stop())
   if(!session.live||session.recorder!==recorder)return
   clearInterval(session.clock)
   if(!chunks.length){session.phase='idle';session.status='Chưa có âm thanh. Bạn có thể thử lại.'}
   else{
    session.phase='review';session.url=URL.createObjectURL(new Blob(chunks,{type:recorder.mimeType||chunks[0].type}))
   }
   showRec()
  }
  recorder.onerror=()=>{if(session.live){stopRecording();notify('Không thu được giọng. Hãy thử nói không thu.')}}
  recorder.start()
  const now=Date.now()
  view.phase='live'
  showRec()
  session.clock=setInterval(()=>{
   if(!session.live)return
   session.duration=Math.floor((Date.now()-now)/1000)
   if($('#timer'))$('#timer').textContent=minutes(session.duration)
   if(session.duration>=session.limit)stopRecording()
  },180)
 }catch(e){
  session.stream?.getTracks().forEach(t=>t.stop())
  if(!session.live||session.phase==='review')return
  view.phase='idle'
  view.status='Không mở được micro. Kiểm tra quyền truy cập hoặc chọn “Nói không thu”.'
  showRec()
 }
}
function resetRecording(){
 const prev=view.recorder
 if(prev)prev.onstop=null
 stopRecording();releaseBlob()
 view.duration=0;view.phase='idle';view.status='';view.marks.clear();showRec()
}
Object.assign(actions,{
 quote:()=>{
  if(view.phase==='live')return notify('Dừng thu trước khi nghe lời mẫu.')
  $('#recordPanel audio')?.pause()
  if(view.player.audio.paused){view.player.segment(...lesson.quote);$('#quote').innerHTML=i('Pause',17)+'Tạm dừng'}else view.player.audio.pause()
 },
 startRec:startRecording,stopRec:stopRecording,resetRec:resetRecording,
 restartRec:()=>{resetRecording();startRecording()},
 silent:()=>{
  view.player.audio.pause()
  view.phase='review'
  showRec()
  notify('Nói thành tiếng theo các ý rồi tự đánh giá.')
 },
 saveSpeaking:()=>{
  const r=rec(lesson)
  r.rubric=Array.from({length:b2()?4:3},(_,j)=>view.marks.has(j))
  r.mode=view.url?'record':'self'
  completeStage()
 }
})

