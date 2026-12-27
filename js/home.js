function weekCard(){
 const days=state.days[state.lang]
 const {week,count,streak}=weekData(days)
 const ratio=Math.min(100,Math.round(count/state.goal*100))
 const dayRow=week.map((d,j)=>`<div class="day ${days[d]?'done':''} ${d===dateKey()?'today':''}" title="${stamp(d)}"><span>${['T2','T3','T4','T5','T6','T7','CN'][j]}</span><div>${days[d]?i('Check',18):d===dateKey()?i('Star',16,'',true):''}</div></div>`).join('')
 return `<section class="panel pad week"><div class="between mb20"><h3>Mục tiêu tuần</h3><div class="row g6 gold sm bold">${i('Flame',19)}${streak?streak+' ngày liên tiếp':'Bắt đầu hôm nay'}</div></div><div class="between">${dayRow}</div><div class="weekfoot"><i style="width:${ratio}%"></i></div><div class="between sm muted"><span><b class="gold">${count} / ${state.goal}</b> ngày đã học</span><b class="gold">${ratio}%</b></div></section>`
}
function stageRow(l,k){
 const zh=l.lang==='zh'
 const names=zh?['Đọc hội thoại','Nhận mặt chữ','Ghép câu']:[stageTitle(l,0),stageTitle(l,1),'Viết email']
 const desc=zh?['Đọc từng vai và thử tắt pinyin.','Nhận ra chữ khi không có phiên âm.','Chọn từ theo đúng thứ tự.']:[l.idx===0?'Phân biệt lời gợi ý với lịch hẹn đã chốt.':'Tìm manh mối và chép lại một câu.',l.idx===0?(b2()?'Đề xuất và bảo vệ phương án trong 90 giây.':'Đề xuất một phương án khác trong 60 giây.'):'Nói theo tình huống, nghe lại và tự sửa.',l.idx===0?'Chốt giờ, địa điểm và phân công công việc.':'Viết, kiểm tra cụm từ và chỉnh bản nháp.']
 const c=recordOf(l).done[k]
 return link(lessonUrl(l,k),cardIcon(c?'Check':(zh?['BookOpen','Languages','Boxes']:['Headphones','Mic','Mail'])[k],['vi','au',''][k])+`<div class="grow"><h3>${names[k]}</h3><p>${desc[k]}</p></div><div class="sm muted">${c?'Đã xong':(zh?[4,3,3]:[7,8,10])[k]+' phút'}</div>${i('ChevronRight',19,'muted')}`,'stepRow')
}
function home(){
 const last=current()
 const l=doneCount(last)<3?last:(group().find(t=>t.idx>last.idx&&doneCount(t)<3)||group().find(t=>doneCount(t)<3)||last)
 const zh=l.lang==='zh',other=state.current[zh?'en':'zh'],second=findLesson(other)
 const today=new Date(),hour=today.getHours(),n=dueCards().length
 const duration=zh?10:state.time,ongoing=!!recordOf(l).started,complete=doneCount(l)===3
 const call=resume(l)
 const action=complete?'Xem kết quả':ongoing?'Học tiếp':'Bắt đầu học'
 const introText=l.desc
 const vocab=(n?dueCards():cardList(false))[0]
 const note=n?'Thử tự nhớ trước khi mở gợi ý. Lần ôn kế tiếp phụ thuộc vào câu trả lời đầu tiên.':vocab?'Chưa đến hạn ôn. Bạn vẫn có thể luyện thêm mà không đổi lịch.':zh?'Thử ghép chữ Hán với nghĩa trước khi mở pinyin.':l.idx===0?'Bạn còn nhớ cách dùng <b class="silver">“how about”</b> và <b class="silver">“make it”</b> khi đổi lịch không?':'Thử dùng <b class="silver">“'+l.cards[0][0]+'”</b> và <b class="silver">“'+l.cards[1][0]+'”</b> trong ngữ cảnh mới.'
 const short=!zh&&duration===10
 const heroTitle=complete?'Đã xong bài '+two(l.idx+1):langs[l.lang]+' &nbsp; / &nbsp; Bài '+two(l.idx+1)
 main.innerHTML=`<div class="homehead between"><h1>Chào buổi ${hour<12?'sáng':hour<18?'chiều':'tối'}, ${esc(state.name)}<span class="gold">.</span></h1>
 ${plain('settings',i('CalendarDays',19)+'<span>'+(['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'][today.getDay()])+', '+stamp(dateKey())+'</span><span class="divider"></span>'+i('Clock3',18)+duration+' phút '+i('Pencil',15,'purple'),'muted dates')}</div>
 <div class="dashboard"><div class="course"><section class="hero panel">${art(l.art)}<div class="copy"><div class="row g12 mb20">${tag(i('ChartNoAxesColumnIncreasing',16)+difficulty(l),'g')}<span class="kicker silver">${heroTitle}</span></div>
 <h2 class="serif mb12 ${l.title.length>20?'longtitle':''}" lang="${l.lang}">${l.title}</h2><p>${introText}</p><div class="row g20 buttons">${link(call,action+i('ArrowRight',20),'cta btn lg')}<div class="row sm g8 silver">${i('Clock3',17)}${duration} phút</div></div></div></section>
 <div class="studyLinks">${zh?link('hsk',i('PencilLine',21,'gold')+'<span><b>Luyện chữ HSK 1–3</b><small>Viết nét · Bộ thủ · Ghép câu</small></span>'+i('ChevronRight',18,'muted')):link('reading',i('BookOpen',21,'gold')+'<span><b>Đọc hiểu</b><small>'+texts.filter(t=>recordOf(t).readDone).length+' / '+texts.length+' bài đã đọc</small></span>'+i('ChevronRight',18,'muted'))}${link('vocab',i('Boxes',21,'purple')+'<span><b>Từ vựng</b><small>Flashcard theo ngữ cảnh</small></span>'+i('ChevronRight',18,'muted'))}</div>
 <div class="between listTitle"><h2>${short?'Buổi học ngắn':'Ba thử thách hôm nay'}</h2>${zh?plain('togglePin',i('Languages',16)+(state.pinyin?'Ẩn':'Hiện')+' pinyin','sm muted'):plain('level',i('SlidersHorizontal',17)+'Đổi độ khó','muted sm')}</div>
 <div class="panel stepList">${[0,1,2].map(j=>stageRow(l,j)).join('')}</div>${short||(!zh&&duration===40)?'<p class="mt16 sm">'+(short?'Chọn một thử thách trong 10 phút. Các phần khác vẫn có thể học tiếp vào buổi sau.':'Sau 25 phút học chính, dành 6 phút đọc mở rộng, 4 phút nghe nhại và 5 phút ôn thẻ.')+'</p>':''}
 </div><aside class="col homeSide">${weekCard()}<section class="panel pad review"><div class="row g12 mb16">${i('Layers3',22,'purple')}<h3>Ôn cách quãng</h3></div><div class="row g10 mb8"><span class="serif" style="font-size:34px">${n||cardList(false).length||4} ${zh?'thẻ chữ':'cụm từ'}</span>${tag(n?'Đến hạn':vocab?'Trong lịch':'Học thử')}</div><p class="sm">${note}</p>${plain(vocab?'reviewStart':'pack:'+l.id,(n?'Ôn ngay':vocab?'Luyện thêm':'Thử trong 3 phút')+i('ArrowRight',17),'purple bold mt20')}</section>
 ${link(resume(second),art(second.art)+`<div class="rel pad"><div class="kicker gold mb8">${langs[second.lang]}</div><h2 lang="${second.lang}">${second.title}</h2><div class="row sm g6 mt16">${recordOf(second).started?'Quay lại':'Học thử'} ${zh?state.time:'10'} phút ${i('ArrowRight',16)}</div></div>`,'panel minitea')}</aside></div>`
}
actions.level=()=>openModal('Chọn mức thử thách',`<div class="col g16">${['B1+','B2'].map((v,j)=>plain('levelTo:'+v,`<div><h3 class="purple mb8">${v} &nbsp; ${j?'Thử sức':'Nâng cao'}</h3><p class="sm">${j?'Tự nhớ trước khi xem lựa chọn. Nghe ở tốc độ 1,1×, nói 60–90 giây, viết 120–160 từ và giải thích một phương án khác.':'Nghe ở tốc độ tự nhiên, suy luận qua 4 câu hỏi, chép chính tả, nói 45–60 giây và viết 80–100 từ.'}</p></div>${i(state.level===v?'CircleCheck':'Circle',22,'purple')}`,'opt '+(state.level===v?'on':''))).join('')}<p class="sm">Cùng chủ đề và bản thu, khác yêu cầu luyện tập. Đây là mức luyện, không phải chứng chỉ CEFR.</p>${link('placement',i('Target',19)+(state.placement?'Làm lại bài đầu vào':'Kiểm tra đầu vào')+' · 5 phút '+i('ArrowRight',17),'row purple g10 bold')}</div>`)
actions.levelTo=v=>{state.level=v;save();closeModal();home()}
function library(){
 view.filter='all'
 view.topic=''
 view.term=''
 view.skill=''
 const options=state.lang==='en'?['Nghe · 7 phút','Nói · 8 phút','Viết · 10 phút','Đọc · 6 phút']:['Đọc · 4 phút','Nhận chữ · 3 phút','Ghép câu · 3 phút']
 main.innerHTML=`<div class="pageTitle between"><h1>Thư viện</h1>${tag(langs[state.lang]+' · '+group().length+' bài')}</div><div class="filters between g16"><div class="row g8 chips">${[['all','Tất cả'],['saved','Đã lưu'],['active','Đang học'],['done','Hoàn thành']].map(([k,t])=>btn('filter:'+k,t,'compact '+(k==='all'?'selected':''))).join('')}</div><div class="row g12 searchgroup"><select id="skill" aria-label="Kỹ năng và thời lượng"><option value="">Mọi kỹ năng</option>${options.map((v,k)=>'<option value="'+k+'">'+v+'</option>').join('')}</select><select id="topic" aria-label="Chọn chủ đề"><option value="">Mọi chủ đề</option>${[...new Set(group().map(l=>l.topic))].map(t=>'<option>'+t+'</option>').join('')}</select><label class="search row g10">${i('Search',17,'muted')}<input type="search" id="search" placeholder="Tìm bài học…" aria-label="Tìm bài"></label></div></div><div id="list" class="library"></div>`
 $('#skill').onchange=e=>{view.skill=e.target.value;libraryList()}
 $('#topic').onchange=e=>{view.topic=e.target.value;libraryList()}
 $('#search').oninput=e=>{view.term=e.target.value;libraryList()}
 libraryList()
}
function libraryList(){
 const matches=group().filter(l=>(!view.topic||view.topic===l.topic)&&normalize([l.title,l.desc,l.topic,l.speaker,readingTexts[l.id]?.title,...(l.words||[]).flat(),...l.cards.flat()].join(' ')).includes(normalize(view.term))&&({all:true,active:recordOf(l).started&&doneCount(l)<3,saved:saved(l),done:doneCount(l)===3}[view.filter]))
 $('#list').innerHTML=matches.map(l=>`<article class="panel tile"><div class="rel cover">${art(l.art,'shadow')}${tag('Bài '+two(l.idx+1),'g')}${ib('bookmark:'+l.id,'Bookmark',saved(l)?'Bỏ dấu lưu':'Lưu bài',saved(l)?'gold marked':'')}</div><div class="pad col grow"><div class="between mb12 tiny purple"><span>${l.topic}</span><span>${doneCount(l)}/3 phần</span></div><h2 class="mb8">${l.title}</h2><p class="sm mb20">${l.desc}</p><div class="between wrap g10 auto">${link(view.skill===''?resume(l):view.skill==='3'?'read/'+l.id:lessonUrl(l,view.skill),(view.skill!==''?(view.skill==='3'?'Đọc mở rộng':parts(l)[view.skill]):doneCount(l)===3?'Xem kết quả':recordOf(l).started?'Học tiếp':'Vào bài')+i('ArrowRight',18),'purple bold row g8 stretch')}${l.lang==='en'&&view.skill===''?'<div class="otherRead">'+readLink(l)+'</div>':''}</div></div></article>`).join('')||`<div class="panel pad empty"><h3>Chưa có bài phù hợp</h3><p class="mb16">Thử tìm theo chủ đề hoặc dùng biểu tượng đánh dấu để lưu bài.</p>${btn('resetLibrary','Xem tất cả')}</div>`
}
actions.filter=k=>{view.filter=k;$$('.chips button').forEach(b=>b.classList.toggle('selected',b.dataset.do==='filter:'+k));libraryList()}
actions.resetLibrary=library
function progress(){
 const rs=group().map(recordOf)
 const answers=rs.flatMap(r=>Object.values(r.answers))
 const first=answers.filter(a=>a.right&&!a.help).length
 const tests=cardList(false).filter(c=>c.stat.tested)
 const metrics=[['CircleCheck','Bài hoàn thành',rs.filter(r=>r.finished).length+' / '+rs.length],['Target','Tự đúng lần đầu',answers.length?first+' / '+answers.length:'Chưa thử'],['Layers3','Thẻ trong lịch',cardList(false).length],['History','Tự nhớ sau 7 ngày',tests.length?tests.filter(c=>c.stat.pass).length+' / '+tests.length:'Chưa thử']]
 main.innerHTML=`<div class="pageTitle between"><h1>Tiến bộ</h1>${tag(langs[state.lang])}</div><div class="metrics">${metrics.map(([ic,t,n])=>`<div class="panel pad"><div class="row g10 silver sm">${i(ic,20,'purple')}${t}</div><h2 class="mt16">${n}</h2></div>`).join('')}</div>
 <div class="dashboard mt24"><section class="panel pad"><h2 class="mb12">Theo từng bài</h2>${studyStats()}${group().map(l=>link(resume(l),`<div class="rel thumb">${art(l.art)}</div><div class="grow"><h3>${l.title}</h3><p>${parts(l).map((t,k)=>recordOf(l).done[k]?'✓ '+t:t).join(' · ')}</p></div><span class="muted sm">${doneCount(l)} / 3</span>${i('ChevronRight',18,'muted')}`,'stepRow')).join('')}</section>
 <aside class="col g20">${weekCard()}<div class="panel pad"><h3 class="mb12">Cách đọc kết quả</h3><p class="sm">Điểm lần đầu tính trên các câu đã kiểm tra, kể cả câu dùng gợi ý. Các bài tự đánh giá được ghi riêng. Một ngày có trả lời hoặc hoàn thành phần học sẽ được tính vào mục tiêu.</p><div class="line mt20 mb20"></div><p class="sm">${answers.filter(a=>a.help).length} lượt có gợi ý. ${state.lang==='en'?rs.filter(r=>r.done[1]).length+' lượt tự đánh giá nói. '+rs.filter(r=>r.done[2]).length+' lượt tự đánh giá viết.':''}</p>
 ${state.lang==='en'?'<div class="line mt20 mb20"></div>'+link('placement',i('Target',17)+(state.placement?'Đầu vào · '+state.placement.score+'/4 · Làm lại':'Kiểm tra đầu vào · 5 phút'),'purple sm row g8'):''}
 ${plain('settings',i('Settings',17)+'Cài đặt và sao lưu','purple mt20')}</div></aside></div>`
}
