'use strict'

const http = require('node:http')
const path = require('node:path')
const fs = require('node:fs')
const { pipeline } = require('node:stream')

const types = new Map(
  Object.entries({
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.mp3': 'audio/mpeg',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp',
    '.woff2': 'font/woff2',
    '.txt': 'text/plain; charset=utf-8',
  }),
)

// Only publish the app and its assets. Configuration and test files stay private.
function publicFile(url) {
  const pathname = url.split('?', 1)[0]
  if (pathname === '/' || pathname === '/index.html') return 'index.html'
  if (
    /^\/js\/[\w-]+\.js$/.test(pathname) ||
    /^\/assets\/(?:[\w-]+\/)*[\w-]+\.(?:css|mp3|svg|webp|woff2|txt)$/.test(
      pathname,
    )
  ) {
    return pathname.slice(1)
  }
}

// Support the single byte ranges audio players use for seeking. For other
// units or multipart ranges we serve the entire representation.
function byteRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header)
  if (!match || (!match[1] && !match[2])) return null
  const start = match[1]
    ? Number(match[1])
    : Math.max(0, size - Number(match[2]))
  const end =
    match[1] && match[2] ? Math.min(Number(match[2]), size - 1) : size - 1
  if (start > end) return false
  return { start, end }
}

function serve(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader(
    'Permissions-Policy',
    'microphone=(self), camera=(), geolocation=()',
  )
  const finish = (status, headers = {}) => {
    res.writeHead(status, headers)
    res.end()
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return finish(405, { Allow: 'GET, HEAD' })
  }

  if (req.url.split('?', 1)[0] === '/healthz') {
    res.writeHead(200, {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'Content-Length': 3,
    })
    return res.end(req.method === 'HEAD' ? undefined : 'ok\n')
  }

  const name = publicFile(req.url)
  if (!name) return finish(404)
  const file = path.join(__dirname, name)
  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) return finish(404)
    const size = stat.size
    const etag = `W/"${size.toString(16)}-${stat.mtimeMs.toString(16)}"`
    res.setHeader('ETag', etag)
    res.setHeader('Cache-Control', 'private, no-store')
    res.setHeader('Accept-Ranges', 'bytes')
    if (
      req.headers['if-none-match']
        ?.split(/\s*,\s*/)
        .some((tag) => tag === etag || tag === '*')
    ) {
      return finish(304)
    }

    const range =
      req.method === 'GET' && !req.headers['if-range']
        ? byteRange(req.headers.range, size)
        : null
    if (range === false)
      return finish(416, { 'Content-Range': 'bytes */' + size })
    const { start, end } = range || { start: 0, end: size - 1 }
    if (range) res.setHeader('Content-Range', `bytes ${start}-${end}/${size}`)
    res.writeHead(range ? 206 : 200, {
      'Content-Type': types.get(path.extname(name)),
      'Content-Length': end - start + 1,
    })
    if (req.method === 'HEAD' || !size) return res.end()
    pipeline(fs.createReadStream(file, { start, end }), res, (error) => {
      if (
        error &&
        error.code !== 'ERR_STREAM_PREMATURE_CLOSE' &&
        error.code !== 'ECONNRESET'
      ) {
        console.error('Could not serve', name, error.code)
      }
    })
  })
}

function createServer(config = process.env) {
  return http.createServer(require('./owner.cjs').protect(serve, config))
}

function start() {
  const port = Number(process.env.PORT ?? 3000)
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('PORT must be an integer from 1 to 65535')
  }

  const server = createServer()
  server.listen(port, '0.0.0.0', () =>
    console.log('Hacubus listening on 0.0.0.0:' + port),
  )
  function shutdown() {
    server.close()
    setTimeout(() => server.closeAllConnections(), 5000).unref()
  }
  process.once('SIGTERM', shutdown)
  process.once('SIGINT', shutdown)
}

if(require.main===module)start()
module.exports = { createServer,start }
