function writePage(l){
 const r=rec(l)
 view.min=b2()?120:80;view.max=b2()?160:100
 main.innerHTML=intro(l,2)+`<div class="lesson-grid writing"><section class="panel col draft">
 <div class="between mb8"><div class="row g10">${i('Mail',22,'purple')}<h3>Thư nháp</h3></div><span class="muted sm">Mục tiêu ${view.min}–${view.max} từ</span></div>
 <div class="field"><span>Gửi đến</span>${face(l,29)} ${l.to}</div><div class="field mb16" lang="en"><span lang="vi">Chủ đề</span>${l.subject}</div>
 <textarea id="draftText" lang="en" maxlength="3400" class="grow" aria-label="Nội dung email tiếng Anh" placeholder="Write your email here…" spellcheck="true">${esc(r.draft)}</textarea>
 <div class="email grow" id="markedText" hidden lang="en"></div>
 <div class="between mt16"><div class="row g8 sm muted">${i('CheckCheck',18,'purple')}<span id="draftLabel">Lưu trên thiết bị</span></div><span id="count" class="gold"></span></div></section>
 <section id="feedback" class="panel pad col"></section></div>`+foot('Đây là bài luyện viết. Nội dung không được gửi đi.','LockKeyhole')
 $('#draftText').oninput=e=>{r.draft=e.target.value;$('#draftLabel').textContent=storageOn?'Đã lưu nháp':'Chưa lưu';save();wordStatus()}
 renderWrite()
}
function wordStatus(){
 const count=wordCount(rec(lesson).draft)
 $('#count').textContent=count+' từ'
 $('#count').className=count>=view.min&&count<=view.max?'purple':'gold'
}
function renderWrite(){
 const r=rec(lesson),input=$('#draftText')
 const {words,issues,topics}=analyze(r.draft,lesson)
 wordStatus()
 input.hidden=!!view.inspect
 $('#markedText').hidden=!view.inspect
 const previous=r.previous?plain('previous',i('History',17)+'Bản trước','muted sm'):''
 const model=plain('model',i('BookOpen',17)+'Xem mẫu','purple sm')
 if(!view.inspect){
 $('#feedback').innerHTML=`<div class="between mb20"><h2 class="row g10">${i('Feather',24,'gold')}Yêu cầu bài viết</h2>${tag(state.level)}</div>
 <p class="silver">${lesson.writing} ${b2()?'Thêm một phương án khác và giải thích vì sao bạn chưa chọn nó.':''}</p>
 <div class="fix mt24"><div class="kicker gold mb12">Nhớ đề cập</div>${lesson.checks.map(([name])=>'<div class="row g10 mt8">'+i('CircleDashed',16,'purple')+name+'</div>').join('')}</div>
 <p class="sm mt20">HaLoLam đối chiếu từ khóa, số từ và một số mẫu lỗi thường gặp ngay trên máy. Bạn tự đánh giá nội dung và giọng điệu.</p>
 <div class="row g20 mt20">${model}${lesson.idx===0?plain('example','Thử sửa thư có lỗi','purple sm'):''}</div>
 <div class="between auto btnRow">${previous||'<span></span>'}${primary('analyze','Kiểm tra bài','ScanText')}</div>`
 return
 }
 let html='',cursor=0
 issues.forEach((it,k)=>{
  html+=esc(r.draft.slice(cursor,it.index))+'<mark class="'+(k%2?'amber':'')+'">'+esc(it.old)+'</mark>'
  cursor=it.end
 })
 $('#markedText').innerHTML=html+esc(r.draft.slice(cursor))
 $('#feedback').innerHTML=`<div class="between mb16"><h2 class="row g10">${i('Feather',24,'gold')}Tự sửa bài</h2>${tag(words+' từ')}</div>
 <div class="row wrap g12 sm mb16">${topics.map(t=>'<span class="row g6">'+i(t.found?'CircleCheck':'CircleDashed',16,t.found?'purple':'muted')+t.name+'</span>').join('')}</div>
 ${words<view.min||words>view.max?'<p class="sm gold mb16">'+(words<view.min?'Viết thêm ít nhất '+(view.min-words):'Thử rút gọn khoảng '+(words-view.max))+' từ để đạt mục tiêu.</p>':''}
 ${issues.map((it,k)=>`<div class="fix mb12"><div class="kicker ${k%2?'gold':'purple'} mb8">${two(k+1)} / ${it.label}</div><h3 class="mb8">“${esc(it.old)}”</h3><p class="sm">${it.detail}</p><details class="mt8"><summary class="sm purple">Xem gợi ý</summary><p lang="en" class="silver">${esc(it.suggestion)}</p>${plain('replace:'+k,'Dùng gợi ý '+i('Check',16),'gold sm mt8')}</details></div>`).join('')||`<div class="fix mb16"><b class="purple">Tự đọc lại một lượt</b><p class="sm mt8">Chưa thấy mẫu lỗi quen thuộc. Các dấu tích chỉ báo từ khóa. Bạn đã nêu rõ người thực hiện, lý do và bước tiếp theo chưa?</p></div>`}
 <div class="between">${model}${previous}</div>
 <div class="between auto btnRow">${btn('edit',i('PencilLine',17)+'Viết lại','clear')}${primary('submitWriting','Tự đánh giá','Check')}</div>`
}
function updateDraft(text){
 const r=rec(lesson)
 if(r.draft)r.previous=r.draft
 r.draft=text;save()
 $('#draftText').value=text;renderWrite()
}
Object.assign(actions,{
 example:()=>{
 const demo=emailModel(lesson,b2()).replace('I suggest meeting','I suggest to meet').replace('Could you bring your laptop?','Bring your laptop.')
 if(rec(lesson).draft.trim())return openModal('Giữ bản nháp hiện tại?',`<p>Thư thực hành sẽ thay nội dung hiện tại. Bạn có thể quay lại qua “Bản trước” cho đến lần chỉnh tiếp theo.</p><div class="between mt20">${btn('close','Hủy')}${primary('demo','Dùng thư có lỗi')}</div>`)
 view.inspect=true;updateDraft(demo)
 },
 demo:()=>{closeModal();view.inspect=true;updateDraft(emailModel(lesson,b2()).replace('I suggest meeting','I suggest to meet').replace('Could you bring your laptop?','Bring your laptop.'))},
 model:()=>openModal('Một cách viết tham khảo',`<p class="sm mb16">Đọc cách tổ chức ý, sau đó đóng mẫu và viết bằng lời của bạn.</p><p class="gold sm mb12">${state.level} · ${wordCount(emailModel(lesson,b2()))} từ</p><div class="email prewrap" lang="en">${esc(emailModel(lesson,b2()))}</div>`),
 previous:()=>openModal('Thư trước khi sửa',`<div class="email prewrap" lang="en">${esc(rec(lesson).previous)}</div><div class="mt20">${btn('restoreDraft','Khôi phục bản này')}</div>`),
 restoreDraft:()=>{closeModal();view.inspect=false;updateDraft(rec(lesson).previous)},
 replace:k=>{
  const draft=rec(lesson).draft,it=analyze(draft,lesson).issues[k]
  updateDraft(draft.slice(0,it.index)+it.suggestion+draft.slice(it.end))
  notify('Đã sửa cụm từ. Có thể xem lại ở Bản trước.')
 },
 analyze:()=>{
 if(wordCount(rec(lesson).draft)<3)return notify('Hãy viết một câu tiếng Anh trước khi kiểm tra.')
 view.inspect=true;renderWrite()
 if(innerWidth<800)$('#feedback').scrollIntoView()
 },
 edit:()=>{
 const r=rec(lesson); r.previous=r.draft;view.inspect=false;save();renderWrite();$('#draftText').focus()
 },
 submitWriting:()=>{
 const w=wordCount(rec(lesson).draft)
 if(normalize(rec(lesson).draft)===normalize(emailModel(lesson,b2())))return notify('Hãy viết lại bằng lời của bạn trước khi tự đánh giá.')
 if(w<view.min)return notify('Cần thêm '+(view.min-w)+' từ để đạt mục tiêu. Bản nháp vẫn được giữ.')
 openModal('Kiểm tra lần cuối',`<p class="sm mb16">Đánh dấu các ý bạn đã trình bày. Phần này do bạn tự chấm.</p><div class="col g12">${[...lesson.checks,...(b2()?[['Có phương án khác và lý do chưa chọn']]:[])].map(([name])=>`<label class="row g10"><input class="writeCheck" type="checkbox">${name}</label>`).join('')}</div><div class="between mt24">${btn('close','Xem lại','clear')}${primary('doneWrite','Hoàn thành','Check')}</div>`)
 },
 doneWrite:()=>{const r=rec(lesson);r.writeChecks=$$('.writeCheck').map(c=>c.checked);r.writingWords=wordCount(r.draft);completeStage()}
})

