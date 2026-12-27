// All dates in the schedule refer to civil days in the learner's device timezone.
const dateKey=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
function addDays(key,n) {
 const date=new Date(key+'T12:00:00')
 date.setDate(date.getDate()+n)
 return dateKey(date)
}
function nextReview(state,outcome,day) {
 const prior=state||{step:0,due:day}
 if(prior.due>day || prior.last===day || outcome==='skip')return prior
 const step=outcome==='again'?0:outcome==='hint'?prior.step:Math.min(4,prior.step+1)
 return {step,last:day,due:addDays(day,outcome==='right'?[1,1,3,7,14][step]:1),outcome}
}
function weekData(days,now=new Date()){
 const today=dateKey(now),monday=addDays(today,-((now.getDay()+6)%7))
 const week=Array.from({length:7},(_,i)=>addDays(monday,i))
 let streak=0,d=days[today]?today:addDays(today,-1)
 while(days[d]){streak++;d=addDays(d,-1)}
 return {week,streak,count:week.filter(d=>days[d]).length}
}
const normalize=t=>t.trim().toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/\p{M}/gu,'').replace(/[’']/g,'').replace(/[^\p{L}\d]+/gu,' ').trim()
const wordCount=t=>(t.match(/[a-zA-ZÀ-ž]+(?:[’'-][a-zA-ZÀ-ž]+)*|\d+(?:[:.]\d+)*/g)||[]).length
// Show only explicit, local rule matches. Open-ended tasks are always self-assessed.
const rules=[
 [/\bsuggest(?:ed)? to (meet|go|start|visit|book|ask|try|send|change|work|use|make|come|choose|have|join)\b/i,'Cấu trúc động từ','Sau “suggest”, dùng V-ing hoặc một mệnh đề, chẳng hạn “I suggest we meet”.',m=>m[0].split(' ')[0]+' '+({go:'going',use:'using',change:'changing',make:'making',come:'coming',choose:'choosing',have:'having'}[m[1].toLowerCase()]||m[1]+'ing')],
 [/\bbring your laptop[.!]/i,'Giọng điệu','Câu mệnh lệnh có thể hơi trực tiếp khi nhờ bạn bè. Thử chuyển thành câu hỏi lịch sự.',()=> 'Could you bring your laptop?'],
 [/\bI am agree\b/i,'Cách dùng “agree”','“Agree” đã là động từ. Bỏ “am” trong cụm này.',()=> 'I agree'],
 [/\blooking forward to (hear|see|meet|receive|work|join|visit|discuss|speak)\b/i,'Giới từ “to”','Trong cụm “look forward to”, dùng danh từ hoặc động từ đuôi -ing sau “to”.',m=>'looking forward to '+m[1].replace(/ve$/i,'v')+'ing'],
 [/\bdiscuss(?:ed)? about\b/i,'Ngoại động từ','“Discuss” nhận trực tiếp chủ đề được bàn tới.',m=>m[0].split(' ')[0]],
 [/\bwould like (meet|go|book|ask|offer|change|return|try|buy|see)\b/i,'Động từ nguyên mẫu','Thêm “to” trước động từ theo sau “would like”.',m=>'would like to '+m[1]],
 [/\b(in|at) (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/i,'Giới từ chỉ ngày','Dùng “on” với các ngày trong tuần.',m=>'on '+m[2]],
 [/\b(she|he|it) don['’]t\b/i,'Sự hòa hợp chủ ngữ','Với ngôi thứ ba số ít, dùng “doesn’t”.',m=>m[1]+' doesn’t'],
 [/\bI look forward to hear\b/i,'Cụm kết thư','“To” là giới từ trong cụm này.',()=> 'I look forward to hearing'],
 [/\b(an information|informations|an advice|advices)\b/i,'Danh từ không đếm được','Dùng “some” hoặc “a piece of” khi nói về thông tin hay lời khuyên.',m=>'some '+(m[0].toLowerCase().includes('advice')?'advice':'information')],
 [/\b([a-z]+)\s+\1\b/i,'Kiểm tra lặp từ','Hãy xem hai từ liền nhau có cần thiết không.',m=>m[1]]]
function analyze(text,lesson) {
 const issues=[]
 for(const [regex,label,detail,fix] of rules){
  const match=text.match(regex)
  if(match&&!issues.some(it=>it.end>match.index&&it.index<match.index+match[0].length))
   issues.push({index:match.index,end:match.index+match[0].length,old:match[0],label,detail,suggestion:fix(match)})
 }
 return {words:wordCount(text),topics:lesson.checks.map(([name,pattern])=>({name,found:new RegExp(pattern,'i').test(text)})),issues:issues.sort((a,b)=>a.index-b.index)}
}
const defaultState=()=>({version:1,placement:null,lang:'en',name:'bạn',hsk:{level:1,written:{},answers:{},stars:[],last:{}},level:'B1+',goal:5,time:25,pinyin:true,showMeanings:true,bookmarks:[],stars:[],examples:{},current:{en:'en1',zh:'zh1'},records:{},schedule:{},days:{en:{},zh:{}}})
const defaultRecord=()=>({stage:0,done:[false,false,false],answers:{},cursor:[0,0,0],draft:'',previous:'',rubric:[],started:'',finished:'',mode:'',dictation:'',dictHelp:false,typedOK:false,writingWords:0,notes:'',writeChecks:[],response:'',readAnswers:[],readChoices:[],readDone:false,readingAgain:false,flagged:[]})
function restore(data){
 if(!data||data.version!==1||[data.records,data.schedule,data.days?.en,data.days?.zh].some(v=>!v||typeof v!=='object'||Array.isArray(v)))throw Error('Sai định dạng dữ liệu')
 // Reconstruct from known keys, bound strings and never treat imported data as HTML.
 const result=defaultState(),number=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max?n:0
 const str=(v,limit=3500)=>typeof v==='string'?v.slice(0,limit):''
 const day=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&dateKey(new Date(v+'T12:00:00'))===v?v:''
 const list=(arr,max)=>Array.isArray(arr)?arr.slice(0,max).map(x=>!!x):[]
 for(const [key,values] of Object.entries({lang:['en','zh'],level:['B1+','B2'],time:[10,25,40],goal:[1,2,3,4,5,6,7],pinyin:[false,true],showMeanings:[false,true]})){
  if(values.includes(data[key])) result[key]=data[key]
 }
 if(data.hsk&&typeof hanziIndex!=='undefined'){
  const h=data.hsk,out=result.hsk
  if([1,2,3].includes(h.level))out.level=h.level
  for(const c of new Set([...Object.keys(hanziIndex),...Object.keys(typeof hskParts==="undefined"?{}:hskParts)])){
   const w=h.written?.[c]
   if(w&&number(w.count,100000))out.written[c]={count:w.count,clean:number(w.clean,100000),last:day(w.last),free:!!w.free}
   if(Array.isArray(h.stars)&&h.stars.includes(c))out.stars.push(c)
  }
  for(const level of [1,2,3]){
   if(hanziIndex[h.last?.[level]]?.level===level)out.last[level]=h.last[level]
  }
  for(const [key,val] of Object.entries(h.answers||{}).slice(0,3000)){
   if(/^(?:[1-3]-[0-9]-[0-9]-[0-9]|[a-z]-[一-龥])$/.test(key)&&number(val?.tries,100000))out.answers[key]={tries:val.tries,hits:number(val.hits,val.tries),right:!!val.right}
  }
 }
 result.name=str(data.name,24).trim()||'bạn'
 const diagnostic=data.placement
 if(diagnostic&&day(diagnostic.date))result.placement={score:number(diagnostic.score,4),date:day(diagnostic.date),reply:['both','practice'].includes(diagnostic.reply)?diagnostic.reply:'skip'}
 for(const l of [...lessons,...features]){
  if(lessons.includes(l)&&data.current?.[l.lang]===l.id)result.current[l.lang]=l.id
  if(Array.isArray(data.bookmarks)&&data.bookmarks.includes(l.id))result.bookmarks.push(l.id)
  const saved=data.records[l.id]
  if(saved){
   const r=defaultRecord()
   for(const k of ['draft','previous','notes','dictation'])r[k]=str(saved[k])
   for(const k of ['started','finished'])r[k]=day(saved[k])
   for(const k of ['typedOK','dictHelp'])r[k]=!!saved[k]
   r.readDone=!!saved.readDone
   const total=findText(l.id)?.questions.length||0
   r.readAnswers=list(saved.readAnswers,total)
   if(Array.isArray(saved.readChoices)){
    for(const choice of saved.readChoices.slice(0,r.readAnswers.length)){
     if(!Number.isInteger(choice)||choice<0||choice>2)break
     r.readChoices.push(choice)
    }
   }
   r.readingAgain=!!saved.readingAgain&&r.readDone
   r.response=str(saved.response,900)
   r.flagged=list(saved.flagged,4)
   r.stage=number(saved.stage,2)
   r.writingWords=number(saved.writingWords,3500)
   r.mode=['record','self','write'].includes(saved.mode)?saved.mode:''
   r.rubric=list(saved.rubric,4)
   r.writeChecks=list(saved.writeChecks,4)
   for(let j=0;j<3;j++){
    r.done[j]=!!saved.done?.[j]
    r.cursor[j]=number(saved.cursor?.[j],l.lang==='en'?4:2)
    for(let q=0;q<5;q++){
     const k=j+'-'+q,a=saved.answers?.[k]
     if(a)r.answers[k]={right:!!a.right,help:!!a.help,choice:number(a.choice,8),date:day(a.date)}
    }
   }
   result.records[l.id]=r
  }
 }
 for(const {id} of wordBank){
   if(Array.isArray(data.stars)&&data.stars.includes(id))result.stars.push(id)
   const example=str(data.examples?.[id],500)
   if(example)result.examples[id]=example
   const v=data.schedule[id]
   if(v&&day(v.due))result.schedule[id]={step:number(v.step,4),due:day(v.due),last:day(v.last),outcome:['hint','again','right'].includes(v.outcome)?v.outcome:'',probe:day(v.probe),tested:day(v.tested),pass:!!v.pass}
 }
 for(const lang of ['en','zh']) for(const [key,n] of Object.entries(data.days[lang]||{}))if(day(key)&&number(n,10000))result.days[lang][key]=n
 return result
}

