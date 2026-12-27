import { createServer } from 'node:http'
import { fileURLToPath } from 'node:url'
import sirv from 'sirv'

const files = sirv(fileURLToPath(new URL('./public/', import.meta.url)), {
  etag: true,
  gzip: true,
  brotli: true,
  extensions: ['html'],
  setHeaders(res, path) {
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Cache-Control', path.startsWith('/_app/immutable/')
      ? 'public, max-age=31536000, immutable'
      : 'no-cache')
  },
})

const server = createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }
  files(req, res)
})
server.listen(Number(process.env.PORT || 3000), process.env.HOST || '0.0.0.0')
process.once('SIGTERM', () => server.close())
