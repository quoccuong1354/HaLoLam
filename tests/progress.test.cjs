'use strict'
const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const os=require('node:os')
const path=require('node:path')
const vm=require('node:vm')
const {once}=require('node:events')
const {createServer}=require('../server.cjs')
const user={username:'example',password:require('node:crypto').randomBytes(18).toString('hex')}
async function open(env,fn){
 const server=createServer({...env,OWNER_USERNAME:user.username,OWNER_PASSWORD:user.password})
 server.listen(0,'127.0.0.1')
 await once(server,'listening')
 try{
  const host='http://127.0.0.1:'+server.address().port
  const url=host+'/api/progress'
  assert.equal((await fetch(url)).status,401)
  const response=await fetch(host+'/login',{method:'POST',redirect:'manual',body:new URLSearchParams(user)})
  const cookie=response.headers.get('set-cookie').split(';')[0]
  const get=()=>fetch(url,{headers:{cookie}})
  const put=(rev,state,headers={})=>fetch(url,{method:'PUT',headers:{cookie,'X-Requested-With':'Hacubus','Content-Type':'application/json',...headers},body:JSON.stringify({rev,state})})
  await fn(get,put)
 }finally{await new Promise(resolve=>server.close(resolve))}
}
test('Tiến độ được bảo vệ, lưu qua khởi động lại và từ chối bản cũ',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'hacubus-'))
 const env={RAILWAY_ENVIRONMENT_ID:'local',RAILWAY_VOLUME_MOUNT_PATH:dir}
 const s={version:1,name:'An',days:{en:{},zh:{}},records:{},schedule:{}}
 try{
  await open(env,async(get,put)=>{
   const start=await (await get()).json()
   assert.equal(start.state,null)
   assert.equal((await put(start.rev,{})).status,400)
   assert.equal((await put(start.rev,s,{origin:'https://example.org'})).status,403)
   assert.equal((await put(start.rev,s,{'X-Requested-With':''})).status,403)
   const a=await put(start.rev,s)
   assert.equal(a.status,200)
   const {rev}=await a.json()
   const results=await Promise.all(['Mai','Lan'].map(name=>put(rev,{...s,name})))
   assert.deepEqual(results.map(r=>r.status).sort(),[200,409])
   const stale=await put(rev,s)
   assert.equal(stale.status,409)
   assert.equal((await stale.json()).state.name,(await (await get()).json()).state.name)
  })
  await open(env,async get=>{
   assert(['Mai','Lan'].includes((await (await get()).json()).state.name))
   assert.equal(JSON.parse(fs.readFileSync(path.join(dir,'hacubus/owner.json.bak'))).state.name,'An')
  })
 }finally{fs.rmSync(dir,{recursive:true,force:true})}
})
test('Railway thiếu volume không báo lưu thành công',async()=>{
 await open({RAILWAY_ENVIRONMENT_ID:'local'},async get=>assert.equal((await (await get()).json()).disabled,'volume'))
})
test('Danh sách chữ, hình nét, bộ thủ và câu có nguồn khớp với nhau',()=>{
 const code=['hsk-data','hanzi-strokes'].map(k=>fs.readFileSync(path.join(__dirname,'../js/'+k+'.js'),'utf8')).join('\n')
 const {hanziIndex,hskParts,hacStrokes,hskWords,radNames,hskGrammar}=vm.runInNewContext(code+'\n;({hanziIndex,hskParts,hacStrokes,hskWords,radNames,hskGrammar})')
 assert.equal(Object.keys(hanziIndex).length,618)
 const unique=new Set()
 for(const [level,words] of Object.entries(hskWords)){
  for(const [w,p,t] of words){
   assert(w&&p&&t)
   for(const c of w){
    const h=hanziIndex[c]
    assert(h&&h.py&&radNames[h.rad]&&hskParts[h.rad],c)
    if(!unique.has(c))assert.equal(+level,h.level)
    unique.add(c)
   }
  }
 }
 assert.equal(unique.size,618)
 for(const [c,d] of Object.entries(hacStrokes)){
  assert.equal(d.strokes.length,d.medians.length,c)
  assert.equal(d.strokes.length,hanziIndex[c]?.n||hskParts[c],c)
  assert(d.medians.every(x=>x.length>1))
 }
 for(const l of [1,2,3]){
  const lessons=hskGrammar.filter(x=>x.level===l)
  assert.equal(lessons.length,3)
  for(const u of lessons){
   assert.match(u.url,/^https:\/\/resources\.allsetlearning\.com\/chinese\/grammar\//)
   assert.equal(u.samples.length,2)
   for(const s of u.samples){
    assert(s.author&&s.vi&&Number(s.num))
    assert(s.tokens.includes(u.focus))
    assert.equal(s.tokens.length,s.py.length+1)
   }
  }
 }
})

