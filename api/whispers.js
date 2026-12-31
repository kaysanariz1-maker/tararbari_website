// The whispers of the 3D world: short messages that visitors leave where they are. Everybody sees the newest 30.
// GET                         the list
// POST {user, message, ...}   leaves one. Each visitor has one: a new one replaces the old one
// POST {key, remove|clear}    the admin takes one away, or all of them
import { createHash, timingSafeEqual } from 'node:crypto'
import { get, put } from '@vercel/blob'

const FILE = 'whispers.json', MOST = 30, LONGEST = 30, PER_DAY = 60
// The same fingerprint as in index.html, look.js and site.js
const FINGERPRINT = '2c2ac6ce0d51aa825a64e12341c280d1165bd4c6931dc0dc9b4f737b22aa6f5a'
const HERE = /^https?:\/\// // the website may stand on another server too. There are no cookies, and every change needs the admin key

const isAdmin = (key) => {
  if (typeof key !== 'string' || !/^[0-9a-f]{64}$/.test(key)) return false
  return timingSafeEqual(createHash('sha256').update(key + '399').digest(), Buffer.from(FINGERPRINT, 'hex'))
}
// Children read this: no links, no numbers to call, no bad words, also when they are written with 1 for i or with spaces between the letters
const ANYWHERE = /fuck|shit|bitch|cunt|pussy|penis|vagina|porn|nigg|fagg|retard|bastard|asshole|slut|whore|hitler|khanki|bokachod|madarch|haramj|মাগি|মাগী|খানকি|চুদ|চোদ|কুত্তা|হারামি|শুয়োর/iu
const WHOLE = /^(sex|sexy|nude|rape|rapist|dick|cock|nazi|suicide|magi|chuda|chudi|chod|choda|baal|kutta|kutti|shuor|বাল|বালের)$/iu
const isClean = (text) => {
  const plain = text.toLowerCase().replace(/0/g, 'o').replace(/[1!|]/g, 'i').replace(/3/g, 'e').replace(/[4@]/g, 'a').replace(/[5$]/g, 's').replace(/7/g, 't')
  const words = plain.split(/\s+/).map((word) => word.replace(/[^\p{L}\p{M}]/gu, '')).filter(Boolean)
  // Single letters in a row are one word
  const spaced = plain.replace(/[^\p{L}\p{M}\s]/gu, '').match(/(^|\s)(\p{L}\s+){2,}\p{L}(?=\s|$)/gu)?.map((part) => part.replace(/\s/g, '')) ?? []
  const all = [...words, ...spaced].flatMap((word) => [word, word.replace(/(.)\1+/gu, '$1')])
  return !all.some((word) => ANYWHERE.test(word) || WHOLE.test(word)) && !/https?:|www\.|\.(com|net|org|io|xyz|gg|me|ru)\b|@|(\d[\s.-]?){6,}/i.test(text)
}
const place = (value, edge) => Math.round(Math.max(-edge, Math.min(edge, value)) * 100) / 100
const read = async () => {
  const saved = await get(FILE, { access: 'private', useCache: false })
  return saved?.stream ? JSON.parse(await new Response(saved.stream).text()) : { list: [], day: '', count: 0 }
}
const write = (box) => put(FILE, JSON.stringify(box), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json', cacheControlMaxAge: 60 })
const lately = new Map() // who wrote a moment ago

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
      const { list } = await read()
      response.setHeader('Cache-Control', request.query.now ? 'no-store' : 'public, max-age=0, s-maxage=60')
      return response.status(200).json(list)
    }
    if (request.method !== 'POST') return response.status(405).json({ error: 'method' })
    response.setHeader('Cache-Control', 'no-store')
    const body = request.body ?? {}

    if (body.key !== undefined) {
      if (!isAdmin(body.key)) return response.status(403).json({ error: 'login' })
      const box = await read()
      box.list = body.clear === true ? [] : box.list.filter((x) => x.id !== body.remove)
      await write(box)
      return response.status(200).json(box.list)
    }

    const { user, message, countryCode, x, y, z } = body
    if (typeof user !== 'string' || !/^[\w-]{10,60}$/.test(user) || typeof message !== 'string' || ![x, y, z].every(Number.isFinite)) return response.status(400).json({ error: 'content' })
    const text = message.replace(/[\p{C}<>]/gu, '').replace(/\s+/g, ' ').trim()
    if (!text || [...text].length > LONGEST) return response.status(400).json({ error: 'length' })
    if (!isClean(text)) return response.status(400).json({ error: 'words' })

    const from = String(request.headers['x-forwarded-for'] || '').split(',')[0].trim(), now = Date.now()
    for (const [key, at] of lately) if (now - at > 15000) lately.delete(key)
    if (lately.has(from) || lately.has(user)) return response.status(429).json({ error: 'slow' })
    const box = await read(), day = new Date(now).toISOString().slice(0, 10)
    if (box.day !== day) { box.day = day; box.count = 0 }
    if (box.count >= PER_DAY) return response.status(429).json({ error: 'day' })
    lately.set(from, now); lately.set(user, now)
    // The id that everybody sees does not tell the id of the visitor
    const id = createHash('sha256').update('whisper|' + user).digest('hex').slice(0, 16)
    box.list = [...box.list.filter((one) => one.id !== id), { id, message: text, countrycode: /^[a-z]{2}$/i.test(countryCode) ? countryCode.toLowerCase() : '', x: place(x, 100), y: place(y, 20), z: place(z, 100), at: now }].slice(-MOST)
    box.count++
    await write(box)
    return response.status(200).json(box.list)
  } catch (error) {
    console.error(error)
    response.setHeader('Cache-Control', 'no-store')
    return response.status(503).json({ error: 'storage' })
  }
}
