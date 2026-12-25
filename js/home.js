
function week(){
 const days=state.days[state.lang],today=dateKey(),mon=addDays(today,-((new Date().getDay()+6)%7)),dates=Array.from({length:7},(_,k)=>addDays(mon,k))
 let n=dates.filter(d=>days[d]).length,ratio=Math.min(100,Math.round(n*100/state.goal)),streak=0,d=days[today]?today:addDays(today,-1)
 while(days[d]){streak++;d=addDays(d,-1)}
 return `<section class="panel padded week"><div class="between mb wrap"><h3>Mục tiêu tuần</h3><small class="gold">✦ ${streak?streak+' ngày liên tiếp':'Bắt đầu hôm nay'}</small></div><div class="between">${dates.map((d,k)=>`<div class="day ${today===d?'today':''} ${days[d]?'learn':''}">${k===6?'CN':'T'+(k+2)}<b>${days[d]?'✓':today===d?'★':''}</b></div>`).join('')}</div><div class="track"><div style="width:${ratio}%"></div></div><div class="between small"><span><b class="gold">${n} / ${state.goal}</b> ngày đã học</span><b class="gold">${ratio}%</b></div></section>`
}
function home(){
 const last=find(state.current[state.lang]),l=done(last)<3?last:group().find(t=>t.idx>last.idx&&done(t)<3)||group().find(t=>done(t)<3)||last
 const other=find(state.current[zh()?'en':'zh']),t=new Date(),hour=t.getHours(),duration=zh()?10:state.time,n=due().length,m=cards().filter(c=>c.stat).length
 const info=zh()?['Đọc từng vai và thử tắt pinyin.','Nhận ra chữ khi không có phiên âm.','Chọn từ theo đúng thứ tự.']:l.idx===0?['Phân biệt lời gợi ý với lịch hẹn đã chốt.','Đề xuất phương án khác và xác nhận giờ.','Chốt giờ, địa điểm và phân công công việc.']:['Tìm manh mối và chép lại một câu.','Nói theo tình huống, nghe lại và tự sửa.','Viết, đối chiếu yêu cầu và sửa bản nháp.']
 root.innerHTML=heading('Chào buổi '+(hour<12?'sáng':hour<18?'chiều':'tối')+', '+esc(state.name)+'<span class="gold">.</span>',btn('profile',icon('calendar',17)+['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'][t.getDay()]+', '+stamp(dateKey())+'　'+icon('clock',17)+duration+' phút '+icon('pen',15),'txt mutedlink'))+`
 <div class="grid"><div><section class="hero panel">${art(l)}<div class="front"><div class="flex">${tag(zh()?'Nhập môn':state.level,'yellow')}<span class="caps">${language()}　/　Bài ${two(l.idx+1)}</span></div><h2 class="serif">${l.title}</h2><p>${l.desc}</p><div class="flex g actions">${link(resume(l),(done(l)===3?'Xem kết quả':get(l).started?'Học tiếp':'Bắt đầu học')+icon('next'),'btn cta')}<span class="flex small">${icon('clock',17)}${duration} phút</span></div></div></section>
 <div class="between subheading"><h2>${!zh()&&duration===10?'Chọn một kỹ năng':'Ba thử thách hôm nay'}</h2>${zh()?txt('pinyin',state.pinyin?'Ẩn pinyin':'Hiện pinyin'):txt('level',icon('tune',16)+'Đổi độ khó')}</div>
 <section class="panel steps">${[0,1,2].map(j=>link(url(l,j),`<div class="badge b${j}">${icon(get(l).done[j]?'check':(zh()?['book','languages','review']:['hear','mic','mail'])[j],24)}</div><div class="grow"><h3>${!zh()&&j===2?'Viết email':titles(l)[j]}</h3><p class="desc">${info[j]}</p></div><span class="muted small">${get(l).done[j]?'Đã xong':(zh()?[4,3,3]:[7,8,10])[j]+' phút'}</span>${icon('right',17)}`,'step')).join('')}</section>
 ${!zh()?'<div class="between wrap mt small">'+link('read/'+l.id,icon('book',17)+'Đọc mở rộng · 6 phút','purple')+link('placement','Kiểm tra đầu vào · 5 phút','mutedlink')+'</div>':''}
 ${!zh()&&duration===40?'<p class="small mt">Dành thêm 6 phút đọc, 4 phút nghe nhại và 5 phút ôn thẻ.</p>':''}
 </div><aside class="column aside">${week()}
 <section class="panel padded stats"><h3 class="flex mb">${icon('review')}Ôn cách quãng</h3><div class="flex wrap"><h2 class="serif">${n||m||4} ${zh()?'thẻ chữ':'cụm từ'}</h2>${tag(n?'Đến hạn':m?'Trong lịch':'Học thử')}</div>
 <p class="small mb">${n?'Thử tự nhớ trước khi mở gợi ý. Câu trả lời đầu tiên quyết định lịch ôn.':m?'Hôm nay đã ôn xong. Bạn có thể luyện thêm mà vẫn giữ lịch cũ.':zh()?'Ghép chữ Hán với nghĩa mà không nhìn pinyin.':'Bạn còn nhớ cách dùng “'+l.cards[0][0]+'” và “'+l.cards[2][0]+'” trong tình huống này không?'}</p>
 ${link('review/'+(m?'start':l.id),(n?'Ôn ngay':m?'Luyện thêm':'Thử trong 3 phút')+icon('next',17),'purple')}</section>
 ${link(resume(other),art(other)+`<div class="front"><div class="caps gold mb">${zh()?'Tiếng Anh':'Tiếng Trung'}</div><h2>${other.title}</h2><small class="flex mt">${get(other).started?'Quay lại':'Học thử'} ${zh()?state.time:10} phút ${icon('next',15)}</small></div>`,'mini panel')}</aside></div>`
}
function library(){
 const sk=zh()?['Đọc · 4 phút','Nhận chữ · 3 phút','Ghép câu · 3 phút']:['Nghe · 7 phút','Nói · 8 phút','Viết · 10 phút','Đọc · 6 phút']
 root.innerHTML=heading('Thư viện',tag(language()+' · '+group().length+' bài'))+`<div class="flex wrap formbar">
 <select id="status" aria-label="Trạng thái"><option>Tất cả</option><option>Đã lưu</option><option>Đang học</option><option>Hoàn thành</option></select>
 <select id="skill" aria-label="Kỹ năng"><option>Mọi kỹ năng</option>${sk.map(v=>'<option>'+v+'</option>').join('')}</select>
 <select id="topic" aria-label="Chủ đề"><option value="">Mọi chủ đề</option>${[...new Set(group().map(l=>l.topic))].map(v=>'<option>'+v+'</option>').join('')}</select>
 <input id="search" class="grow" type="search" aria-label="Tìm bài" placeholder="Tìm bài học…"></div><div id="list" class="cards mt"></div>`
 for(const el of $$('.formbar>*'))el.oninput=showList
 showList()
}
function showList(){
 const j=$('#skill').selectedIndex-1,k=$('#status').selectedIndex,x=$('#topic').value
 const matches=group().filter(l=>(!x||x===l.topic)&&[true,marked(l),get(l).started&&done(l)<3,done(l)===3][k]&&normalize([l.title,l.topic,l.desc,l.speaker,...(l.words||[]).flat(),...l.cards.flat()].join(' ')).includes(normalize($('#search').value)))
 $('#list').innerHTML=matches.map(l=>{
 const h=j===-1?resume(l):j===3?'read/'+l.id:url(l,j)
 return `<article class="panel tile"><div class="scene">${art(l)}${tag('Bài '+two(l.idx+1),'yellow')}${saveButton(l)}</div><div class="padded"><div class="between tiny purple"><span>${l.topic}</span><span>${done(l)}/3 phần</span></div>${link(h,'<h2>'+l.title+'</h2>')}<p>${l.desc}</p><div class="between wrap small">${link(h,(j===3?'Đọc mở rộng':j>=0?names()[j]:done(l)===3?'Kết quả':get(l).started?'Học tiếp':'Vào bài')+icon('next',17),'purple')}${!zh()&&j===-1?link('read/'+l.id,icon('book',15)+'Đọc · 6 phút','mutedlink'):''}</div></div></article>`
 }).join('')||'<div class="panel padded">Chưa có bài phù hợp.'+txt('clearList','Xem tất cả')+'</div>'
}
actions.clearList=library
function progress(){
 const a=group().flatMap(l=>Object.values(get(l).answers)),tested=cards().filter(c=>c.stat?.tested),read=group().flatMap(l=>get(l).readAnswers)
 const ratio=(arr,test)=>arr.length?arr.filter(test).length+' / '+arr.length:'Chưa thử'
 const metrics=[['Bài hoàn thành',ratio(group(),l=>done(l)===3)],['Tự đúng lần đầu',ratio(a,x=>x.right&&!x.help)],['Thẻ trong lịch',cards().filter(c=>c.stat).length],['Nhớ sau 7 ngày',ratio(tested,c=>c.stat.pass)]]
 root.innerHTML=heading('Tiến bộ',tag(language()))+`<div class="grid"><div class="column"><div class="pair">${metrics.map(([t,v])=>`<div class="panel padded stats"><small>${t}</small><div class="num">${v}</div></div>`).join('')}</div>
 <section class="panel padded"><h2 class="mb">Theo từng bài</h2>${!zh()?'<p class="small">Đọc mở rộng · '+ratio(read,Boolean)+'</p>':''}${group().map(l=>link(resume(l),`<div class="grow"><h3>${l.title}</h3><small>${names().map((t,j)=>(get(l).done[j]?'✓ ':'')+t).join(' · ')}</small></div><small>${done(l)} / 3</small>${icon('right',17)}`,'step')).join('')}</section></div>
 <aside class="column">${week()}<div class="panel padded"><h3 class="mb">Cách đọc kết quả</h3><p class="small">Tính lượt kiểm tra đầu tiên của mỗi câu. Đã có ${a.filter(x=>x.help).length} câu dùng hỗ trợ. Một ngày có trả lời hoặc hoàn thành phần học được tính vào mục tiêu.</p>${!zh()?link('placement',state.placement?'Đầu vào · '+state.placement.score+'/4 · Làm lại':'Kiểm tra đầu vào','purple mt'):''}${txt('profile','Cài đặt và sao lưu')}</div></aside></div>`
}
function result(){
 const l=lesson,a=Object.values(r.answers),next=group().find(t=>t.idx>l.idx&&done(t)<3)||group().find(t=>done(t)<3)
 const score=arr=>arr.filter(Boolean).length+' / '+arr.length
 root.innerHTML=heading(r.finished?'Hoàn thành bài '+two(l.idx+1):'Kết quả từng phần',tag(language()))+`<div class="grid"><section class="panel padded column"><h2>${l.title}</h2><h3 class="gold">Tự đúng lần đầu · ${a.filter(v=>v.right&&!v.help).length} / ${a.length}</h3><p>${a.filter(v=>v.help).length} câu dùng hỗ trợ. Luyện lại vẫn giữ kết quả lần đầu.</p>${zh()?'':'<p>Nói · '+score(r.rubric)+' ý tự chấm<br>Viết · '+r.writingWords+' từ · '+score(r.writeChecks)+' ý tự chấm</p>'}
 ${l.q.map(([q,opts,k,why],i)=>{const v=r.answers['0-'+i];return v&&(!v.right||v.help)?`<div class="note">${q}<p class="purple">${opts[k]}</p><p class="small">${why}</p></div>`:''}).join('')}
 ${r.notes?'<p class="pre">'+esc(r.notes)+'</p>':''}<div class="flex wrap">${link(next?url(next):'library',next?'Học bài '+two(next.idx+1):'Mở thư viện','btn cta')}${link('review/'+l.id,'Ôn 4 thẻ','btn')}</div></section>
 <aside class="panel padded"><h3>Luyện lại</h3>${names().map((v,j)=>link(url(l,j),v+icon('right',17),'step')).join('')}${zh()?'':link('read/'+l.id,'Đọc mở rộng','purple')}</aside></div>`
}

