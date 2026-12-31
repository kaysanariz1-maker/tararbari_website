// The template everybody sees. GET: anyone may read it. POST: only the admin may change it.
// It is kept in the Vercel Blob storage of this project. look.json is what counts while nothing is saved there yet.
import { createHash, timingSafeEqual } from 'node:crypto'
import { get, put } from '@vercel/blob'

const FILE = 'look.json'
const TEMPLATES = ['second', 'multi', 'atlas', 'first'], MODES = ['normal', 'kids', 'all']
// The same fingerprint as in index.html. The browser sends the last step before it, never the password.
const FINGERPRINT = '2c2ac6ce0d51aa825a64e12341c280d1165bd4c6931dc0dc9b4f737b22aa6f5a'
const HERE = /^https?:\/\// // the website may stand on another server too. There are no cookies, and every change needs the admin key

const isAdmin = (key) => {
  if (typeof key !== 'string' || !/^[0-9a-f]{64}$/.test(key)) return false
  return timingSafeEqual(createHash('sha256').update(key + '399').digest(), Buffer.from(FINGERPRINT, 'hex'))
}
const goodTemplate = (name) => typeof name === 'string' && TEMPLATES.includes(name.replace(/^world:/, ''))

export default async function handler(request, response) {
  const origin = request.headers.origin
  response.setHeader('Vary', 'Origin')
  if (origin && HERE.test(origin)) {
    response.setHeader('Access-Control-Allow-Origin', origin)
    response.setHeader('Access-Control-Allow-Headers', 'content-type')
    response.setHeader('Access-Control-Allow-Methods', 'GET, POST')
  }
  if (request.method === 'OPTIONS') return response.status(204).end()

  try {
    if (request.method === 'GET') {
      const saved = await get(FILE, { access: 'private', useCache: false })
      const look = saved?.stream ? JSON.parse(await new Response(saved.stream).text()) : null
      // An empty answer is never kept: the next visitor asks again
      response.setHeader('Cache-Control', request.query.now || !look ? 'no-store' : 'public, max-age=0, s-maxage=60')
      return response.status(200).json(look)
    }
    if (request.method === 'POST') {
      response.setHeader('Cache-Control', 'no-store')
      const { key, template, mode } = request.body ?? {}
      if (!isAdmin(key)) return response.status(403).json({ error: 'login' })
      if (!goodTemplate(template) || !MODES.includes(mode)) return response.status(400).json({ error: 'template' })
      const look = { template, mode, at: Date.now() }
      await put(FILE, JSON.stringify(look), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json', cacheControlMaxAge: 60 })
      return response.status(200).json(look)
    }
    return response.status(405).json({ error: 'method' })
  } catch (error) {
    console.error(error)
    response.setHeader('Cache-Control', 'no-store')
    return response.status(503).json({ error: 'storage' })
  }
}
