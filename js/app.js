function result(l){
 const r=recordOf(l)
 const next=group().find(t=>doneCount(t)<3&&t.idx>l.idx)||group().find(t=>doneCount(t)<3)
 const answers=Object.values(r.answers)
 const stats=arr=>arr.filter(Boolean).length+' / '+arr.length
 const missed=l.questions.map(([q,opts,correct,why],idx)=>{const a=r.answers['0-'+idx];return a&&(!a.right||a.help)?`<div class="feedback mt16"><p class="sm silver">${q}</p><p class="purple mt8">${opts[correct]}</p><p class="muted sm mt8">${why}</p></div>`:''}).join('')
 main.innerHTML=`<div class="pageTitle between"><h1>${r.finished?'Hoàn thành bài '+two(l.idx+1):'Kết quả từng phần'}</h1>${tag(langs[l.lang])}</div>
 <div class="dashboard"><div><section class="panel pad"><h2 class="mb20">${l.title}</h2>
 <div class="row g12 gold mb12">${i('Award',24)}${answers.length?'Tự đúng lần đầu '+answers.filter(a=>a.right&&!a.help).length+' / '+answers.length+' câu':'Chưa có câu đã chấm'}</div>
 <p class="sm">${answers.filter(a=>a.help).length} câu có hỗ trợ. Luyện lại vẫn giữ kết quả lần đầu.</p>
 ${l.lang==='en'?`<div class="line mt20 mb16"></div><p class="silver mb8">Phần nói · ${r.rubric.length?stats(r.rubric)+' ý tự đánh giá · '+(r.mode==='record'?'đã thu âm':'nói không thu'):'Chưa thử'}</p><p class="silver">Phần viết · ${r.writingWords?r.writingWords+' từ · '+stats(r.writeChecks)+' ý tự đánh giá':'Chưa thử'}</p>`:''}
 ${missed?'<h3 class="mt24">Câu nên xem lại</h3>'+missed:''}
 ${r.notes?'<p class="prewrap mt16">'+esc(r.notes)+'</p>':''}
 <div class="row wrap g16 mt24">${next?link(lessonUrl(next),'Học bài '+two(next.idx+1)+i('ArrowRight',18),'cta btn lg'):link('library','Mở thư viện','cta btn lg')}${btn('pack:'+l.id,'Ôn 4 thẻ')}</div></section></div>
 <aside><section class="panel pad"><h3>Luyện lại từng phần</h3>${parts(l).map((v,j)=>link(lessonUrl(l,j),'<span class="grow">'+stageTitle(l,j)+'</span>'+i('ChevronRight',17),'stepRow')).join('')}${l.lang==='en'?readLink(l):''}</section></aside></div>`
}
actions.logout=async()=>{
 try{
  const res=await fetch('/logout',{method:'POST',headers:{'X-Requested-With':'Hacubus'}})
  if(!res.ok)throw Error()
  try{localStorage.setItem('hacubus:logout',String(Date.now()))}catch{}
  location.replace('/')
 }catch{notify('Không thể đăng xuất. Kiểm tra kết nối và thử lại.')}
}
actions.reloadTab=()=>location.reload()
let pendingImport
function settings(){
 if(staleTab){openModal('Cập nhật dữ liệu',`<p>Hãy tải lại trang để đồng bộ với thẻ vừa lưu. Bạn có thể xuất bản sao trước khi tải lại.</p><div class="row g12 wrap mt20">${btn('backup','Xuất dữ liệu')}${primary('reloadTab','Tải lại')}</div>`);return}
 const options=(values,value,suffix)=>values.map(n=>`<option value="${n}" ${n===value?'selected':''}>${n} ${suffix}</option>`).join('')
 openModal('Hồ sơ và cài đặt',`<div class="col g16"><div class="between g12"><span class="sm row g8 gold">${i('ShieldCheck',18)}Tài khoản chủ web</span>${btn('logout','Đăng xuất','compact')}</div><label>Tên hiển thị<input id="profileName" class="mt8" maxlength="24" value="${esc(state.name)}"></label>
 <div class="row g16 wrap"><label class="grow">Mục tiêu tuần<select class="mt8 wide" id="dayGoal">${options([1,2,3,4,5,6,7],state.goal,'ngày')}</select></label>
 <label class="grow">Buổi tiếng Anh<select class="mt8 wide" id="timeGoal">${options([10,25,40],state.time,'phút')}</select></label></div>
 <p class="sm">10 phút cho một kỹ năng, 25 phút cho ba phần. Với 40 phút, dành thêm thời gian đọc, nghe nhại và ôn thẻ. Bài tiếng Trung kéo dài khoảng 10 phút.</p>
 ${primary('saveSettings','Lưu cài đặt','Check')}<div class="line"></div>
 ${state.lang==='en'?link('placement',i('Target',17)+'Kiểm tra đầu vào · 5 phút','row g8 purple')+'<div class="line"></div>':''}
 <h3>Dữ liệu cá nhân</h3><p class="sm">Tiến độ, ghi chú và thư nháp nằm trong trình duyệt này. Hãy xuất bản sao trước khi chuyển thiết bị, đổi đường dẫn hoặc xóa dữ liệu. Tệp sao lưu có nội dung bạn đã viết, không có bản thu.</p>
 <div class="row wrap g12">${btn('backup',i('Download',17)+'Xuất dữ liệu','compact')}${btn('importData',i('Upload',17)+'Nhập bản sao','compact')}</div>
 ${plain('reset',i('Trash2',16)+'Xóa dữ liệu trên thiết bị','danger sm')}
 </div>`)
}
Object.assign(actions,{
 settings,home:()=>go('home'),
 saveSettings:()=>{
  state.name=$('#profileName').value.trim()||'Lam'
  state.goal=+$('#dayGoal').value
  state.time=+$('#timeGoal').value
  save();closeModal()
  if(['home','progress'].includes(route))render()
  else drawHeader()
  notify('Đã cập nhật cài đặt')
 },
 backup:()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}))
  const a=document.createElement('a');a.href=url;a.download='Hacubus-'+dateKey()+'.json'
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000)
 },
 importData:()=>$('#import').click(),
 confirmImport:()=>{if(!pendingImport)return;state=pendingImport;pendingImport=null;save();go('home');notify('Đã nhập dữ liệu')},
 reset:()=>openModal('Xóa dữ liệu học?',`<p>Thao tác này xóa cả hai ngôn ngữ, bao gồm tiến độ, thẻ, ghi chú và bài viết trên trình duyệt này. Nên xuất bản sao trước.</p><div class="between mt24">${btn('close','Hủy') }${btn('confirmReset','Xóa dữ liệu','danger')}</div>`),
 confirmReset:()=>{state=defaultState();storageOn=true;$('#warning').hidden=true;save();go('home');notify('Đã đặt lại dữ liệu trên thiết bị')}
})
$('#import').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 e.target.value=''
 try{
 if(file.size>2000000)throw Error()
 pendingImport=restore(JSON.parse(await file.text()))
 openModal('Nhập bản sao?',`<p>Thay thế toàn bộ dữ liệu đang có bằng bản sao của <b>${esc(pendingImport.name)}</b>? Tệp có ${Object.keys(pendingImport.records).length} mục bài học.</p><div class="between mt24">${btn('close','Hủy')}${primary('confirmImport','Nhập dữ liệu')}</div>`)
 }catch{openModal('Không đọc được tệp','<p>Chọn tệp JSON được xuất từ Hacubus, tối đa 2 MB. Dữ liệu hiện tại vẫn được giữ nguyên.</p>')}
}
function render(){
 unload();unload=()=>{};view={};closeModal()
 const [hash,id,n]=location.hash.slice(1).split('/')
 route=[...routes,'lesson','result','read','placement'].includes(hash)?hash:'home'
 lesson=route==='read'?findText(id):findLesson(id)
 stage=[0,1,2].includes(+n)?+n:0
 if(['placement','reading'].includes(route)&&state.lang!=='en'){state.lang='en';save()}
 if(route==='read'&&lesson?.lang!=='en')route='home'
 if(route==='lesson'||route==='result'||route==='read'){
 if(!lesson)route='home'
 else{
 state.lang=lesson.lang
 if(route!=='read')state.current[lesson.lang]=lesson.id
 const r=rec(lesson)
 if(route==='lesson'){r.stage=stage;r.started ||= dateKey()}
 save()
 }
 }
 main.className=(route==='lesson'||route==='read')?'lesson stage'+stage:''
 drawHeader()
 switch(route){
 case 'placement':placementPage();break
 case 'read':readPage(lesson);break
 case 'reading':readingHub();break
 case 'vocab':vocabPage(id);break
 case 'library':library();break
 case 'review':if(id==='start'||findPack(id)?.lang===state.lang||id==='stars'&&starredCards().length)beginReview(id==='start'?null:id);else reviewPage();break
 case 'progress':progress();break
 case 'lesson':if(lesson.lang==='zh')chinesePage(lesson);else [listenPage,speakPage,writePage][stage](lesson);break
 case 'result':result(lesson);break
 default:home()
 }
 document.title=(main.querySelector('h1')?.innerText||'Ôn tập')+' · Hacubus'
 main.focus({preventScroll:true});window.scrollTo(0,0)
}
document.addEventListener('click',event=>{
 const node=event.target.closest('[data-do]')
 if(!node||node.disabled){
   if(event.target.closest('dialog a[href^="#"]'))closeModal()
   return
 }
 const [name,value]=node.dataset.do.split(':')
 actions[name]?.(value,node)
})
window.addEventListener('hashchange',render)
window.addEventListener('pagehide',()=>unload())
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
window.addEventListener('storage',e=>{
 if(e.key==='hacubus:logout'){location.replace('/');return}
 if(e.key===key&&e.newValue&&JSON.stringify(state)!==e.newValue){
 if(['home','progress','library'].includes(route)&&!modal.open&&!staleTab){
    try{state=restore(JSON.parse(e.newValue));render();return}catch{}
 }
 staleTab=true
 $('#warning').hidden=false
 $('#warning').innerHTML='Thẻ khác vừa lưu dữ liệu. Thẻ này đã tạm dừng lưu để tránh ghi đè. Hãy sao chép bài đang viết trước khi tải lại. '+btn('reloadTab','Tải lại','warningLink')
 }
})
render()

// Recheck on return to this tab and after server restarts.
async function checkOwner(){
 if(document.hidden)return
 try{if((await fetch('/session',{cache:'no-store'})).status===401)location.replace('/')}catch{}
}
document.addEventListener('visibilitychange',checkOwner)
setInterval(checkOwner,60000)
