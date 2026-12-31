// The race track of the 3D world: the best twenty times, and the recorded drive of the one at the top, so that everybody can race against it.
// GET                      { list: [{ id, tag, country, ms, vehicle }], leader: { tag, country, ms, vehicle, path } | null }
// POST {user, tag, ...}    a new time. Each name of a visitor has one line, the best one, so that friends can share a computer
// POST {key, remove|clear} the admin takes one away, or all of them
import { createHash, timingSafeEqual } from 'node:crypto'
import { get, put } from '@vercel/blob'

const FILE = 'race.json', MOST = 20
// The same fingerprint as in index.html, look.js and site.js
const FINGERPRINT = '2c2ac6ce0d51aa825a64e12341c280d1165bd4c6931dc0dc9b4f737b22aa6f5a'
const HERE = /^https?:\/\// // the website may stand on another server too. There are no cookies
const isAdmin = (key) => {
  if (typeof key !== 'string' || !/^[0-9a-f]{64}$/.test(key)) return false
  return timingSafeEqual(createHash('sha256').update(key + '399').digest(), Buffer.from(FINGERPRINT, 'hex'))
}
const BAD = /^(FUK|FUC|FCK|SEX|ASS|FAG|NIG|CUM|KKK|TIT|WTF|PIS|DIK|JEW|NAZ|KIL|DIE|MAG|SHT|HOE|GAY)$/
// The gates of the track, in the order of the race. The last one is the finish
const GATES = [[-11.25, -0.47], [37.06, -47.82], [39.7, -80.26], [-15.45, -47.16], [-61.81, -27.47], [-38.17, -66.28], [-60.84, 15.98], [-56.05, 70.52], [-11.25, -0.47]]

// Was this really driven? Through every gate in the right order, without jumps to another place, as long as the time says
const isDrive = (path, ms, timings) => {
  if (!Array.isArray(path) || path.length % 5 || path.length > 6100 || !path.every((v) => Number.isFinite(v) && Math.abs(v) < 200)) return false
  if (Math.abs(path.length / 5 * 125 - ms) > 700) return false
  if (!Array.isArray(timings) || timings.length !== GATES.length || !timings.every((t, i) => Number.isInteger(t) && t >= (timings[i - 1] ?? 0)) || Math.abs(timings.at(-1) - ms) > 300) return false
  let gate = 0
  for (let i = 0; i < path.length; i += 5) {
    if (gate < GATES.length && Math.hypot(path[i] - GATES[gate][0], path[i + 2] - GATES[gate][1]) < 18) gate++
    // Falling off puts the car back at the last gate: that is one long step, more than a few are not
    if (i && Math.hypot(path[i] - path[i - 5], path[i + 2] - path[i - 3]) > 14 && ++isDrive.far > 30) return false
  }
  return gate === GATES.length
}
const read = async () => {
  const saved = await get(FILE, { access: 'private', useCache: false })
  return saved?.stream ? JSON.parse(await new Response(saved.stream).text()) : { list: [], leader: null }
}
const write = (box) => put(FILE, JSON.stringify(box), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/json', cacheControlMaxAge: 60 })
const lately = new Map() // two people at one internet connection may finish together: only the same browser waits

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
      const box = await read()
      response.setHeader('Cache-Control', request.query.now ? 'no-store' : 'public, max-age=0, s-maxage=15')
      return response.status(200).json(box)
    }
    if (request.method !== 'POST') return response.status(405).json({ error: 'method' })
    response.setHeader('Cache-Control', 'no-store')
    const body = request.body ?? {}

    if (body.key !== undefined) {
      if (!isAdmin(body.key)) return response.status(403).json({ error: 'login' })
      const box = await read()
      box.list = body.clear === true ? [] : box.list.filter((one) => one.id !== body.remove)
      // The recorded drive goes together with its line
      if (box.leader && !box.list.some((one) => one.id === box.leader.id)) box.leader = null
      await write(box)
      return response.status(200).json(box)
    }

    const { user, ms, path, timings } = body, tag = String(body.tag ?? '').toUpperCase()
    if (typeof user !== 'string' || !/^[\w-]{10,60}$/.test(user) || !/^[A-Z]{3}$/.test(tag) || !Number.isInteger(ms) || ms < 8000 || ms > 150000) return response.status(400).json({ error: 'content' })
    if (BAD.test(tag)) return response.status(400).json({ error: 'words' })
    isDrive.far = 0
    if (!isDrive(path, ms, timings)) return response.status(400).json({ error: 'drive' })
    const now = Date.now()
    for (const [key, at] of lately) if (now - at > 8000) lately.delete(key)
    if (lately.has(user) ) return response.status(429).json({ error: 'slow' })
    lately.set(user, now)

    const box = await read(), device = createHash('sha256').update('race|' + user).digest('hex').slice(0, 16), id = device + '-' + tag
    // Lines from before: only the device, without the name
    for (const one of [...box.list, box.leader]) if (one?.id === device) one.id += '-' + one.tag
    const mine = box.list.find((one) => one.id === id)
    if (!mine || ms < mine.ms) {
      const country = /^[a-z]{2}$/i.test(body.country) ? body.country.toLowerCase() : ''
      const vehicle = ['drone', 'rover', 'helicopter'].includes(body.vehicle) ? body.vehicle : 'car'
      box.list = [...box.list.filter((one) => one.id !== id), { id, tag, country, ms, vehicle }].sort((a, b) => a.ms - b.ms).slice(0, MOST)
      if (box.list[0].id === id) box.leader = { id, tag, country, ms, vehicle, path }
      await write(box)
    }
    // The place of this drive, 0 when it is not among the best twenty. A slower one than before changes nothing: the record stays, and saved says so
    const place = box.list.filter((one) => one.ms < ms).length + 1
    return response.status(200).json({ ...box, place: place > MOST ? 0 : place, saved: !mine || ms <= mine.ms })
  } catch (error) {
    console.error(error)
    response.setHeader('Cache-Control', 'no-store')
    return response.status(503).json({ error: 'storage' })
  }
}
