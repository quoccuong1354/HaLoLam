'use strict'
const {randomBytes, timingSafeEqual, createHash} = require('node:crypto')
const fs = require('node:fs')
const page = fs.readFileSync(__dirname+'/login.html','utf8')
const digest = value => createHash('sha256').update(value).digest()
const ttl=12*60*60
function protect(serve,env){
 const user=env.OWNER_USERNAME?.trim(),pass=env.OWNER_PASSWORD
 const ready=!!user&&!!pass&&pass.trim().length>=12
 const secure=env.NODE_ENV==='production'||!!env.RAILWAY_ENVIRONMENT_ID
 const key=secure?'__Host-hacubus':'hacubus'
 const progress=require('./progress.cjs').store(env)
 const sessions=new Map()
 const attempts=[]
 const cookie=(token,age)=>key+'='+token+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+age+(secure?'; Secure':'')
 return async (req,res)=>{
  const path=req.url.split('?')[0]
  const read=['GET','HEAD'].includes(req.method)
  res.setHeader('Cache-Control','private, no-store')
  res.setHeader('X-Frame-Options','DENY')
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Referrer-Policy','same-origin')
  res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; media-src 'self' blob:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'")
  const stop=(status)=>{res.writeHead(status);res.end()}
  function login(status=200,message=''){
   res.writeHead(status,{'Content-Type':'text/html; charset=utf-8'})
   res.end(page.replace('<!--message-->',message).replace('<!--lock-->',ready?'':'disabled'))
  }
  if(read&&['/healthz','/assets/mark.svg','/assets/images/london.webp'].includes(path))return serve(req,res)
  if(!ready){
   if(read&&['/','/index.html','/login'].includes(path))return login(503,'Trang đang chờ chủ web thiết lập tài khoản trên máy chủ.')
   return stop(503)
  }
  const now=Date.now()
  for(const [sid,end] of sessions)if(now>=end)sessions.delete(sid)
  const sid=(req.headers.cookie||'').split(/;\s*/).find(t=>t.startsWith(key+'='))?.slice(key.length+1)
  if(req.method==='POST'&&(path==='/login'||path==='/logout')){
   if(req.headers['sec-fetch-site']&&req.headers['sec-fetch-site']!=='same-origin')return stop(403)
   if(req.headers.origin){
    try{if(new URL(req.headers.origin).host!==req.headers.host)return stop(403)}catch{return stop(403)}
   }
   if(path==='/logout'){
    if(req.headers['x-requested-with']!=='Hacubus')return stop(403)
    sessions.delete(sid)
    res.setHeader('Set-Cookie',cookie('',0))
    return stop(204)
   }
   if(req.headers['content-type']?.split(';')[0]!=='application/x-www-form-urlencoded')return stop(415)
   if(Number(req.headers['content-length'])>8192)return stop(413)
   let body=''
   try{
    for await(const part of req){
     if(body.length+part.length>8192)return stop(413)
     body+=part.toString('ascii')
    }
   }catch{return stop(400)}
   const form=new URLSearchParams(body)
   const time=Date.now()
   while(attempts.length&&attempts[0]<=time-60000)attempts.shift()
   if(attempts.length>=8){
    res.setHeader('Retry-After','60')
    return login(429,'Bạn đã thử quá nhiều lần. Hãy đợi một phút rồi thử lại.')
   }
   const correctUser=timingSafeEqual(digest((form.get('username')||'').trim()),digest(user))
   const correctPass=timingSafeEqual(digest(form.get('password')||''),digest(pass))
   if(!correctUser||!correctPass){
    attempts.push(time)
    return login(401,'Tên đăng nhập hoặc mật khẩu chưa đúng.')
   }
   attempts.length=0
   sessions.delete(sid)
   if(sessions.size>=12)sessions.delete(sessions.keys().next().value)
   const token=randomBytes(32).toString('hex')
   sessions.set(token,time+ttl*1000)
   res.setHeader('Set-Cookie',cookie(token,ttl))
   res.setHeader('Location','/')
   return stop(303)
  }
  if(!sessions.has(sid)){
   if(read&&['/','/login','/index.html'].includes(path))return login()
   return stop(401)
  }
  if(path==='/api/progress')return progress(req,res,()=>sessions.get(sid)>Date.now())
  if(path==='/session'&&read)return stop(204)
  if(path==='/login'&&read){res.setHeader('Location','/');return stop(303)}
  return serve(req,res)
 }
}
module.exports={protect}
