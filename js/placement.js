// Optional 5-minute sampler using two of the English messages.
// It recommends a practice mode. No CEFR certification or AI judgement.
const diagnostic=[
 {l:english[3],questions:[
 ['What is Ben mainly trying to do?',['Find out whether a conference has been postponed.','Resolve a problem with an order before a deadline.','Compare prices at two local shops.'],1,'Ben đặt tai nghe không dây nhưng nhận loại có dây. Anh cần giải quyết trước hội nghị.'],
 ['If the shop can deliver on Saturday, which response best follows his instructions?',['Send a replacement and ask him to pay for postage.','Wait until Monday to issue a return label.','Arrange a refund and send a prepaid return label.'],2,'Thứ Sáu là hạn nhận hàng đổi. Nếu trễ hơn, Ben muốn hoàn tiền và nhãn gửi trả đã thanh toán.']
 ]},
 {l:english[6],questions:[
 ['Why does Mia sound cautious about the results?',['Something else may have influenced visitor numbers.','The shops lost money every Sunday.','Only shop owners were allowed into the garden.'],0,'Trời nắng vào các Chủ nhật cũng có thể thu hút khách, vì vậy chưa thể quy thay đổi cho khu vườn.'],
 ['Which summary would be accurate for the shop owners?',['More sales, but roughly the same number of visits.','More visits, but little change in sales.','A fall in both visits and sales.'],1,'“Foot traffic went up” mô tả lượt ghé. “Sales stayed about the same” cho biết doanh số gần như không đổi.']
 ]}
]
function placementPage(){
 view.q=0;view.score=0;view.results=[]
 const playerSetup=()=>{view.player?.dispose();view.player=makePlayer(diagnostic[Math.floor(view.q/2)].l);view.player.audio.defaultPlaybackRate=view.player.audio.playbackRate=1}
 view.setup=playerSetup
 unload=()=>view.player?.dispose()
 main.innerHTML=`<div class="crumbs between">${link('home',i('ArrowLeft',18)+'Bỏ qua','row muted g8')}${tag('Tiếng Anh · 5 phút')}</div><div class="line"></div><div class="lesson-heading between"><h1>Tìm mức luyện phù hợp</h1></div><div id="placement"></div>`
 drawPlacement()
}
function drawPlacement(){
 const target=$('#placement')
 if(view.q===4){
  view.player?.dispose();view.player=null
  target.innerHTML=`<section class="panel reviewBox"><div class="kicker gold mb16">Phản hồi lời mời</div><h2 class="question mb16" lang="en">“Some of us are going to a film on Friday at seven. Will you join us, or would a Saturday lunch work better?”</h2><p class="mb16">Chọn một phương án và nêu lý do trong 2–3 câu. Bạn có thể trả lời miệng rồi tự đối chiếu.</p><textarea lang="en" maxlength="600" id="miniReply" placeholder="I’d prefer…" aria-label="Câu trả lời của bạn"></textarea>
  <div class="col g12 mt16 mb24"><label class="row g10"><input type="checkbox" id="decision">Tôi đã chọn một buổi cụ thể.</label><label class="row g10"><input type="checkbox" id="reason">Tôi đã nói rõ lý do.</label></div>
  <div class="row g12 wrap">${primary('placeScore','Xem đề xuất')}${plain('placeSkip','Bỏ qua phần này','muted sm')}</div></section>`
  window.scrollTo(0,0);return
 }
 const item=diagnostic[Math.floor(view.q/2)]
 const [prompt,opts]=item.questions[view.q%2]
 if(view.choice==null){
  if(view.q%2===0){
   target.innerHTML=`<div class="lesson-grid placement"><section class="panel"><div class="rel scene">${art(item.l.speaker.toLowerCase(),'shadow')}<div class="caption"><div class="kicker gold mb8">Lời nhắn ${view.q/2+1} / 2</div><h2>From ${item.l.speaker}</h2></div></div>
   <div class="pad"><div class="between g12">${plain('placePlay',i('Play',18,'',true)+'Nghe lời nhắn','cta lg','id="placePlay"')}<span class="sm silver">${minutes(Math.round(item.l.audio.duration))}</span></div>
   <p class="sm mt20">Nghe ở tốc độ tự nhiên và trả lời hai câu cho mỗi lời nhắn. Bạn có thể nghe lại. Kết quả chỉ dùng để gợi ý cách luyện.</p><div id="audio-error" role="alert" class="sm gold"></div></div></section><section class="panel pad" id="questions"></section></div>`
   view.setup()
   const player=view.player
   const updateButton=()=>{if(view.player===player&&$('#placePlay'))$('#placePlay').innerHTML=player.audio.paused?i('Play',18,'',true)+'Nghe lời nhắn':i('Pause',18)+'Tạm dừng'}
   player.audio.onplay=updateButton
   player.audio.onpause=updateButton
   window.scrollTo(0,0)
  }
 }
 $('#questions').innerHTML=`<div class="kicker purple mb16">Câu ${view.q+1} / 4</div><h2 lang="en" class="question mb20">${prompt}</h2><div class="col g12" lang="en">${opts.map((v,n)=>optUI('placeChoose',n,'ABC'[n],v,view.choice===n,false,false)).join('')}</div><div class="row mt24">${primary('placeNext',view.q===3?'Phản hồi lời mời':'Câu tiếp','ArrowRight',view.choice==null)}</div>`
}
function placeScore(skip){
 const complete=!skip&&$('#decision').checked&&$('#reason').checked
 const message=skip?'Bạn chưa thử phản hồi lời mời.':complete?'Lần tới, thử thêm một phương án dự phòng nếu lịch thay đổi.':'Thử nêu lý do rõ hơn với “I’d prefer … because …”.'
 const suggested=view.score>=3?'B2':'B1+'
 state.placement={score:view.score,date:dateKey(),reply:skip?'skip':complete?'both':'practice'};save()
 const learner=$('#miniReply').value.trim()
 $('#placement').innerHTML=`<section class="panel reviewBox"><div class="row g10 gold mb16">${i('Award',22)}Nghe đúng ${view.score} / 4</div><h2 class="mb12">Thử chế độ ${suggested}</h2>
 <p class="mb12">${suggested==='B2'?'Thử tự viết câu trả lời trước khi xem lựa chọn và bảo vệ ý kiến khi nói.':'Bắt đầu ở tốc độ tự nhiên, tách câu khó rồi chép lại để kiểm tra chi tiết.'} ${message}</p>
 <p class="sm">Đây là gợi ý cách luyện dựa trên hai lời nhắn trong thư viện. Kết quả không xác nhận trình độ CEFR.</p>
 <details class="mt20"><summary class="purple">Xem lại 4 câu</summary>${diagnostic.flatMap(o=>o.questions).map(([q,opts,a,why],n)=>`<div class="feedback mt16"><div class="row g8 mb8">${i(a===view.results[n]?'Check':'X',16,a===view.results[n]?'purple':'gold')}${q}</div><p class="silver" lang="en">${opts[a]}</p><p class="sm mt8">${why}</p></div>`).join('')}</details>
 ${!skip?`<div class="fix mt20">${learner?'<p class="silver prewrap mb12">'+esc(learner)+'</p>':''}<h3 class="mb8">Một cách trả lời</h3><p lang="en">I’d prefer Saturday lunch because my shift finishes at seven on Friday. If the restaurant’s full, we could have a picnic instead.</p></div>`:''}
 <div class="row wrap g16 mt24">${primary('placeAccept:'+suggested,'Dùng '+suggested)}${link('home','Giữ mức '+state.level,'purple sm')}</div></section>`
 window.scrollTo(0,0)
}
Object.assign(actions,{
 placePlay:()=>view.player.play(),placeChoose:n=>{view.choice=+n;drawPlacement();$('#questions [aria-pressed=true]').focus({preventScroll:true})},
 placeNext:()=>{if(view.choice==null)return
 const q=diagnostic[Math.floor(view.q/2)].questions[view.q%2]
 view.results.push(view.choice)
 if(view.choice===q[2])view.score++
 view.q++;view.choice=null;drawPlacement()
 },
 placeSkip:()=>placeScore(true),placeScore:()=>placeScore(false),
 placeAccept:level=>{state.level=level;save();go('home')}
})

