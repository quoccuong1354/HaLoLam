
function render(){
 dispose(view);view={};closeDialog()
 const [h,id,j]=location.hash.slice(1).split('/')
 route=['home','library','review','progress','lesson','read','placement','result'].includes(h)?h:'home'
 lesson=find(id);stage=[0,1,2].includes(+j)?+j:0;r=null
 if(['lesson','read','result'].includes(route)){
 if(!lesson||route==='read'&&lesson.lang!=='en')route='home'
 else{
 state.lang=lesson.lang
 r=state.records[lesson.id]??=blank()
 if(route!=='read')state.current[lesson.lang]=lesson.id
 if(route==='lesson'){r.stage=stage;r.started||=dateKey()}
 save()
 }
 }
 if(route==='placement'){state.lang='en';save()}
 header()
 switch(route){
 case 'library':library();break
 case 'progress':progress();break
 case 'review':if(id==='start')begin();else if(lesson?.lang===state.lang)begin(id);else reviewPage();break
 case 'lesson':if(zh())chinese();else [listen,speak,write][stage]();break
 case 'read':readPage();break
 case 'placement':placement();break
 case 'result':result();break
 default:home()
 }
 document.title=(root.querySelector('h1')?.innerText||'Ôn tập')+' · HaLoLam'
 root.focus({preventScroll:true});window.scrollTo(0,0)
}
document.addEventListener('click',event=>{
 const el=event.target.closest('[data-a]')
 if(!el||el.disabled){if(event.target.closest('dialog a'))closeDialog();return}
 const [name,v]=el.dataset.a.split(':')
 actions[name]?.(v,el)
})
window.addEventListener('hashchange',render)
window.addEventListener('pagehide',()=>dispose(view))
window.addEventListener('pageshow',e=>{if(e.persisted)render()})
window.addEventListener('storage',e=>{
 if(e.key!==key||!e.newValue||memory)return
 try{const next=restore(JSON.parse(e.newValue))
 if(!modal.open&&['home','library','progress'].includes(route)){state=next;render()}
 else {memory=true;$('#warn').hidden=false;$('#warn').textContent='Có thay đổi ở thẻ khác. Tạm dừng lưu. Hãy xuất bản sao rồi tải lại trang.'}}catch{}
})
rememberSource()
render()

