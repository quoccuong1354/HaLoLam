'use strict'
// Single-owner, single-replica store. Atomic replacement and revision checks
// prevent a stale browser from overwriting the latest save.
const fs = require('node:fs')
const path = require('node:path')
const {randomUUID} = require('node:crypto')
const max=2000000
function store(env){
 const volume=env.RAILWAY_VOLUME_MOUNT_PATH
 const onRailway=env.RAILWAY_ENVIRONMENT_ID||env.RAILWAY_PROJECT_ID
 const dir=volume?path.join(volume,'hacubus'):onRailway?null:env.DATA_DIR||path.join(__dirname,'.progress')
 const file=dir&&path.join(dir,'owner.json')
 function read(){
  try{
   const item=JSON.parse(fs.readFileSync(file,'utf8'))
   if(!item.rev||!item.state||item.state.version!==1)throw Error('Invalid owner file')
   return item
  }catch(e){
   if(e.code==='ENOENT')return {rev:'empty',state:null}
   throw e
  }
 }
 return async (req,res,valid)=>{
  const send=(code,data)=>{
   res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store'})
   res.end(JSON.stringify(data))
  }
  if(!dir)return send(200,{disabled:'volume'})
  try{
   fs.mkdirSync(dir,{recursive:true,mode:0o700})
   fs.accessSync(dir,fs.constants.W_OK)
   if(req.method==='GET')return send(200,read())
   if(req.method!=='PUT')return send(405,{})
   if(req.headers['x-requested-with']!=='Hacubus'||(req.headers['sec-fetch-site']&&req.headers['sec-fetch-site']!=='same-origin'))return send(403,{})
   if(req.headers.origin&&URL.parse(req.headers.origin)?.host!==req.headers.host)return send(403,{})
   if(req.headers['content-type']?.split(';')[0]!=='application/json')return send(415,{})
   const chunks=[]
   let len=0
   for await (const chunk of req){
    if((len+=chunk.length)>max+256)return send(413,{})
    chunks.push(chunk)
   }
   if(!valid())return send(401,{})
   let body
   try{body=JSON.parse(Buffer.concat(chunks))}catch{return send(400,{})}
   const state=body?.state
   const obj=v=>v&&typeof v==='object'&&!Array.isArray(v)
   if(state?.version!==1||typeof state.name!=='string'||![state.records,state.schedule,state.days?.en,state.days?.zh].every(obj))return send(400,{})
   if(Buffer.byteLength(JSON.stringify(state))>max)return send(413,{})
   // No awaits allowed between this comparison and rename.
   const prev=read()
   if(body.rev!==prev.rev)return send(409,prev)
   const rev=randomUUID(),at=Date.now()
   const temp=file+'.tmp'
   if(prev.state) {
    fs.writeFileSync(file+'.bak.tmp',JSON.stringify(prev),{mode:0o600,flush:true})
    fs.renameSync(file+'.bak.tmp',file+'.bak')
   }
   fs.writeFileSync(temp,JSON.stringify({rev,at,state}),{mode:0o600,flush:true})
   fs.renameSync(temp,file)
   return send(200,{rev,at})
  }catch(error){
   console.error('Progress unavailable',error.code||'storage')
   if(!res.headersSent)send(503,{error:'storage'})
  }
 }
}
module.exports={store}
