'use strict'

const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const path = require('node:path')
const fs = require('node:fs')
const { once } = require('node:events')
const { createServer } = require('../server.cjs')
const server = createServer()
let base

before(async () => {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  base = 'http://127.0.0.1:' + server.address().port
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

test('Trang chủ và toàn bộ tài nguyên công khai truy cập được qua HTTP', async () => {
  const res = await fetch(base + '/?from=railway')
  assert.equal(res.status, 200)
  assert.match(res.headers.get('content-type'), /^text\/html/)
  assert.match(res.headers.get('permissions-policy'), /microphone=\(self\)/)
  assert.match(await res.text(), /<title>HaLoLam<\/title>/)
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
