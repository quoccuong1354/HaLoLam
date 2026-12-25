'use strict';
const $=selector=>document.querySelector(selector)
const $$=selector=>Array.from(document.querySelectorAll(selector))
const main=$('#main'), modal=$('#modal')
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
// Keep the old key to preserve existing progress on this domain.
const key='halolam:v1:'+location.pathname.replace(/index\.html$/,'')
let state=defaultState(), storageOn=true, staleTab=false
function storageError(){
 storageOn=false
 $('#warning').hidden=false
 $('#warning').textContent='Không thể lưu trên trình duyệt này. Hãy xuất bản sao trong Hồ sơ trước khi đóng trang.'
}
try{const raw=localStorage.getItem(key);if(raw)state=restore(JSON.parse(raw))}catch{storageError()}
function save(){
 if(storageOn&&!staleTab) try{localStorage.setItem(key,JSON.stringify(state))}catch{storageError()}
}
const langs={en:'Tiếng Anh',zh:'Tiếng Trung'}, names=['Hôm nay','Thư viện','Đọc hiểu','Từ vựng','Ôn tập','Tiến bộ']
const routes=['home','library','reading','vocab','review','progress']
const group=()=>state.lang==='en'?english:chinese
const findLesson=id=>lessons.find(l=>l.id===id)
const rec=l=>state.records[l.id]??=defaultRecord()
const recordOf=l=>state.records[l.id]||defaultRecord()
const current=()=>findLesson(state.current[state.lang])
const stamp=(d)=>d.split('-').reverse().slice(0,2).join('/')
const two=n=>String(n).padStart(2,'0')
const minutes=seconds=>two(Math.floor(seconds/60))+':'+two(Math.floor(seconds%60))
const doneCount=l=>recordOf(l).done.filter(Boolean).length
const difficulty=l=>l.lang==='zh'?'Nhập môn':state.level
const b2=()=>state.level==='B2'
const tag=(text,k='v')=>`<span class="tag ${k}">${text}</span>`
const i=(name,d=20,cls='',fill=false)=>`<svg class="${cls}" width="${d}" height="${d}" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8">${icons[name]||''}</svg>`
const assetUrl=path=>globalThis.HacubusAssets?.[path]||path
const art=(id,cl='')=>`<div aria-hidden="true" class="art ${id} ${cl}" style="background-image:url(${assetUrl('assets/images/'+id+'.webp')})"></div>`
const face=(l,sz=46)=>`<div class="rel" style="height:${sz}px;width:${sz}px">${art(l.speaker.toLowerCase(),'face')}</div>`
const btn=(action,content,cls='',extra='')=>`<button type="button" data-do="${action}" class="${cls}" ${extra}>${content}</button>`
const primary=(a,label,ic='ArrowRight',disabled=false)=>btn(a,label+i(ic),'cta lg',disabled?'disabled':'')
const plain=(a,label,cls='',extra='')=>btn(a,label,'plain '+cls,extra)
const ib=(a,ic,label,cls='',d=20)=>plain(a,i(ic,d),'ib '+cls,`title="${label}" aria-label="${label}"`)
const cardIcon=(name,cls='vi')=>`<div class="box ${cls}">${i(name,25)}</div>`
const link=(url,html,cls='')=>`<a href="#${url}" class="${cls}">${html}</a>`
const saved=l=>state.bookmarks.includes(l.id)
const parts=l=>l.lang==='en'?['Nghe','Nói','Viết']:['Đọc','Nhận chữ','Ghép câu']
const stageTitle=(l,n)=>l.lang==='en'?['Nghe và suy luận',l.idx===0?'Thương lượng cùng Mia':'Phản hồi '+l.speaker,'Viết và tự sửa'][n]:[l.desc,'Nhận mặt chữ','Ghép câu theo ngữ cảnh'][n]
const lessonUrl=(l,j=recordOf(l).stage)=>'lesson/'+l.id+'/'+j
const resume=l=>doneCount(l)===3?'result/'+l.id:lessonUrl(l)
const actions=Object.create(null)
function readLink(l){return link('read/'+l.id,i('BookOpen',17)+(recordOf(l).readDone?'Xem bài đọc':'Đọc hiểu')+' · 6 phút','purple row g8 sm')}
let route,lesson,stage,view={},unload=()=>{},toastID
function notify(msg){clearTimeout(toastID);$('#toast').textContent=msg;$('#toast').classList.add('show');toastID=setTimeout(()=>$('#toast').classList.remove('show'),3200)}
function openModal(title,body){
 $('#modal').innerHTML=`<div class="between mb20"><h2 id="dialog-title">${title}</h2>${ib('close','X','Đóng')}</div>${body}`
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
function closeModal(){if(modal.open)modal.close()}
function go(hash){closeModal();if(location.hash==='#'+hash)render();else location.hash=hash}
function activity(){
 const d=dateKey(),days=state.days[state.lang]
 days[d]=Math.min((days[d]||0)+1,10000)
}
function trackAnswer(j,choice,right,help){
 const record=rec(lesson),k=stage+'-'+j
 record.answers[k]??={right,help,choice,date:dateKey()}
 activity();save()
}
function completeStage(){
 if(view.finishing)return
 view.finishing=true
 const r=rec(lesson)
 r.done[stage]=true
 r.cursor[stage]=0
 if(stage===0)enrol(lesson)
 const all=r.done.every(Boolean)
 if(all) r.finished ||= dateKey()
 const other=[(stage+1)%3,(stage+2)%3].find(j=>!r.done[j])
 r.stage=other??0
 activity();save()
 go(all?'result/'+lesson.id:lessonUrl(lesson,r.stage))
}
function drawHeader(){
 const active=route==='read'?'reading':['lesson','result','placement'].includes(route)?'home':route
 const nav=routes.map((r,j)=>state.lang==='zh'&&r==='reading'?'':`<a href="#${r}" ${r===active?'class="active" aria-current="page"':''}>${i(['House','LibraryBig','BookOpen','Boxes','Layers3','ChartNoAxesCombined'][j],19)}${names[j]}</a>`).join('')
 const badge=dueCards().length?'<span class="dot"></span>':''
 $('#header').innerHTML=`<div class="between">${link("home",'<img width="42" height="42" alt="" src="assets/mark.svg"><span class="brandtext">Hacubus</span>','logo')}<nav aria-label="Điều hướng chính">${nav}</nav><div class="row g20 controls">
 ${btn('languages',i('Languages',18,'purple')+'<span>'+langs[state.lang]+'</span><b>'+(state.lang==='zh'?'中文':'EN')+'</b>'+i('ChevronDown',15),'language','aria-label="Chọn ngôn ngữ"')}
 ${plain('notifications',i('Bell',21)+badge,'ib bell','aria-label="Thông báo"')}
 ${plain('settings',esc(Array.from(state.name)[0].toUpperCase()),'avatar','aria-label="Hồ sơ và cài đặt"')}</div></div>`
}
function saveButton(l){
 return btn('bookmark:'+l.id,i('Bookmark',16,'',saved(l))+(saved(l)?'Đã lưu':'Lưu bài'),'compact '+(saved(l)?'purple':''),'aria-pressed="'+saved(l)+'"')
}
function intro(l,j){
 const zh=l.lang==='zh', timings=zh?[4,3,3]:[7,8,10]
 return `<div class="crumbs between"><div class="row g12 sm">${link('home',i('ArrowLeft',18)+'<span>Hôm nay</span>','row muted g8')}${i('ChevronRight',15,'muted')}<span class="crumbtitle">${l.title}</span>${tag(difficulty(l),'sm g')}</div>
 <div class="row g16 steps">${parts(l).map((name,k)=>link(lessonUrl(l,k),'<span>'+(rec(l).done[k]?i('Check',15):k+1)+'</span>'+name,'stage '+(k===j?'on':rec(l).done[k]?'past':''))).join('<div class="bar"></div>')}</div></div><div class="line"></div>
 <div class="between lesson-heading"><h1>${stageTitle(l,j)}</h1><div class="row g16"><span class="row g8 muted sm timing">${i('Clock3',17)}${timings[j]} phút</span><div id="bookmark">${saveButton(l)}</div></div></div>`
}
const foot=(message='Tiến độ được lưu trên trình duyệt này.',icon='HardDrive')=>`<div class="stagefoot"><div class="row g8 muted sm">${i(icon,17)}${message}</div>${plain('notes',i('NotebookPen',16)+'Ghi chú bài học','muted sm')}</div>`
Object.assign(actions,{
 close:closeModal,
 languages:()=>openModal('Chọn ngôn ngữ',`<p class="mb20">Mỗi ngôn ngữ có bài học và lịch ôn riêng.</p>${Object.entries(langs).map(([k,title])=>btn('lang:'+k,title+' '+(k==='en'?state.level:'nhập môn')+i(state.lang===k?'Check':'ChevronRight',18),'wide between mb12')).join('')}`),
 lang:k=>{state.lang=k;save();go(['library','progress','review','vocab'].includes(route)?route:'home')},
 bookmark:id=>{
  const l=findLesson(id)||findText(id)
  state.bookmarks=saved(l)?state.bookmarks.filter(t=>t!==id):[...state.bookmarks,id]
  save()
  if($('#bookmark'))$('#bookmark').innerHTML=saveButton(l)
  if(route==='library')libraryList()
  if(route==='reading')readingList()
  notify(saved(l)?(route==='reading'||route==='read'?'Đã thêm vào Đọc hiểu → Đã lưu':'Đã thêm vào Thư viện → Đã lưu'):'Đã bỏ dấu lưu')
 },
 notes:()=>{
  openModal('Ghi chú cá nhân',`<p class="mb12">${lesson.title}</p><textarea id="notes" maxlength="3000" placeholder="Ghi lại cụm từ hoặc điều bạn muốn luyện tiếp…" aria-label="Nội dung ghi chú">${esc(rec(lesson).notes)}</textarea><div class="row mt20">${primary('close','Xong','Check')}</div>`)
  $('#notes').oninput=e=>{rec(lesson).notes=e.target.value;save()}
 },
 notifications:()=>{
 const n=dueCards().length
 openModal('Thông báo',`<p class="mb20">${n?'Bạn có '+n+' thẻ cần ôn hôm nay.':'Bạn đã xem hết lời nhắc. Hiện chưa có thẻ nào đến hạn.'}</p>${n?primary('reviewStart','Ôn ngay'):link('library','Mở thư viện '+i('ArrowRight',17),'row g8 purple')}`)
 }
})

