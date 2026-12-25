
function vocab(){
 return `<div class="flex wrap">${lesson.words.map(([w,py,vi])=>`<div class="note grow"><b class="han">${w}</b>${state.pinyin?'<div class="purple">'+py+'</div>':''}<small>${vi}</small></div>`).join('')}</div>`
}
function chinese(){
 view.q=r.cursor[stage]
 root.innerHTML=intro()+`<div class="pair"><section class="panel"><div class="scene">${art(lesson)}<div><h2 class="han">${lesson.title}</h2></div></div><div class="padded"><h3 class="mb">${stage?'Ghi nhớ':'Từ trong bài'}</h3><div id="words">${stage?txt('words','Xem từ gợi ý'):vocab()}</div><p class="mt">${lesson.tip}</p></div></section><section class="panel padded" id="task"></section></div>${foot()}`
 chineseTask()
}
function chineseTask(){
 const l=lesson,n=view.q
 let content='',valid=false,ok=false,explain=''
 if(!stage){
 content=`<div class="between wrap"><h2>Đọc theo vai</h2><div class="flex">${txt('pinyin',state.pinyin?'Ẩn pinyin':'Hiện pinyin')}${txt('meaning',state.showMeanings?'Ẩn dịch':'Hiện dịch')}</div></div>${l.lines.map(([who,py,w,vi])=>`<div class="flex dialogue"><b class="badge b${who==='A'?0:1}">${who}</b><div>${state.pinyin?'<div class="purple">'+py+'</div>':''}<div class="han" lang="zh-Hans">${w}</div>${state.showMeanings?'<small>'+vi+'</small>':''}</div></div>`).join('')}<br>`
 }
 if(stage===2){
 const [prompt,target]=l.phrases[n]
 if(!view.pool){view.pool=shuffle(target);if(view.pool.join('')===target.join(''))view.pool.reverse();view.tiles=[]}
 valid=view.tiles.length===target.length
 ok=view.tiles.map(j=>view.pool[j]).join('')===target.join('')
 explain=ok?'Đúng thứ tự! '+target.join(''):'Chạm vào từ để gỡ và thử xếp lại.'
 content=`<h2>${prompt}</h2><p class="small">Chọn cả dấu câu. Chạm lần nữa để trả từ về hàng dưới.</p>
 <div class="dashed flex wrap mt mb">${view.tiles.map(j=>btn('tile:'+j,view.pool[j],'han active')).join('')||'<small>Câu của bạn…</small>'}</div>
 <div class="flex wrap">${view.pool.map((t,j)=>btn('tile:'+j,t,'han',view.tiles.includes(j)?'disabled':'')).join('')}</div>
 <div class="between mt">${txt('clear','Xếp lại')}${txt('showOrder','Xem mẫu')}</div>${view.checked?'<p class="note mt">'+explain+'</p>':''}`
 }else{
 if(stage===1&&!view.word){
 const [w,py,vi]=l.words[n],opts=shuffle(l.words.map(x=>x[0]))
 view.word=['Chọn chữ mang nghĩa “'+vi+'”.',opts,opts.indexOf(w),w+' ('+py+') · '+vi]
 }
 const q=stage?view.word:l.q[n]
 valid=view.choice!=null;ok=view.choice===q[2]
 content+=options(q,view.choice,view.checked)+(stage?txt('hintPy',view.hint?l.words[n][1]:'Xem pinyin'):'')
 }
 view.right=ok
 $('#task').innerHTML=`<div class="caps purple mb">Câu ${n+1} / 3</div>${content}<div class="between wrap mt">${n?txt('prev','← Câu trước'):'<span></span>'}${view.checked&&(stage!==2||ok)?cta('zhNext',n<2?'Câu tiếp':'Hoàn thành'):cta('zhCheck','Kiểm tra',!valid)}</div>`
}
Object.assign(actions,{
 pinyin:()=>{state.pinyin=!state.pinyin;save();if(route==='home')home();else{if(!stage)$('#words').innerHTML=vocab();chineseTask()}},
 meaning:()=>{state.showMeanings=!state.showMeanings;view.help||=state.showMeanings;save();chineseTask()},
 words:()=>{view.help=true;dialog('Từ trong bài',vocab())},
 hintPy:()=>{view.hint=view.help=true;chineseTask()},
 tile:k=>{const j=+k;view.checked=false;view.tiles=view.tiles.includes(j)?view.tiles.filter(v=>v!==j):[...view.tiles,j];chineseTask()},
 clear:()=>{view.tiles=[];view.checked=false;chineseTask()},
 showOrder:()=>{view.help=true;dialog('Một cách ghép','<div class="han">'+lesson.phrases[view.q][1].join('')+'</div>')},
 zhCheck:()=>{view.checked=true;answer(view.q,view.choice??0,view.right,!!(view.help||(!stage&&state.showMeanings)));chineseTask()},
 zhNext:()=>{if(view.q===2)complete();else newQ(view.q+1)}
})

