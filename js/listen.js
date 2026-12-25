
let playId=0,repeatTimer,currentUtterance
function stopVoice(){playId++;clearTimeout(repeatTimer);if(currentUtterance)window.speechSynthesis?.cancel();currentUtterance=null;playStatus('Đã dừng')}
function playStatus(t,pos){
 if($('#playStatus'))$('#playStatus').textContent=t
 $$('.bars i').forEach((b,j)=>b.classList.toggle('played',Number.isFinite(pos)&&j/55<pos))
 $$('.lineBtn').forEach(b=>b.classList.toggle('active',Number.isFinite(pos)&&+b.dataset.line===view.line))
}
function voice(start=0,end=lesson.lines.length-1,count=1){
 stopVoice()
 if(view.phase==='live'||view.phase==='waiting')return notice('Dừng thu trước khi nghe lời mẫu.')
 if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){playStatus('Thiết bị chưa hỗ trợ đọc. Hãy mở lời thoại.');return notice('Trình duyệt chưa hỗ trợ đọc tiếng Anh.')}
 const uid=playId,lines=lesson.lines,rate=+$('#speed')?.value||(route==='placement'?1:high()?1.1:1)
 const voices=window.speechSynthesis.getVoices().filter(v=>/^en\b/i.test(v.lang))
 const preferred=voices.find(v=>v.localService&&v.lang===(lesson.speaker==='Mia'?'en-GB':'en-US'))||voices.find(v=>v.localService)||voices[0]
 function read(j,n){
 if(uid!==playId)return
 view.line=j
 const u=currentUtterance=new SpeechSynthesisUtterance(lines[j])
 u.lang=preferred?.lang||'en-US';if(preferred)u.voice=preferred;u.rate=rate
 playStatus((count>1?'Lượt '+n+' / '+count+' · ':'')+'Câu '+(j+1)+' / '+lines.length,(j+1)/lines.length)
 u.onerror=()=>{if(uid===playId)playStatus('Chưa có giọng đọc tiếng Anh phù hợp. Có thể dùng lời thoại.')}
 u.onend=()=>{if(uid!==playId)return
 if(j<end)read(j+1,n)
 else if(n<count){
 playStatus('Đến lượt bạn nói theo…')
 repeatTimer=setTimeout(()=>read(start,n+1),Math.max(1500,420*wc(lines[j])/rate))
 }else {currentUtterance=null;playStatus('Đã nghe xong')}
 }
 window.speechSynthesis.speak(u)
 }
 read(start,1)
}
function player(l){
 return `<section class="panel player"><div class="scene">${art(l)}<div><div class="caps gold">Tin nhắn thoại</div><h2>From ${l.speaker}</h2></div></div><div class="padded">
 <div class="bars">${many(55,i=>'<i style="height:'+(10+(i*i*19+29*i+11)%90)+'%"></i>')}</div>
 <div class="between mb mt"><select id="speed" aria-label="Tốc độ phát">${[.75,.9,1,1.1,1.25,1.5].map(n=>`<option value="${n}" ${n===(route==='placement'?1:high()?1.1:1)?'selected':''}>${n}×</option>`).join('')}</select>${btn('all',icon('play',24),'round cta','aria-label="Nghe toàn bộ"')}${btn('stop','Dừng')}</div>
 <small id="playStatus" role="status">Giọng đọc tiếng Anh của thiết bị</small><hr>
 ${txt('script',icon('book')+(view.script?'Ẩn lời thoại':'Xem lời thoại'))}<small>${route==='placement'?'Dùng khi thiết bị không phát được tiếng.':'Tính là dùng gợi ý trước khi kiểm tra.'}</small>
 <div id="transcript" ${view.script?'':'hidden'}><label class="flex mt mb small"><input type="checkbox" id="shadow">Nghe nhại 3 lượt, có khoảng nghỉ</label>${l.lines.map((t,j)=>btn('line:'+j,'<span class="purple">'+two(j+1)+'</span><span lang="en">'+t+'</span>','lineBtn','data-line="'+j+'"')).join('')}</div></div></section>`
}
function options(q,selected,checked){
 return `<h2 class="question mb" lang="${zh()?'vi':'en'}">${q[0]}</h2><div class="column">${q[1].map((t,k)=>btn('choose:'+k,`<b>${'ABC'[k]}</b> <span>${t}</span>${checked&&k===q[2]?icon('check'):''}`,'opt '+(checked?(k===q[2]?'good':k===selected?'bad':''):k===selected?'chosen':''),'aria-pressed="'+(k===selected)+'" '+(checked?'disabled':''))).join('')}</div>
 ${checked?`<div class="note mt" role="status"><b class="${selected===q[2]?'purple':'gold'}">${selected===q[2]?'Chính xác':'Đáp án '+ 'ABC'[q[2]]}</b><p class="small">${q[3]}</p></div>`:''}`
}
function listen(){
 view.q=r.cursor[0]
 const k=location.hash.split('/')[3];if(/^[0-3]$/.test(k))view.q=+k
 root.innerHTML=intro()+'<div class="pair">'+player(lesson)+'<section class="panel padded" id="task"></section></div>'+foot()
 task()
}
function newQ(n){
 stopVoice()
 Object.assign(view,{q:n,choice:null,checked:false,hint:false,help:false,prediction:'',tiles:[],word:null,pool:null})
 if(route==='lesson'){r.cursor[stage]=n;save()}
 if(zh())chineseTask()
 else if(route==='placement')placement()
 else task()
 if(innerWidth<860&&route!=='placement')$('#task')?.scrollIntoView()
}
function task(){
 const n=view.q,review=route==='read',test=route==='placement'
 if(!review&&!test&&n===4)return dict()
 const q=view.question=test?entry[n]:review?readings[lesson.idx][n+3]:lesson.q[n]
 const checked=view.checked,locked=!review&&!test&&high()&&!view.prediction
 $('#task').innerHTML=`<div class="between mb"><span class="caps purple">Câu ${two(n+1)} / ${review?'02':'04'}</span><small>${review?'Suy luận':test?'Đầu vào':['Nắm ý','Suy luận','Chi tiết','Vận dụng'][n]}</small></div>
 ${locked?`<h2 class="question mb">${q[0]}</h2><p>Viết câu trả lời ngắn bằng tiếng Anh trước khi xem lựa chọn.</p><textarea id="prediction" lang="en" class="mt mb" maxlength="400" placeholder="I think…"></textarea>${cta('reveal','Xem lựa chọn')}`:
 `${view.prediction?'<p class="note mb small">'+esc(view.prediction)+'</p>':''}${options(q,view.choice,checked)}
 ${review||test?'':`<div class="flex wrap mt">${txt('clue',icon('hear',16)+(checked?'Nghe câu chứa đáp án':'Nghe riêng manh mối'))}${checked?txt('flag',icon('save',16)+(r.flagged[n]?'Bỏ khỏi mục ôn':'Ôn lại câu này')):view.help||view.script?tag('Có gợi ý','yellow'):''}</div>`}
 <div class="between wrap mt">${n&&!test?txt('prev','← Câu trước'):'<span></span>'}${checked?cta('next',review&&n===1?'Viết phản hồi':!review&&n===3?'Chép chính tả':'Câu tiếp'):cta('check',test?'Tiếp tục':'Kiểm tra',view.choice==null)}</div>`}`
}
function dict(){
 const target=lesson.lines[lesson.dictate]
 $('#task').innerHTML=`<div class="caps purple mb">Nghe chi tiết / Chính tả</div><h2 class="question mb">Listen and write the sentence.</h2><p class="small">Bỏ qua dấu câu và chữ hoa khi đối chiếu.</p>
 <div class="flex wrap mt mb">${btn('single:'+lesson.dictate,icon('play',17)+'Phát câu')}${txt('dictHint','Gợi ý')}</div>
 ${view.hint?'<p class="gold mb">'+target.split(' ').map(w=>w[0]+'…').join(' ')+'</p>':''}
 <textarea id="dict" lang="en" maxlength="400" spellcheck="false" placeholder="Type what you hear…" ${view.checked?'readonly':''}>${esc(r.dictation)}</textarea>
 ${view.checked?`<div class="note mt" role="status"><b class="purple">${view.right?'Bạn đã chép đúng!':'Đối chiếu với câu gốc'}</b><div lang="en">${dictDiff(target,r.dictation)}</div>${txt('retry','Che đáp án và thử lại')}</div>`:''}
 <div class="between wrap mt">${txt('prev','← Câu trước')}${view.checked?cta('finished','Xong phần nghe'):cta('checkDict','Đối chiếu')}</div>`
 $('#dict').oninput=e=>{r.dictation=e.target.value;save()}
}
Object.assign(actions,{
 all:()=>voice(),stop:stopVoice,single:n=>voice(+n,+n),line:n=>voice(+n,+n,$('#shadow').checked?3:1),
 script:(_,el)=>{view.script=!view.script;$('#transcript').hidden=!view.script;el.innerHTML=icon('book')+(view.script?'Ẩn':'Xem')+' lời thoại'
 if(view.script){view.help=true;if(route==='lesson'){r.dictHelp=true;save()}}else stopVoice()},
 clue:()=>{if(!view.checked)view.help=true;const n=view.question[4];voice(n,n);task()},
 choose:n=>{view.choice=+n;if(zh())chineseTask();else task();$('#task [aria-pressed=true]')?.focus({preventScroll:true})},
 reveal:()=>{const v=$('#prediction').value.trim();if(normalize(v).length<3)return notice('Ghi lại ý bạn nghe được trước.');view.prediction=v;task()},
 check:()=>{
 if(view.checked||view.choice==null)return
 const ok=view.choice===view.question[2]
 if(route==='placement'){view.entries.push({choice:view.choice,ok:ok&&!view.help&&!view.script});return newQ(view.q+1)}
 view.checked=true
 if(route==='read'){r.readAnswers[view.q]??=ok;activity()}
 else answer(view.q,view.choice,ok,!!(view.help||view.script))
 task()
 },
 prev:()=>newQ(view.q-1),next:()=>{if(route==='read'&&view.q===1)return response();newQ(view.q+1);if(view.q===4&&route==='lesson')voice(lesson.dictate,lesson.dictate)},
 flag:()=>{r.flagged[view.q]=!r.flagged[view.q];save();task();notice(r.flagged[view.q]?'Đã lưu câu trong Ôn tập':'Đã bỏ lưu')},
 dictHint:()=>{view.hint=r.dictHelp=true;save();dict()},
 retry:()=>{view.hint=view.checked=false;r.dictation='';save();dict();$('#dict').focus();voice(lesson.dictate,lesson.dictate)},
 checkDict:()=>{if(!normalize(r.dictation))return notice('Hãy chép câu vừa nghe trước khi kiểm tra.');view.right=normalize(r.dictation)===normalize(lesson.lines[lesson.dictate]);view.checked=true;answer(4,0,view.right,r.dictHelp);dict()}
})
function readPage(){
 const l=lesson,t=readings[l.idx]
 view.q=0
 root.innerHTML=`<div class="between crumb">${link('library',icon('back')+'Thư viện','mutedlink')}${tag('Đọc · 6 phút','yellow')}</div><hgroup class="between"><h1>Đọc và suy luận</h1><div id="pin">${saveButton(l)}</div></hgroup>
 <div class="pair"><article class="panel"><div class="scene">${art(l)}<div><span class="gold caps">${t[1]}</span><h2>${t[0]}</h2></div></div><div class="padded reading" lang="en">${t[2]}</div></article><section id="task" class="panel padded"></section></div>${foot()}`
 task()
}
function response(){
 const t=readings[lesson.idx]
 $('#task').innerHTML=`<div class="column"><h2 class="question">${t[5]}</h2><p>Trả lời bằng một hoặc hai câu với dữ kiện trong bài đọc.</p><textarea id="response" lang="en" maxlength="900" placeholder="My answer…">${esc(r.response)}</textarea>
 <details><summary>Đối chiếu với mẫu</summary><p>${t[6]}</p></details>${cta('readDone','Hoàn thành')}</div>`
 $('#response').oninput=e=>{r.response=e.target.value;save()}
}
actions.readDone=()=>{if(wc(r.response)<4)return notice('Hãy viết một câu trước khi hoàn thành.');r.readDone=true;activity()
 $('#task').innerHTML=`<h2 class="mb">Đúng ${r.readAnswers.filter(Boolean).length} / 2 câu lần đầu</h2><div class="note">${esc(r.response)}</div><h3 class="mt">Đối chiếu với mẫu</h3><p class="mb">${readings[lesson.idx][6]}</p>${link(resume(lesson),'Về bài chính','btn cta')}`}
