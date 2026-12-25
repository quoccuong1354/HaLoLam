
const dateKey=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
function addDays(key,n){const d=new Date(key+'T12:00:00');d.setDate(d.getDate()+n);return dateKey(d)}
const normalize=t=>String(t).trim().toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/\p{M}/gu,'').replace(/[’']/g,'').replace(/[^\p{L}\d]+/gu,' ').trim()
const wc=t=>(t.match(/[a-zA-ZÀ-ž]+(?:[’'-][a-zA-ZÀ-ž]+)*|\d+(?:[:.]\d+)*/g)||[]).length
const fresh=()=>({version:1,name:'Lam',lang:'en',level:'B1+',time:25,goal:5,pinyin:true,showMeanings:true,bookmarks:[],current:{en:'en1',zh:'zh1'},days:{en:{},zh:{}},records:{},schedule:{},placement:null})
const blank=()=>({stage:0,done:[false,false,false],answers:{},cursor:[0,0,0],started:'',finished:'',mode:'',draft:'',previous:'',notes:'',dictation:'',dictHelp:false,typedOK:false,writingWords:0,writeChecks:[],rubric:[],readAnswers:[],response:'',readDone:false,flagged:[]})
function restore(o){
 if(!o||o.version!==1||[o.records,o.schedule,o.days?.en,o.days?.zh].some(v=>!v||typeof v!=='object'||Array.isArray(v)))throw Error('Dữ liệu không đúng định dạng HaLoLam')
 const s=fresh(),str=(t,m=3500)=>typeof t==='string'?t.slice(0,m):'',num=(n,m)=>Number.isInteger(n)&&n>=0&&n<=m?n:0,arr=(a,m)=>Array.isArray(a)?a.slice(0,m).map(Boolean):[]
 const day=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&dateKey(new Date(v+'T12:00:00'))===v?v:''
 for(const [k,a] of Object.entries({lang:['en','zh'],level:['B1+','B2'],goal:[1,2,3,4,5,6,7],time:[10,25,40],pinyin:[true,false],showMeanings:[true,false]}))if(a.includes(o[k]))s[k]=o[k]
 s.name=str(o.name,24).trim()||'Lam'
 if(day(o.placement?.date))s.placement={date:day(o.placement.date),score:num(o.placement.score,4),reply:['both','practice'].includes(o.placement.reply)?o.placement.reply:'skip'}
 for(const l of lessons){
 const id=l.id,a=o.records[id]
 if(o.current?.[l.lang]===id)s.current[l.lang]=id
 if(Array.isArray(o.bookmarks)&&o.bookmarks.includes(id))s.bookmarks.push(id)
 if(a){
 const r=blank()
 for(const k of ['draft','previous','notes','dictation','response'])r[k]=str(a[k])
 for(const k of ['started','finished'])r[k]=day(a[k])
 for(const k of ['readDone','typedOK','dictHelp'])r[k]=!!a[k]
 for(const k of ['readAnswers','writeChecks','rubric','flagged'])r[k]=arr(a[k],k==='readAnswers'?2:4)
 r.stage=num(a.stage,2);r.writingWords=num(a.writingWords,3500);r.mode=a.mode==='record'?'record':a.mode==='self'?'self':''
 for(let j=0;j<3;j++){
 r.done[j]=!!a.done?.[j];r.cursor[j]=num(a.cursor?.[j],l.lang==='en'?4:2)
 for(let k=0;k<5;k++){const i=j+'-'+k,v=a.answers?.[i];if(v)r.answers[i]={right:!!v.right,help:!!v.help,choice:num(v.choice,8),date:day(v.date)}}
 }
 s.records[id]=r
 }
 l.cards.forEach((_,i)=>{const key=id+'-'+i,v=o.schedule[key];if(day(v?.due))s.schedule[key]={step:num(v.step,4),due:day(v.due),probe:day(v.probe),tested:day(v.tested),pass:!!v.pass,last:day(v.last),outcome:['hint','again','right'].includes(v.outcome)?v.outcome:''}})
 }
 for(const lang of ['en','zh'])for(const [d,n] of Object.entries(o.days[lang]))if(day(d)&&num(n,10000))s.days[lang][d]=n
 return s
}
function nextReview(prior,outcome,day){
 const prev=prior||{due:day,step:0,probe:addDays(day,7)}
 if(prev.last===day||prev.due>day||outcome==='skip')return prev
 const step=outcome==='again'?0:outcome==='hint'?prev.step:Math.min(4,prev.step+1)
 return {...prev,last:day,step,outcome,due:addDays(day,outcome==='right'?[1,1,3,7,14][step]:1)}
}
function sample(l,b2){const a=l.sample.split('\n\n');if(b2)a.splice(a.length-1,0,l.extra);return a.join('\n\n')}
function issues(t){
 const rules=[
 [/\bsuggest(ed)? to (meet|start|go|send|ask|work|try|book|visit|join)\b/i,m=>m[0].split(' ')[0]+' '+m[2]+'ing','Dùng V-ing sau suggest hoặc dùng một mệnh đề.'],
 [/\bbring your laptop[.!]/i,()=> 'Could you bring your laptop?','Thử dùng câu hỏi lịch sự để nhờ bạn bè.'],
 [/\bI am agree\b/i,()=> 'I agree','Agree đã là động từ.'],
 [/\b(looking|look) forward to (hear|see|meet|receive|work|join|visit|discuss|speak)\b/i,m=>m[1]+' forward to '+m[2].replace(/ve$/i,'v')+'ing','Sau look forward to dùng danh từ hoặc động từ đuôi -ing.'],
 [/\bdiscuss(ed)? about\b/i,m=>m[0].split(' ')[0],'Discuss nhận trực tiếp chủ đề được bàn tới.'],
 [/\bwould like (meet|go|book|ask|offer|change|return|try|buy|see)\b/i,m=>'would like to '+m[1],'Thêm to trước động từ.'],
 [/\b(in|at) (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/i,m=>'on '+m[2],'Dùng on với ngày trong tuần.'],
 [/\b(she|he|it) don['’]t\b/i,m=>m[1]+' doesn’t','Kiểm tra ngôi thứ ba số ít.'],
 [/\b(an information|informations|an advice|advices)\b/i,m=>'some '+(m[0].toLowerCase().includes('advice')?'advice':'information'),'Danh từ không đếm được.'],
 [/\b([a-z]+)\s+\1\b/i,m=>m[1],'Kiểm tra xem từ có bị lặp thừa không.']]
 return rules.flatMap(([regex,fix,why])=>{const m=t.match(regex);return m?[{index:m.index,old:m[0],fix:fix(m),why}]:[]}).sort((a,b)=>a.index-b.index)
}
const shuffle=arr=>{const a=[...arr];for(let i=a.length-1;i>0;i--){let n=Math.floor(Math.random()*(i+1));[a[n],a[i]]=[a[i],a[n]]}return a}
function dictDiff(target,value){
 const words=target.split(' '),a=words.map(normalize),b=normalize(value).split(' '),mat=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0))
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)mat[i][j]=a[i-1]===b[j-1]?mat[i-1][j-1]+1:Math.max(mat[i-1][j],mat[i][j-1])
 let i=a.length,j=b.length;const ok=new Set()
 while(i&&j){if(a[i-1]===b[j-1]){ok.add(--i);j--}else if(mat[i-1][j]>=mat[i][j-1])i--;else j--}
 return words.map((w,k)=>ok.has(k)?w:'<mark>'+w+'</mark>').join(' ')+(b.length>ok.size?'<p class="small">Có '+(b.length-ok.size)+' từ thừa hoặc khác câu gốc.</p>':'')
}

