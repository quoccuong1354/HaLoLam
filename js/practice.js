
function speak(){
 const l=lesson
 view.limit=high()?90:60;view.duration=0;view.phase='idle'
 root.innerHTML=intro()+`<div class="pair"><section class="panel"><div class="scene">${art(l)}<div><span class="gold caps">${l.speaker}</span><h2>${l.title}</h2></div></div><div class="padded">
 <blockquote class="question" lang="en">“${l.lines.slice(l.quote[0],l.quote[1]+1).join(' ')}”</blockquote><hr><div class="caps gold mb">Tình huống mới</div><p lang="en">${l.situation}</p>
 <div class="flex wrap mt">${txt('quote',icon('play',16)+'Nghe lại lời '+l.speaker)}${txt('stop','Dừng')}</div><small id="playStatus"></small></div></section>
 <section class="panel rec padded" id="record"></section></div><p class="small mt">Bản thu chỉ có trên thiết bị cho đến khi rời phần nói.</p>${foot()}`
 recPanel()
}
const timeStr=n=>two(Math.floor(n/60))+':'+two(n%60)
function recPanel(){
 const live=view.phase==='live',review=view.phase==='review',waiting=view.phase==='waiting'
 const goals=[...lesson.goals,...(high()?['Explain a trade-off or defend an alternative.']:[])]
 $('#record').innerHTML=`<div class="between"><div class="caps purple">Lượt nói của bạn</div>${tag(high()?'60–90 giây':'45–60 giây')}</div>
 ${review?`<h2 class="mb mt">Tự đánh giá câu trả lời</h2>${view.url?'<audio controls src="'+view.url+'"></audio>':''}<p class="mb small">Đánh dấu những ý bạn đã nói.</p>`:`<div class="orb">${icon(live?'stop':'mic',42)}</div><div><span id="timer" class="timer">${timeStr(view.duration)}</span> / ${timeStr(view.limit)}</div>
 <p class="small purple" role="status">${view.message||(live?'Đang thu trên thiết bị':waiting?'Đang chờ quyền micro…':'Chuẩn bị câu trả lời của bạn')}</p>`}
 <div class="column checklist mt mb" lang="en">${goals.map(g=>review?'<label><input class="mark" type="checkbox">'+g+'</label>':'<div class="flex">'+icon('right',16)+g+'</div>').join('')}</div>
 ${review?`<details class="mb"><summary>Tham khảo cách trả lời</summary><p>${lesson.reply}</p></details><div class="flex center wrap">${txt('retryRec','Thử lại')}${cta('saveRec','Lưu tự chấm')}</div>`:`<div class="flex wrap center mt">${live?btn('stopRec','Dừng và nghe lại','cta'):txt('silent','Nói không thu')+(waiting?'':cta('record','Bắt đầu thu'))}</div>`}`
}
function stopRec(v=view){
 clearInterval(v.clock)
 if(v.recorder?.state==='recording')v.recorder.stop()
 v.stream?.getTracks().forEach(t=>t.stop())
}
function dispose(v){
 stopVoice();v.disposed=true;stopRec(v);if(v.url)URL.revokeObjectURL(v.url)
}
async function record(){
 const v=view
 if(v.phase!=='idle')return
 stopVoice();v.phase='waiting';v.message='';recPanel()
 try{
 const stream=await navigator.mediaDevices.getUserMedia({audio:true})
 if(v.disposed||v.phase!=='waiting'){stream.getTracks().forEach(t=>t.stop());return}
 v.stream=stream
 const m=v.recorder=new MediaRecorder(stream),chunks=[]
 m.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 m.onstop=()=>{clearInterval(v.clock);stream.getTracks().forEach(t=>t.stop());if(v.disposed)return
 if(!chunks.length){v.phase='idle';v.message='Chưa thu được âm thanh. Hãy thử lại.'}
 else {v.phase='review';v.url=URL.createObjectURL(new Blob(chunks,{type:m.mimeType||chunks[0].type}))}
 recPanel()}
 m.onerror=()=>stopRec(v)
 m.start();v.phase='live';const now=Date.now();recPanel()
 v.clock=setInterval(()=>{v.duration=Math.floor((Date.now()-now)/1000);if($('#timer'))$('#timer').textContent=timeStr(v.duration);if(v.duration>=v.limit)stopRec(v)},200)
 }catch{stopRec(v);if(v.disposed||v.phase==='review')return;v.phase='idle';v.message='Không mở được micro. Hãy kiểm tra quyền, dùng HTTPS hoặc chọn Nói không thu.';recPanel()}
}
Object.assign(actions,{
 record,stopRec:()=>stopRec(),quote:()=>{$('#record audio')?.pause();voice(...lesson.quote)},
 silent:()=>{stopVoice();view.phase='review';recPanel()},
 retryRec:()=>{if(view.url)URL.revokeObjectURL(view.url);view.url=null;view.phase='idle';view.duration=0;recPanel()},
 saveRec:()=>{r.rubric=$$('.mark').map(c=>c.checked);r.mode=view.url?'record':'self';complete()}
})
function write(){
 const l=lesson
 view.min=high()?120:80;view.max=high()?160:100
 root.innerHTML=intro()+`<div class="pair reverse"><section class="panel padded"><div class="between wrap"><h3>Thư nháp</h3>${tag(view.min+'–'+view.max+' từ')}</div>
 <div class="field flex"><small>Gửi đến</small>${l.to}</div><div class="field flex mb"><small>Chủ đề</small>${l.subject}</div>
 <textarea lang="en" id="draft" aria-label="Thư nháp tiếng Anh" maxlength="3400" spellcheck="true" placeholder="Write your email here…">${esc(r.draft)}</textarea><div class="between small mt"><span class="muted">Bài luyện viết, thư không được gửi đi.</span><b class="gold nowrap" id="count"></b></div></section>
 <section class="panel padded" id="feedback"></section></div>${foot()}`
 $('#draft').oninput=e=>{r.draft=e.target.value;save();view.checked=false;feedback()}
 feedback()
}
function feedback(){
 const l=lesson,w=wc(r.draft),bad=issues(r.draft)
 $('#count').textContent=w+' từ'
 const topics=l.checks.map(([name,pattern])=>'<div class="flex">'+icon(view.checked&&new RegExp(pattern,'i').test(r.draft)?'check':'right',17)+name+'</div>').join('')
 $('#feedback').innerHTML=`<div class="column"><div class="between"><h2>${view.checked?'Tự sửa bài':'Yêu cầu bài viết'}</h2>${tag(state.level)}</div>
 <p>${l.writing} ${high()?'Thêm phương án khác và giải thích lý do chưa chọn.':''}</p>
 <div class="note"><div class="caps gold mb">${view.checked?'Từ khóa đã nhận diện':'Nhớ đề cập'}</div>${topics}</div>
 ${view.checked?`<p class="gold small">${w<view.min?'Viết thêm ít nhất '+(view.min-w)+' từ.':w>view.max?'Thử rút gọn '+(w-view.max)+' từ.':'Đã đạt độ dài mục tiêu.'}</p>
 ${bad.map((v,i)=>`<div class="note"><b>${esc(v.old)}</b><p class="small">${v.why}</p><details><summary>Xem gợi ý</summary><p class="gold">${esc(v.fix)}</p>${txt('fix:'+i,'Dùng gợi ý')}</details></div>`).join('')||'<p class="small">Chưa thấy mẫu lỗi quen thuộc. Tự xem lại giọng điệu và lý do bạn đưa ra.</p>'}`:'<p class="small">Trang kiểm tra độ dài, từ khóa và một số lỗi thường gặp. Bạn tự đánh giá nội dung và giọng điệu.</p>'}
 <div class="flex wrap">${txt('model',icon('book',17)+'Xem mẫu')}${l.idx===0?txt('demo','Thử sửa thư có lỗi'):''}${r.previous?txt('previous','Bản trước'):''}</div>
 ${view.checked?cta('submit','Tự đánh giá'):cta('analyze','Kiểm tra bài')}</div>`
}
function setDraft(text){if(r.draft)r.previous=r.draft;r.draft=text;$('#draft').value=text;save();feedback()}
Object.assign(actions,{
 model:()=>dialog('Thư tham khảo · '+state.level,'<p class="pre" lang="en">'+esc(sample(lesson,high()))+'</p>'),
 previous:()=>dialog('Thư trước khi sửa','<p class="pre mb">'+esc(r.previous)+'</p>'+cta('restoreDraft','Khôi phục')),
 restoreDraft:()=>{closeDialog();view.checked=false;setDraft(r.previous)},
 demo:()=>{if(r.draft.trim())return dialog('Thay bản nháp hiện tại?','<p class="mb">Bạn có thể khôi phục qua Bản trước cho đến lần sửa tiếp theo.</p>'+cta('demoNow','Dùng thư có lỗi'));actions.demoNow()},
 demoNow:()=>{closeDialog();view.checked=true;setDraft(sample(lesson,high()).replace('I suggest meeting','I suggest to meet').replace('Could you bring your laptop?','Bring your laptop.'))},
 analyze:()=>{if(wc(r.draft)<3)return notice('Hãy viết một câu trước khi kiểm tra.');view.checked=true;feedback();if(innerWidth<860)$('#feedback').scrollIntoView()},
 fix:k=>{const v=issues(r.draft)[k];if(v)setDraft(r.draft.slice(0,v.index)+v.fix+r.draft.slice(v.index+v.old.length))},
 submit:()=>{if(wc(r.draft)<view.min)return notice('Cần thêm '+(view.min-wc(r.draft))+' từ để đạt mục tiêu.')
 if(normalize(r.draft)===normalize(sample(lesson,high())))return notice('Hãy viết lại bằng lời của bạn trước khi tự đánh giá.')
 dialog('Kiểm tra lần cuối',`<p class="mb">Đánh dấu các ý bạn đã trình bày.</p><div class="column checklist">${[...lesson.checks,...(high()?[['Có phương án khác và lý do chưa chọn']]:[])].map(([t])=>'<label><input type="checkbox" class="writeMark">'+t+'</label>').join('')}${cta('doneWrite','Hoàn thành')}</div>`)},
 doneWrite:()=>{r.writeChecks=$$('.writeMark').map(c=>c.checked);r.writingWords=wc(r.draft);complete()}
})