function placement(){
 view.q??=0;view.entries??=[]
 if(view.q===4){root.innerHTML=`<section class="focus panel padded column"><span class="caps gold">Phản hồi lời mời</span><h2 class="question">Some of us are going to a film on Friday at seven. Will you join us, or would a Saturday lunch work better?</h2><p>Chọn một phương án và nêu lý do trong 2–3 câu. Bạn có thể trả lời miệng rồi tự đối chiếu.</p><textarea id="shortReply" maxlength="600" lang="en" placeholder="I’d prefer…"></textarea>
 <label class="flex"><input type="checkbox" id="decision">Tôi đã chọn một buổi cụ thể.</label><label class="flex"><input type="checkbox" id="reason">Tôi đã nói rõ lý do.</label>${cta('recommend','Xem đề xuất')}${txt('recommend:skip','Bỏ qua phần này')}</section>`;window.scrollTo(0,0);return}
 if(view.q%2===0){view.script=false;lesson=E[view.q===0?3:6]
 root.innerHTML=heading('Tìm mức luyện phù hợp',link('home','Bỏ qua','purple'))+`<p class="mb">Nghe hai lời nhắn ở tốc độ tự nhiên. Mỗi câu đúng không mở lời thoại được một điểm.</p><div class="pair">${player(lesson)}<section class="panel padded" id="task"></section></div>`;window.scrollTo(0,0)}
 task()
}
actions.recommend=skip=>{
 const score=view.entries.filter(v=>v.ok).length,level=score>=3?'B2':'B1+',reply=skip?'skip':$('#decision').checked&&$('#reason').checked?'both':'practice'
 state.placement={date:dateKey(),score,reply};save()
 root.innerHTML=`<section class="focus panel padded column"><div class="gold">Tự nghe đúng ${score} / 4</div><h1>Thử chế độ ${level}</h1><p>Kết quả giúp chọn cách luyện, không xác nhận trình độ CEFR.</p><details><summary>Xem lại 4 câu</summary>${entry.map(([t,a,k,why],j)=>`<div class="note mt">${view.entries[j].ok?'✓':'○'} ${t}<p class="purple">${a[k]}</p><p>${why}</p></div>`).join('')}</details>${skip?'':`<div class="note">${esc($('#shortReply').value)}<p class="mt">${reply==='both'?'Thử thêm phương án dự phòng.':'Thử nêu rõ lý do bằng because.'}</p><p class="purple">I’d prefer Saturday lunch because my shift finishes at seven on Friday. If the restaurant’s full, we could have a picnic instead.</p></div>`}${cta('levelTo:'+level,'Dùng '+level)}${link('home','Giữ mức '+state.level,'purple')}</section>`
 window.scrollTo(0,0)
}

