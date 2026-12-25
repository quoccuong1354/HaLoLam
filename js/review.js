
function cards(){
 return group().flatMap(l=>l.cards.map(([word,meaning,one,two,test],i)=>{
 const id=l.id+'-'+i,stat=state.schedule[id]
 const probe=!!(stat?.probe&&stat.probe<=dateKey()&&!stat.tested)
 return {l,id,word,meaning,one,two,test,stat,probe,practice:!!(stat&&stat.due>dateKey()&&!probe)}
 }))
}
const due=()=>cards().filter(c=>c.stat&&!c.practice).sort((a,b)=>Number(b.probe)-Number(a.probe)||a.stat.due.localeCompare(b.stat.due))
function reviewPage(){
 const ready=due(),list=cards(),n=list.filter(c=>c.stat).length
 const flagged=zh()?'':group().map(l=>l.q.map(([prompt],i)=>get(l).flagged[i]?`<div class="between wrap mt"><div class="grow">${link(url(l,0)+'/'+i,prompt,'mutedlink')}</div>${txt('unflag:'+l.id+'-'+i,'Bỏ lưu')}</div>`:'').join('')).join('')
 root.innerHTML=heading('Ôn tập',tag(language()))+`<section class="panel padded stats"><div class="caps gold mb">Ôn cách quãng · ${n} / ${list.length} thẻ trong lịch</div>
 <h2 class="serif">${ready.length?ready.length+' thẻ đến hạn':n?'Đã ôn xong hôm nay':'Bắt đầu với 4 thẻ'}</h2>
 <p class="mb">${ready.some(c=>c.probe)?'Tự nhớ trong ngữ cảnh mới sau một tuần.':n&&!ready.length?'Luyện thêm không đổi ngày ôn.':'Thử điền từ trước khi xem gợi ý.'}</p><div class="flex wrap g">${link('review/start',ready.length?'Ôn ngay':n?'Luyện thêm':'Học thử','btn cta')}${txt('explain','Cách tính lịch')}</div></section>
 ${flagged?'<section class="panel padded mt"><h3>Câu nghe đã lưu</h3>'+flagged+'</section>':''}
 <h2 class="mt mb">Bộ thẻ theo bài</h2><div class="pair">${group().map(l=>{
 const items=list.filter(c=>c.l===l)
 return `<section class="panel padded"><div class="between wrap mb"><h3>${l.title}</h3>${link('review/'+l.id,'Ôn bộ này','btn')}</div><details><summary>Lịch và từ vựng</summary>${items.map(c=>`<div class="between mt small"><div class="grow"><b class="purple">${c.word}</b> · ${c.meaning}</div><small>${!c.stat?'Mới':!c.practice?'Đến hạn':'Bậc '+c.stat.step+' · '+stamp([c.stat.due,!c.stat.tested&&c.stat.probe||c.stat.due].sort()[0])}</small></div>`).join('')}</details></section>`
 }).join('')}</div>`
}
function begin(id){
 const all=cards(),learned=all.filter(c=>c.stat)
 view.deck=id?all.filter(c=>c.l.id===id):due().length?due().slice(0,8):learned.length?shuffle(learned).slice(0,8):all.slice(0,4)
 view.total=view.deck.length;view.score=0;view.used=0;view.n=0
 card()
}
function card(){
 view.hint=view.checked=false
 const c=view.deck[view.n]
 if(!c){
 root.innerHTML=`<div class="focus panel padded column"><h1>Hoàn tất lượt ôn</h1><h3 class="gold">Tự nhớ đúng ${view.score} / ${view.total} thẻ ngay lần đầu.</h3><p>${view.used} thẻ dùng gợi ý.</p><div class="flex wrap">${due().length?btn('more','Ôn tiếp','cta'):''}${link('review','Lịch ôn','btn')}${link('home','Hôm nay','btn')}</div></div>`;header();return}
 view.options=shuffle(c.l.cards.map(x=>x[0]));view.sentence=c.probe?c.test:c.practice||c.retry?c.two:c.one
 root.innerHTML=`<div class="between crumb">${link('review',icon('back')+'Dừng ôn','mutedlink')}${tag(c.probe?'Kiểm tra sau 7 ngày':c.retry?'Thử lại':c.practice?'Luyện thêm':c.stat?'Thẻ đến hạn':'Thẻ mới')}</div>
 <section class="panel padded focus column"><div class="between"><span class="caps gold">Bài ${two(c.l.idx+1)}</span><small>${view.n+1} / ${view.deck.length}</small></div>
 <h2 class="question center" lang="${zh()?'zh-Hans':'en'}">${view.sentence.replace('___','<span class="purple">_____</span>')}</h2>
 <p class="center">${zh()?'Chọn từ mang nghĩa “'+c.meaning+'”.':'Điền cụm từ trong bài phù hợp với ngữ cảnh.'}</p>
 ${zh()?'<div class="flex wrap center">'+view.options.map((v,i)=>btn('pick:'+i,v,'han')).join('')+'</div>':'<form id="recall" class="flex wrap formbar"><input class="grow" aria-label="Câu trả lời" id="answer" maxlength="90" spellcheck="false" autocomplete="off" placeholder="Your answer…"><button class="cta">Kiểm tra</button></form>'}
 <div id="evaluation" role="status">${txt('hint','Gợi ý')}</div></section>`
 if(!zh()){$('#recall').onsubmit=e=>{e.preventDefault();grade($('#answer').value)};$('#answer').focus({preventScroll:true})}
}
function grade(value){
 if(view.checked)return
 if(!normalize(value))return notice('Hãy điền câu trả lời trước.')
 view.checked=true
 const c=view.deck[view.n],ok=normalize(value)===normalize(c.word),out=!ok?'again':view.hint?'hint':'right',today=dateKey()
 if(!c.retry){
 view.score+=Number(out==='right');view.used+=Number(view.hint)
 if(!c.practice){
 const stat={...nextReview(state.schedule[c.id],out,today)}
 if(c.probe){stat.tested=today;stat.pass=out==='right'}
 state.schedule[c.id]=stat
 }
 if(!ok)view.deck.splice(view.n+3,0,{...c,retry:true,probe:false})
 }
 activity()
 $$('.focus form input,.focus form button,.focus .han').forEach(b=>b.disabled=true)
 const st=state.schedule[c.id],d=st?.probe&&!st.tested&&st.probe<st.due?st.probe:st?.due
 $('#evaluation').innerHTML=`<div class="note mb"><b class="gold">${ok?view.hint?'Đúng với gợi ý':'Chính xác!':'Đáp án gợi ý'}</b><h3>${c.word} · ${c.meaning}</h3><p>${view.sentence.replace('___',c.word)}</p><small>${c.practice||c.retry?'Giữ nguyên lịch ôn':'Ôn lại ngày '+stamp(d)}</small></div>${cta('cardNext',view.n===view.deck.length-1?'Xem kết quả':'Thẻ tiếp')}`
}
Object.assign(actions,{
 hint:()=>{view.hint=true;const c=view.deck[view.n];$('#evaluation').textContent=zh()?c.one.replace('___',c.word):c.meaning+' · '+c.word.split(' ').map(w=>w[0]+'…').join(' ')},
 pick:n=>grade(view.options[n]),cardNext:()=>{view.n++;card()},more:()=>go('review/start'),
 unflag:key=>{const [id,j]=key.split('-');state.records[id].flagged[j]=false;save();reviewPage()},
 explain:()=>dialog('Lịch ôn',`<p>Tự nhớ đúng thì tăng một bậc, hẹn lần lượt sau 1, 3, 7 và 14 ngày. Dùng gợi ý thì giữ bậc và hẹn ngày mai. Nếu quên, thẻ về bậc 0, xuất hiện lại trong phiên và được hẹn ngày mai.</p><p class="mt">Sau một tuần có câu kiểm tra trong ngữ cảnh mới. Câu trả lời đối chiếu theo cụm từ của bài, nên cách diễn đạt khác có thể không khớp.</p>`)
})

