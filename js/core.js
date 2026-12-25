
const $=sel=>document.querySelector(sel),$$=sel=>[...document.querySelectorAll(sel)]
const root=$('main'),modal=$('dialog'),key='halolam:v1:'+location.pathname.replace(/index\.html$/,'')
const esc=t=>String(t??'').replace(/[<>&"']/g,x=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[x]))
const btn=(a,t,c='',extra='')=>`<button type="button" data-a="${a}" class="${c}" ${extra}>${t}</button>`
const txt=(a,t)=>btn(a,t,'txt'),cta=(a,t,disable=false)=>btn(a,t+icon('next'),'cta',disable?'disabled':'')
const link=(h,t,c='')=>`<a href="#${h}" class="${c}">${t}</a>`,tag=(t,c='')=>`<span class="tag ${c}">${t}</span>`
const two=n=>String(n).padStart(2,'0'),stamp=t=>t.split('-').reverse().slice(0,2).join('/'),find=id=>lessons.find(l=>l.id===id)
const actions=Object.create(null)
let state=fresh(),memory=false,lesson,r,stage,view={},route,toastId,pending
function warn(){memory=true;$('#warn').hidden=false;$('#warn').textContent='Trình duyệt chưa lưu được dữ liệu. Xuất bản sao trong Hồ sơ trước khi đóng trang.'}
try{const raw=localStorage.getItem(key);if(raw)state=restore(JSON.parse(raw))}catch{warn()}
function save(){if(memory)return;try{localStorage.setItem(key,JSON.stringify(state))}catch{warn()}}
function notice(t){clearTimeout(toastId);$('#toast').textContent=t;$('#toast').hidden=false;toastId=setTimeout(()=>$('#toast').hidden=true,3500)}
function dialog(title,body){modal.innerHTML=`<div class="between mb"><h2>${title}</h2>${btn('close',icon('close'),'','aria-label="Đóng"')}</div>${body}`;if(!modal.open)modal.showModal();modal.scrollTop=0}
function closeDialog(){if(modal.open)modal.close()}
function go(hash){closeDialog();if(location.hash==='#'+hash)render();else location.hash=hash}
const zh=()=>state.lang==='zh',high=()=>state.level==='B2',group=()=>zh()?Z:E,language=()=>zh()?'Tiếng Trung':'Tiếng Anh'
const get=l=>state.records[l.id]||blank(),done=l=>get(l).done.filter(Boolean).length,marked=l=>state.bookmarks.includes(l.id),url=(l,j=get(l).stage)=>'lesson/'+l.id+'/'+j,resume=l=>done(l)===3?'result/'+l.id:url(l)
const names=()=>zh()?['Đọc','Nhận chữ','Ghép câu']:['Nghe','Nói','Viết']
const heading=(t,side='')=>`<div class="between heading"><h1>${t}</h1>${side}</div>`
const titles=l=>zh()?['Đọc hội thoại','Nhận mặt chữ','Ghép câu theo ngữ cảnh']:['Nghe và suy luận',l.idx?'Phản hồi '+l.speaker:'Thương lượng cùng Mia','Viết và tự sửa']
const saveButton=l=>btn('pin:'+l.id,icon('save',16)+(marked(l)?'Đã lưu':'Lưu bài'),marked(l)?'active':'')
function activity(){const d=dateKey(),a=state.days[state.lang];a[d]=Math.min((a[d]||0)+1,10000);save()}
function answer(n,choice,right,help=false){r.answers[stage+'-'+n]??={date:dateKey(),right,choice,help};activity()}
function complete(){
 if(view.finishing)return;view.finishing=true
 r.done[stage]=true;r.cursor[stage]=0
 if(!stage)lesson.cards.forEach((_,k)=>state.schedule[lesson.id+'-'+k]??={step:0,due:dateKey(),probe:addDays(dateKey(),7)})
 r.stage=[(stage+1)%3,(stage+2)%3].find(j=>!r.done[j])??0
 if(r.done.every(Boolean))r.finished||=dateKey()
 activity();go(resume(lesson))
}
function header(){
 const active=['lesson','result','placement'].includes(route)?'home':route==='read'?'library':route
 $('header').innerHTML=`<div class="between">${link('home',logo+'<span>HaLoLam</span>','logo')}<nav aria-label="Điều hướng">${['home','library','review','progress'].map((h,i)=>link(h,icon(h)+['Hôm nay','Thư viện','Ôn tập','Tiến bộ'][i],active===h?'on':'')).join('')}</nav><div class="flex g">${btn('langs',icon('languages',17)+'<span class="desktop">'+language()+'</span><span class="mobile">'+(zh()?'中文':'EN')+'</span>'+icon('down',14),'language')}${btn('bell',icon('bell')+(due().length?' •':''),'txt bell','aria-label="Thông báo"')}${btn('profile',esc(Array.from(state.name)[0].toUpperCase()),'avatar','aria-label="Hồ sơ và cài đặt"')}</div></div>`
}
function intro(){
 const l=lesson
 return `<div class="between crumb"><div class="flex small">${link('home',icon('back',17)+'<span class="desktop">Hôm nay</span>','mutedlink')}${icon('right',14)} ${l.title} ${tag(zh()?'Nhập môn':state.level,'yellow')}</div><nav>${names().map((t,j)=>link(url(l,j),'<b>'+(r.done[j]?'✓':j+1)+'</b>'+t,j===stage?'on':'')).join('')}</nav></div>
 <hgroup class="between"><h1>${titles(l)[stage]}</h1><div id="pin">${saveButton(l)}</div></hgroup>`
}
const foot=()=>`<div class="between mt wrap"><small>${memory?'Chưa lưu trên thiết bị':'Tiến độ được lưu trên trình duyệt này.'}</small>${txt('notes',icon('pen',16)+'Ghi chú bài học')}</div>`
function profile(){
 const options=(list,current)=>list.map(n=>`<option ${current===n?'selected':''}>${n}</option>`).join('')
 dialog('Hồ sơ và cài đặt',`<div class="column"><label>Tên hiển thị<input id="name" class="wide" maxlength="24" value="${esc(state.name)}"></label>
 <div class="flex wrap g"><label class="grow">Ngày học mỗi tuần<select id="goal" class="wide">${options([1,2,3,4,5,6,7],state.goal)}</select></label><label class="grow">Phút học tiếng Anh<select id="time" class="wide">${options([10,25,40],state.time)}</select></label></div>
 ${cta('prefs','Lưu cài đặt')}<h3>Dữ liệu cá nhân</h3><p class="small">Tiến độ, ghi chú và thư nháp nằm trong trình duyệt này. Bản sao dữ liệu không chứa bản thu. Hãy xuất dữ liệu trước khi đổi thiết bị.</p>
 <div class="flex wrap">${btn('backup','Xuất dữ liệu')}${btn('import','Nhập bản sao')}</div>${txt('erase','Xóa dữ liệu học trên thiết bị')}
 <h3>Mã nguồn HaLoLam</h3>${standalone?'<div class="flex wrap">'+btn('html','Tải index.html')+btn('zip','Tải ZIP GitHub','cta')+'</div><small>Bản tải chỉ gồm mã nguồn và bài học.</small>':'<small>Bạn đang sử dụng bản tách tệp. Hãy giữ bản ZIP gốc.</small>'}</div>`)
}
Object.assign(actions,{
 close:closeDialog,profile,home:()=>go('home'),finished:complete,
 prefs:()=>{state.name=$('#name').value.trim()||'Lam';state.goal=+$('#goal').value;state.time=+$('#time').value;save();closeDialog();if(['home','progress'].includes(route))render();else header()},
 langs:()=>dialog('Chọn ngôn ngữ','<div class="column">'+btn('lang:en','Tiếng Anh · '+state.level+(zh()?'':' ✓'))+btn('lang:zh','Tiếng Trung · Nhập môn'+(zh()?' ✓':''))+'</div>'),
 lang:k=>{state.lang=k;save();go(['progress','library','review'].includes(route)?route:'home')},
 level:()=>dialog('Chọn mức thử thách',`<div class="column">${btn('levelTo:B1+','B1+ · Nói 45–60 giây, viết 80–100 từ',high()?'':'active')}${btn('levelTo:B2','B2 · Nói 60–90 giây, viết 120–160 từ',high()?'active':'')}<p class="small">Chế độ B2 yêu cầu tự trả lời trước khi xem lựa chọn, tăng tốc độ nghe và yêu cầu bảo vệ phương án. Đây là mức luyện tập.</p>${link('placement','Kiểm tra đầu vào · 5 phút '+icon('next'),'purple')}</div>`),
 levelTo:v=>{state.level=v;save();go('home')},
 pin:id=>{const l=find(id);state.bookmarks=marked(l)?state.bookmarks.filter(n=>n!==id):[...state.bookmarks,id];save();if(route==='library')showList();else $('#pin').innerHTML=saveButton(l);notice(marked(l)?'Đã thêm vào mục Đã lưu':'Đã bỏ lưu bài')},
 notes:()=>{dialog('Ghi chú cá nhân',`<p class="mb">${lesson.title}</p><textarea aria-label="Ghi chú" maxlength="3000" id="note">${esc(r.notes)}</textarea>${cta('close','Xong')}`);$('#note').oninput=e=>{r.notes=e.target.value;save()}},
 bell:()=>dialog('Thông báo',due().length?`<p class="mb">Hôm nay có ${due().length} thẻ đến hạn.</p>${link('review/start','Ôn ngay','btn cta')}`:'<p class="mb">Chưa có thẻ nào đến hạn.</p>'+link('library','Khám phá bài học','purple')),
 backup:()=>download(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),'HaLoLam-'+dateKey()+'.json'),
 import:()=>$('#file').click(),
 load:()=>{if(pending){state=pending;pending=null;save();go('home')}},
 erase:()=>dialog('Xóa dữ liệu của cả hai tiếng?','<p class="mb">Hãy xuất bản sao trước khi xóa. Không thể hoàn tác.</p><div class="between">'+btn('close','Hủy')+btn('reset','Xóa dữ liệu','bad')+'</div>'),
 reset:()=>{state=fresh();memory=false;$('#warn').hidden=true;save();go('home')},
 html:()=>download(new Blob([source],{type:'text/html;charset=utf-8'}),'index.html'),
 zip:()=>download(archive(projectFiles(source)),'HaLoLam-GitHub.zip')
})
$('#file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value='';pending=null
 try{if(file.size>2000000)throw Error()
 pending=restore(JSON.parse(await file.text()))
 dialog('Nhập bản sao?',`<p class="mb">Thay dữ liệu hiện tại bằng dữ liệu của ${esc(pending.name)} gồm ${Object.keys(pending.records).length} mục bài học?</p><div class="between">${btn('close','Hủy')}${cta('load','Nhập dữ liệu')}</div>`)
 }catch{dialog('Không thể đọc bản sao','<p>Hãy chọn tệp JSON xuất từ HaLoLam, tối đa 2 MB. Dữ liệu hiện tại vẫn được giữ nguyên.</p>')}
}


