'use strict'

const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs')
const { once } = require('node:events')
const { createServer } = require('../server.cjs')
const credentials={OWNER_USERNAME:'test', OWNER_PASSWORD:require('node:crypto').randomBytes(24).toString('hex')}
const server = createServer(credentials)
let cookie
async function signIn(user=credentials.OWNER_USERNAME,password=credentials.OWNER_PASSWORD){
 return globalThis.fetch(base+'/login',{method:'POST',redirect:'manual',body:new URLSearchParams({username:user,password})})
}
function fetch(url,options={}){
 return globalThis.fetch(url,{...options,headers:{...options.headers,cookie}})
}
let base

before(async () => {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  base = 'http://127.0.0.1:' + server.address().port
  const auth=await signIn()
  cookie=auth.headers.get('set-cookie').split(';')[0]
})
after(() => new Promise((resolve) => server.close(resolve)))

test('Railway nhận mã 200 từ /healthz và không lưu phản hồi vào bộ nhớ đệm', async () => {
  const res = await fetch(base + '/healthz', {
    headers: { 'user-agent': 'RailwayHealthCheck' },
  })
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('cache-control'), 'no-store')
  assert.equal((await res.text()).trim(), 'ok')
})

test('Trang chủ và toàn bộ tài nguyên sau đăng nhập truy cập được qua HTTP', async () => {
  const res = await fetch(base + '/?from=railway')
  assert.equal(res.status, 200)
  assert.match(res.headers.get('content-type'), /^text\/html/)
  assert.match(res.headers.get('permissions-policy'), /microphone=\(self\)/)
  assert.match(await res.text(), /<title>Hacubus<\/title>/)
  for (const folder of ['assets', 'js']) {
    const root = path.join(__dirname, '..', folder)
    for (const item of fs.readdirSync(root, { recursive: true })) {
      const info = fs.statSync(path.join(root, item))
      if (!info.isFile()) continue
      const asset = await fetch(
        base + '/' + folder + '/' + item.split(path.sep).join('/'),
        { method: 'HEAD' },
      )
      assert.equal(asset.status, 200, item)
      assert.equal(Number(asset.headers.get('content-length')), info.size, item)
      assert.equal(await asset.text(), '')
    }
  }
})

test('Trình duyệt có thể dùng lại tệp khi ETag trùng khớp', async () => {
  const url = base + '/js/app.js'
  const res = await fetch(url, { method: 'HEAD' })
  assert.match(res.headers.get('content-type'), /javascript/)
  const etag = res.headers.get('etag')
  assert.ok(etag)
  const check = await fetch(url, { headers: { 'If-None-Match': etag } })
  assert.equal(check.status, 304)
  assert.equal(await check.text(), '')
})

test('Tua bài nghe hỗ trợ phần đầu, giữa, cuối và phạm vi vượt độ dài tệp', async () => {
  const name = 'assets/audio/en3.mp3'
  const source = fs.readFileSync(path.join(__dirname, '..', name))
  const size = source.length
  for (const [range, start, end] of [
    ['0-5', 0, 5],
    ['12-31', 12, 31],
    ['-80', size - 80, size - 1],
    [String(size - 10) + '-', size - 10, size - 1],
    ['100-' + (size + 24), 100, size - 1],
  ]) {
    const res = await fetch(base + '/' + name, {
      headers: { Range: 'bytes=' + range },
    })
    assert.equal(res.status, 206, range)
    assert.equal(res.headers.get('content-type'), 'audio/mpeg')
    assert.equal(
      res.headers.get('content-range'),
      `bytes ${start}-${end}/${size}`,
    )
    assert.deepEqual(
      Buffer.from(await res.arrayBuffer()),
      source.subarray(start, end + 1),
    )
  }
  for (const range of ['-0', '20-15', size + '-']) {
    const res = await fetch(base + '/' + name, {
      headers: { Range: 'bytes=' + range },
    })
    assert.equal(res.status, 416)
    assert.equal(res.headers.get('content-range'), 'bytes */' + size)
  }
})

test('Chỉ phục vụ nội dung của trang học và chỉ chấp nhận GET, HEAD', async () => {
  for (const resource of [
    '/.env',
    '/.git/config',
    '/server.cjs',
    '/Dockerfile',
    '/railway.json',
    '/package.json',
    '/tests/browser.cjs',
    '/assets/%2e%2e%2fserver.cjs',
    '/assets/images/missing.webp',
    '/js/.hidden.js',
    '/README.md',
  ]) {
    const res = await fetch(base + resource)
    assert.equal(res.status, 404, resource)
  }
  const res = await fetch(base + '/', { method: 'POST' })
  assert.equal(res.status, 405)
  assert.equal(res.headers.get('allow'), 'GET, HEAD')
})

test('Khách chỉ thấy trang đăng nhập và không mở được tài liệu học', async()=>{
 const page=await globalThis.fetch(base+'/')
 assert.match(await page.text(),/id="loginSubmit"/)
 for(const route of ['/js/english.js','/assets/audio/en1.mp3','/js/long-reads.js','/session']){
  assert.equal((await globalThis.fetch(base+route)).status,401)
 }
 assert.equal((await signIn('wrong','not-a-test-password')).status,401)
})
test('Đăng xuất vô hiệu hóa phiên, kể cả khi gửi lại cookie',async()=>{
 const result=await signIn()
 const value=result.headers.get('set-cookie')
 assert.equal(result.status,303)
 assert.match(value,/HttpOnly; SameSite=Strict/)
 const headers={cookie:value.split(';')[0],'X-Requested-With':'Hacubus'}
 const check=async()=> (await globalThis.fetch(base+'/session',{headers})).status
 assert.equal(await check(),204)
 assert.equal((await globalThis.fetch(base+'/logout',{method:'POST',headers:{...headers,origin:'https://other.invalid'}})).status,403)
 assert.equal((await globalThis.fetch(base+'/logout',{method:'POST',headers})).status,204)
 assert.equal(await check(),401)
})
test('Khóa khi thiếu cấu hình, giới hạn đăng nhập sai và bắt buộc cookie Secure khi triển khai',async()=>{
 for(const config of [{},{...credentials,NODE_ENV:'production'}]){
  const instance=createServer(config)
  instance.listen(0,'127.0.0.1')
  await once(instance,'listening')
  const root='http://127.0.0.1:'+instance.address().port
  try{
   if(!config.OWNER_PASSWORD){
    assert.equal((await globalThis.fetch(root)).status,503)
    assert.equal((await globalThis.fetch(root+'/js/app.js')).status,503)
    assert.equal((await globalThis.fetch(root+'/healthz')).status,200)
   }else{
    const post=password=>globalThis.fetch(root+'/login',{redirect:'manual',method:'POST',body:new URLSearchParams({username:credentials.OWNER_USERNAME,password})})
    assert.match((await post(credentials.OWNER_PASSWORD)).headers.get('set-cookie'),/; Secure/)
    for(let i=0;i<8;i++)assert.equal((await post('incorrect')).status,401)
    assert.equal((await post('incorrect')).status,429)
   }
  }finally{instance.close()}
 }
})
