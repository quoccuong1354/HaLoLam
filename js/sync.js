// Local and server revisions travel together, so a fresh device cannot seed
// the server with its default profile or silently overwrite an older device.
const sync = (() => {
 let tracked=null, rev=null, dirty=false, remote=null, running=null, timer, version=0
 let status='Đang kết nối…', started=false, busy=false, currentRaw=null
 const signature=value=>JSON.stringify(value)
 function hasWork(s){
  const any=o=>Object.keys(o).length>0
  return !!(s.name&&!['Lam','bạn'].includes(s.name)||s.placement||s.goal!==5||s.level!=='B1+'||s.time!==25||s.stars.length||s.bookmarks.length||
   any(s.days.en)||any(s.days.zh)||any(s.schedule)||any(s.examples)||Object.values(s.records).some(r=>r.draft||r.started||r.response||r.notes||r.readAnswers.length||r.done.some(Boolean))||s.hsk?.stars?.length||any(s.hsk?.written||{})||any(s.hsk?.answers||{}))
 }
 function persist(){
  if(!storageOn||staleTab)return
  try{
   const actual=localStorage.getItem(key)
   if(actual!==currentRaw){stale();return}
   const raw=signature({...state,_sync:{rev,dirty}})
   localStorage.setItem(key,raw)
   currentRaw=raw
  }catch{storageError()}
 }
 function stale(){
  staleTab=true
  message('Thẻ khác vừa thay đổi dữ liệu. Hãy xuất bản sao trước khi tải lại.',true)
 }
 function message(text,warn=false){
  status=text
  const el=$('#syncStatus')
  if(el)el.textContent=text
  const bar=$('#syncBar')
  bar.hidden=!warn
  bar.innerHTML=warn?`<span>${esc(text)}</span>${remote?btn('compareProgress','So sánh hai bản','compact'):staleTab?btn('reloadTab','Tải lại','compact'):btn('trySync','Thử lại','compact')}${btn('backup','Xuất bản sao','compact')}`:''
 }
 function summary(s){
  return esc(s.name)+' · '+(Object.keys(s.days.en).length+Object.keys(s.days.zh).length)+' ngày theo ngôn ngữ · '+Object.keys(s.schedule).length+' thẻ · '+Object.values(s.records).filter(r=>r.finished).length+' bài xong · '+Object.keys(s.hsk.written).length+' chữ đã viết'
 }
 function compare(){
  if(!remote)return
  openModal('Chọn tiến độ để tiếp tục',`<p>Mỗi máy có thay đổi riêng. Đồng bộ đang tạm dừng. Hãy tải bản sao trước khi chọn. Bản được chọn sẽ thay thế bản còn lại.</p>
  <div class="fix mt16"><b>Trên máy này</b><p class="sm mt8">${summary(state)}</p><div class="row wrap g12 mt16">${btn('backup','Tải bản máy','compact')}${btn('useLocal','Dùng bản máy','compact')}</div></div>
  <div class="fix mt16"><b>Trên máy chủ</b><p class="sm mt8">${summary(remote.state)}</p><div class="row g12 wrap mt16">${btn('downloadRemote','Tải bản máy chủ','compact')}${btn('useRemote','Dùng bản máy chủ','compact')}</div></div>`)
 }
 function conflict(data){
  remote=data
  message('Có hai bản tiến độ khác nhau. Chưa ghi đè bản nào.',true)
 }
 function apply(data){
  state=data.state;tracked=signature(state);rev=data.rev;dirty=false;remote=null
  persist()
  if(!staleTab)message('Đã đồng bộ với máy chủ')
 }
 function backupBeforeChange(value){
  try{localStorage.setItem(key+':beforeSync',signature(value));return true}
  catch{notify('Không lưu được bản dự phòng. Hãy xuất dữ liệu trước.');return false}
 }
 function choose(local){
  if(!remote||staleTab)return
  if(!backupBeforeChange(local?remote.state:state))return
  if(local){
   rev=remote.rev;remote=null;tracked=null;changed();flush()
  }else apply(remote)
  closeModal();render()
 }
 function changed(){
  if(staleTab||!started)return
  const next=signature(state)
  if(next===tracked)return
  tracked=next
  dirty=true;version++;persist()
  if(remote||staleTab||rev===null)return
  message('Đang lưu…')
  clearTimeout(timer);timer=setTimeout(flush,420)
 }
 async function send(){
  while(dirty&&rev!==null&&!remote&&!staleTab){
   const sent=version
   try{
    const body=signature({rev,state})
    const response=await fetch('/api/progress',{method:'PUT',body,headers:{'Content-Type':'application/json','X-Requested-With':'Hacubus'},signal:AbortSignal.timeout(12000),keepalive:new Blob([body]).size<60000})
    if(response.status===401){location.replace('/');return}
    if(response.status===409){
     const data=await response.json()
     if(!data.state){rev=null;message('Kho lưu đã thay đổi. Hãy kết nối lại.',true);return}
     return conflict({...data,state:restore(data.state)})
    }
    if(!response.ok)throw Error()
    const data=await response.json()
    if(!data.rev)throw Error()
    rev=data.rev;dirty=sent!==version
    persist()
    if(!dirty&&!staleTab)message('Đã đồng bộ với máy chủ')
   }catch{
    message('Chưa đồng bộ được. Giữ bản trên máy và thử lại khi có mạng.',true);return
   }
  }
 }
 async function flush(){
  clearTimeout(timer)
  if(!running)running=send().finally(()=>{running=null})
  await running
  return !dirty&&!remote&&!staleTab
 }
 async function connect(initial=false,force=false){
  if(busy||running||staleTab||remote)return
  busy=true
  const seen=version,seenRev=rev
  try{
   const response=await fetch('/api/progress',{cache:'no-store',signal:AbortSignal.timeout(9000)})
   if(response.status===401){location.replace('/');return}
   if(!response.ok)throw Error()
   const data=await response.json()
   if(data.disabled){
    rev=null;message('Chỉ lưu trên thiết bị. Cần gắn Railway Volume vào /data để đồng bộ.',true);return
   }
   if(data.state)data.state=restore(data.state)
   if(!data.rev||staleTab||running||seenRev!==rev)return
   if(data.rev===rev){
    if(dirty)await flush()
    else message('Đã đồng bộ với máy chủ')
   }else if(!data.state){
    rev=data.rev
    if(hasWork(state)||dirty){dirty=true;persist();await flush()}
    else message('Sẵn sàng đồng bộ khi bạn bắt đầu học')
   }else if(signature(data.state)===signature(state)){
    apply(data)
   }else if((dirty||rev===null)&&hasWork(state)||dirty&&rev!==null||seen!==version){
    conflict(data)
   }else if(initial||force||(!modal.open&&['home','progress','library','reading'].includes(route))){
    apply(data)
    if(!initial)render()
   }else message('Máy khác vừa cập nhật tiến độ. Tải lại trước khi tiếp tục.',true)
  }catch{message('Chưa kết nối được kho tiến độ. Các thay đổi đang được lưu trên máy.',true)}
  finally{busy=false}
 }
 async function start(){
  try{
   currentRaw=localStorage.getItem(key)
   if(currentRaw){
    const raw=JSON.parse(currentRaw)
    state=restore(raw)
    rev=typeof raw._sync?.rev==='string'?raw._sync.rev:null
    dirty=!!raw._sync?.dirty
   }
  }catch{storageError()}
  await connect(true)
  tracked=signature(state);started=true
  render()
  if(remote)compare()
  addEventListener('online',()=>connect())
  addEventListener('pagehide',()=>{if(dirty)flush()})
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(dirty)flush()}else connect()})
  setInterval(()=>{if(!document.hidden)connect()},45000)
 }
 function otherTab(raw){
  if(!started||!raw||raw===currentRaw)return
  if(dirty||remote||modal.open||!['home','progress','library','reading'].includes(route))return stale()
  try{
   const obj=JSON.parse(raw)
   if(obj._sync?.dirty)return
   state=restore(obj);tracked=signature(state);rev=obj._sync?.rev||null;currentRaw=raw;render()
  }catch{stale()}
 }
 Object.assign(actions,{
  trySync:()=>connect(false,true),compareProgress:compare,useLocal:()=>choose(true),useRemote:()=>choose(false),
  downloadRemote:()=>downloadProgress(remote.state,'may-chu'),
  previousCopy:()=>{try{const value=localStorage.getItem(key+':beforeSync');if(value)return downloadProgress(restore(JSON.parse(value)),'du-phong')}catch{}notify('Chưa có bản trước khi chọn tiến độ.')}
 })
 return {start,changed,flush,otherTab,get ready(){return started},get label(){return status},get blocked(){return !!remote||staleTab}}
})()
function downloadProgress(value,source='tien-do'){
 const url=URL.createObjectURL(new Blob([JSON.stringify(value)],{type:'application/json'}))
 const a=document.createElement('a');a.href=url;a.download='Hacubus-'+source+'-'+dateKey()+'.json'
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),10000)
}
