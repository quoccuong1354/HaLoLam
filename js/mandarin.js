function shuffle(list){
 const values=[...list]
 for(let k=list.length-1;k>0;k--){
 const n=Math.floor(Math.random()*(k+1));[values[k],values[n]]=[values[n],values[k]]
 }
 return values
}
function chinesePage(l){
 view.q=rec(l).cursor[stage]
 main.innerHTML=intro(l,stage)+`<div class="lesson-grid mandarin"><section class="panel zhArt"><div class="rel teaScene">${art(l.art)}</div>
 <div class="pad"><div class="between mb12"><h3>${stage?'Ghi nhớ':'Từ trong bài'}</h3>${stage?plain('wordList','Xem từ gợi ý','purple sm'):'<span class="muted sm">Giản thể</span>'}</div>
 ${!stage?vocabUI(l):''}
 <p class="sm mt16">${l.tip}</p><div class="row g10 wrap mt16 sm purple">${(l.idx?['叫|ASGUGWVZ']:['吗|ASGQ2AZA','呢|ASGMJHZO']).map(v=>'<a target="_blank" rel="noopener noreferrer" href="https://resources.allsetlearning.com/chinese/grammar/'+v.split('|')[1]+'">Ngữ pháp '+v[0]+' ↗</a>').join('')}${link('hsk/learn','Bài HSK')}</div></div></section>
 <section class="panel p32 col" id="zhTask"></section></div>`+foot('Hãy tắt pinyin khi muốn tự kiểm tra mặt chữ.','Lightbulb')
 zhNew()
}
function vocabUI(l){
 return `<div class="row g10 vocab">${l.words.map(([han,py,vi])=>`<div class="word"><div class="han" lang="zh-Hans">${han}</div><div>${state.pinyin?'<div class="pinyin">'+py+'</div>':''}<div class="sm silver">${vi}</div></div></div>`).join('')}</div>`
}
function zhNew(){
 view.choice=null;view.checked=false;view.tiles=[];view.help=false
 if(stage===2){
  const target=lesson.phrases[view.q][1]
  view.pool=shuffle(target)
  if(target.join('')===view.pool.join(''))view.pool.reverse()
 }else if(stage===1){
 const v=lesson.words[view.q]
 const options=shuffle(lesson.words.map(w=>w[0]))
 view.wordQ=['Chọn chữ có nghĩa là “'+v[2]+'”.',options,options.indexOf(v[0]),v[0]+' ('+v[1]+') có nghĩa là “'+v[2]+'”.']
 }
 drawZH()
}
const sw=(k,title,on)=>plain(k,title+'<span class="switch '+(on?'':'off')+'"><i></i></span>','sm silver','role="switch" aria-checked="'+on+'"')
const zhPron={我:'wǒ',你:'nǐ',喝:'hē',水:'shuǐ',茶:'chá',吗:'ma',呢:'ne',叫:'jiào',什么:'shénme',名字:'míngzi',你好:'nǐ hǎo',很:'hěn',高兴:'gāoxìng',认识:'rènshi',林安:'Lín Ān'}
function zhTile(s,py=zhPron[s]){
 return '<span class="hanToken">'+(state.pinyin&&py?'<small class="pinyin">'+esc(py)+'</small>':'')+esc(s)+'</span>'
}
function drawZH(){
 const l=lesson,k=view.q,checked=view.checked
 let content='',valid=false,why='',right=false,advance=checked
 if(stage===0){
 content=`<div class="between g10 mb8 wrap"><h2>Đọc theo vai</h2><div class="row g12">${sw('togglePin','Pinyin',state.pinyin)}${sw('toggleMean','Dịch',state.showMeanings)}</div></div>
 ${l.lines.map(([who,py,han,vi])=>`<div class="ctalk"><span class="char ${who==='B'?'b':''}">${who}</span><div class="grow">${state.pinyin?'<div class="pinyin">'+py+'</div>':''}<div class="han" lang="zh-Hans">${han}</div>${state.showMeanings?'<div class="muted sm">'+vi+'</div>':''}</div></div>`).join('')}`
 }
 if(stage===2){
 const [prompt,answer]=l.phrases[k]
 right=view.tiles.map(n=>view.pool[n]).join('')===answer.join('')
 advance=right&&checked
 valid=view.tiles.length===answer.length
 why=right?'Đúng thứ tự! '+answer.join(''):'Chưa đúng. Chạm vào từ để gỡ, hoặc xếp lại từ đầu.'
 content=`<div class="between"><span class="kicker purple">Xếp từ thành câu</span>${tag((k+1)+' / 3')}</div><div class="mt16">${sw('togglePin','Pinyin',state.pinyin)}</div>
 <h2 class="mt24">${prompt}</h2><p class="mt8 sm">Chọn cả dấu câu. Chạm lần nữa để trả từ về hàng dưới.</p>
 <div class="arranged row wrap g8 mt24 mb20" lang="zh-Hans">${view.tiles.map(n=>btn('tile:'+n,zhTile(view.pool[n]),'han placed')).join('')||'<span class="muted sm">Câu của bạn…</span>'}</div>
 <div class="row wrap g8" lang="zh-Hans">${view.pool.map((s,n)=>btn('tile:'+n,zhTile(s),'han',view.tiles.includes(n)?'disabled':'')).join('')}</div>
 <div class="between mt20">${plain('clearTiles',i('RotateCcw',16)+'Xếp lại','muted sm')}${plain('showOrder','Xem mẫu','purple sm')}</div>`
 }else{
 const [prompt,options,answer,explanation]=stage?view.wordQ:l.questions[k]
 why=explanation;right=view.choice===answer;valid=view.choice!==null
 content+=`<div class="between mt20 g10"><h3>${prompt}</h3><span class="tiny muted nowrap">Câu ${k+1} / 3</span></div>
 ${stage===1?'<p class="mt16 mb16">Thử nhận mặt chữ trước khi mở phiên âm.</p>':''}
 <div class="row g10 mt16 zhChoices">${options.map((v,j)=>btn('zhSelect:'+j,(stage?'':i(view.choice===j?'CircleDot':'Circle',16))+v,'grow '+(stage?'han ':'')+(view.choice===j?'selected ':'')+(checked?(answer===j?'correct':view.choice===j?'wrong':''):''),checked?'disabled':'')).join('')}</div>
 ${stage===1?plain('pinyinHint',view.help?l.words[k][1]:'Xem pinyin','purple mt20'):''}`
 }
 $('#zhTask').innerHTML=content+(checked?`<div class="feedback mt16" role="status"><strong class="${right?'purple':'gold'}">${right?'Chính xác':'Xem lại'}</strong><p class="sm">${why}</p></div>`:'')+`<div class="between btnRow auto">${btn('prevZH',i('ArrowLeft',17)+'Câu trước','clear',k===0?'disabled':'')}${advance?primary('nextZH',k===2?'Hoàn thành':'Câu tiếp'):primary('checkZH','Kiểm tra','Check',!valid)}</div>`
 view.right=right
}
Object.assign(actions,{
 togglePin:()=>{state.pinyin=!state.pinyin;save();if(route==='lesson'){const list=$('.zhArt .vocab'); if(list)list.outerHTML=vocabUI(lesson);drawZH()}else home()},
 toggleMean:()=>{state.showMeanings=!state.showMeanings;view.help||=state.showMeanings;save();drawZH()},
 wordList:()=>{view.help=true;openModal('Từ trong bài',vocabUI(lesson))},
 pinyinHint:()=>{view.help=true;drawZH()},
 tile:index=>{const n=+index;view.checked=false;view.tiles=view.tiles.includes(n)?view.tiles.filter(t=>t!==n):[...view.tiles,n];drawZH()},
 clearTiles:()=>{view.tiles=[];view.checked=false;drawZH()},
 showOrder:()=>{view.help=true;openModal('Một cách ghép',`<div class="han mid" lang="zh-Hans">${lesson.phrases[view.q][1].map(s=>zhTile(s)).join(' ')}</div>`)},
 zhSelect:index=>{view.choice=+index;drawZH()},
 prevZH:()=>{if(view.q){rec(lesson).cursor[stage]=--view.q;save();zhNew()}},
 checkZH:()=>{view.checked=true;trackAnswer(view.q,view.choice??0,view.right,view.help||(!stage&&state.showMeanings));drawZH()},
 nextZH:()=>{if(view.q===2)return completeStage();rec(lesson).cursor[stage]=++view.q;save();zhNew()}
})

