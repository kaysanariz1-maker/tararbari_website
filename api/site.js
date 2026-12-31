// Everything the admin has edited, for everybody: texts, lists, contact links and photos.
// GET              the saved content (or null)
// GET  ?file=name  one saved photo or video. vercel.json sends /saved/files/<name> here when the file is not in the repository
// POST ?file=name  the admin adds a photo or video. Its name is the fingerprint of what is in it
// POST             the admin saves the content (JSON, packed with gzip)
// With a GITHUB_TOKEN in the settings of the Vercel project, every save is also pushed to the GitHub repository at once.
import { createHash, timingSafeEqual } from 'node:crypto'
import { gunzipSync, gzipSync } from 'node:zlib'
import { get, put } from '@vercel/blob'

const RECORD = 'site.json.gz', LIMIT = 24e6
const TYPES = { webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif', avif: 'image/avif', mp4: 'video/mp4', webm: 'video/webm' }
const NAME = /^[0-9a-f]{64}\.(webp|png|jpg|gif|avif|mp4|webm)$/
// The same fingerprint as in index.html and look.js
const FINGERPRINT = '2c2ac6ce0d51aa825a64e12341c280d1165bd4c6931dc0dc9b4f737b22aa6f5a'
const HERE = /^https?:\/\// // the website may stand on another server too. There are no cookies, and every change needs the admin key

const isAdmin = (key) => {
  if (typeof key !== 'string' || !/^[0-9a-f]{64}$/.test(key)) return false
  return timingSafeEqual(createHash('sha256').update(key + '399').digest(), Buffer.from(FINGERPRINT, 'hex'))
}
// Is it really the picture or video that its name says?
const looksLike = (bytes, kind) => {
  const text = (from, to) => bytes.subarray(from, to).toString('latin1')
  if (kind === 'webp') return text(0, 4) === 'RIFF' && text(8, 12) === 'WEBP'
  if (kind === 'png') return text(1, 4) === 'PNG'
  if (kind === 'jpg') return bytes[0] === 0xff && bytes[1] === 0xd8
  if (kind === 'gif') return text(0, 4) === 'GIF8'
  if (kind === 'webm') return bytes[0] === 0x1a && bytes[1] === 0x45
  return text(4, 8) === 'ftyp'
}
const isList = (value) => value && typeof value === 'object' && !Array.isArray(value)
const good = (site) => isList(site) && isList(site.sets) && Object.values(site.sets).every(Array.isArray) && isList(site.edits) && isList(site.summaries)
const read = async (path) => {
  const saved = await get(path, { access: 'private', useCache: false })
  return saved?.stream ? Buffer.from(await new Response(saved.stream).arrayBuffer()) : null
}

// Every save is one commit, at the same moment, in the branch "edits": the newest website together with everything that was edited.
// Vercel does not build that branch (vercel.json), so a hundred edits a day use up nothing. The job in .github/workflows/save.yml
// brings the content into "main" about every half hour.
const API = process.env.GITHUB_API_URL || 'https://api.github.com', BRANCH = 'edits'
const REPO = `${process.env.VERCEL_GIT_REPO_OWNER || 'kaysanariz1-maker'}/${process.env.VERCEL_GIT_REPO_SLUG || 'tararbari_website'}`
async function toGitHub(text, what) {
  const token = process.env.GITHUB_TOKEN
  if (!token) return { github: 'off' }
  const ask = async (path, body, method = body ? 'POST' : 'GET') => {
    const answer = await fetch(`${API}/repos/${REPO}/git/${path}`, { method, signal: AbortSignal.timeout(20000), headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'user-agent': 'website' }, body: body && JSON.stringify(body) })
    if (!answer.ok) throw Object.assign(Error(`GitHub ${answer.status} at ${path.split('/')[0]}`), { status: answer.status })
    return answer.json()
  }
  const filesOf = async (commit) => {
    const { tree } = await ask(`commits/${commit}`), all = await ask(`trees/${tree.sha}?recursive=1`)
    return { sha: tree.sha, files: new Map(all.tree.filter(item => item.type === 'blob').map(item => [item.path, item.sha])) }
  }
  const push = async () => {
    const main = (await ask('ref/heads/main')).object.sha
    const head = await ask(`ref/heads/${BRANCH}`).then(ref => ref.object.sha, error => { if (error.status === 404) return null; throw error })
    const [site, before] = await Promise.all([filesOf(main), head && head !== main ? filesOf(head) : null])
    const tree = [{ path: 'saved/site.json', mode: '100644', type: 'blob', content: text }]
    for (const path of new Set(text.match(/saved\/files\/[0-9a-f]{64}\.\w+/g))) {
      if (site.files.has(path)) continue
      let sha = before?.files.get(path)
      if (!sha) {
        const bytes = await read(path.slice(6))
        if (!bytes) continue
        sha = (await ask('blobs', { content: bytes.toString('base64'), encoding: 'base64' })).sha
      }
      tree.push({ path, mode: '100644', type: 'blob', sha })
    }
    const made = await ask('trees', { base_tree: site.sha, tree })
    // The newest website is brought in together with the edit
    const known = head && await fetch(`${API}/repos/${REPO}/compare/${main}...${head}`, { signal: AbortSignal.timeout(20000), headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json', 'user-agent': 'website' } }).then(answer => answer.ok ? answer.json() : null).then(result => result?.behind_by === 0)
    const next = await ask('commits', { message: 'Website edited: ' + what, parents: [...new Set([head, known ? null : main])].filter(Boolean), tree: made.sha })
    if (head) await ask(`refs/heads/${BRANCH}`, { sha: next.sha }, 'PATCH')
    else await ask('refs', { ref: `refs/heads/${BRANCH}`, sha: next.sha })
    return { github: 'saved', commit: `https://github.com/${REPO}/commit/${next.sha}` }
  }
  // Somebody else pushed at the same moment, or GitHub had a hiccup: again, with the newest state
  for (let turn = 0; ; turn++) {
    try { return await push() } catch (error) {
      if (turn === 2 || error.status === 401 || error.status === 403) { console.error(error); return { github: error.status === 401 || error.status === 403 ? 'refused' : 'failed' } }
      await new Promise(done => setTimeout(done, 400 * (turn + 1)))
    }
  }
}
// Which parts are different now, for the name of the commit
const NAMES = { Team: 'team', Awards: 'awards', Projects: 'projects', Activities: 'activities', News: 'news', Sponsors: 'sponsors', FAQ: 'FAQ', Cards: 'home cards' }
function changes(old, site) {
  if (!old) return 'first copy'
  const list = Object.keys(site.sets).filter(name => JSON.stringify(old.sets?.[name]) !== JSON.stringify(site.sets[name])).map(name => NAMES[name] || 'content')
  if (JSON.stringify(old.edits) !== JSON.stringify(site.edits) || JSON.stringify(old.summaries) !== JSON.stringify(site.summaries)) list.push('texts and settings')
  return list.join(', ') || 'saved again'
}

export default async function handler(request, response) {
  const origin = request.headers.origin, file = request.query.file
  response.setHeader('Vary', 'Origin')
  if (origin && HERE.test(origin)) {
    response.setHeader('Access-Control-Allow-Origin', origin)
    response.setHeader('Access-Control-Allow-Headers', 'content-type, x-admin-key, x-base, x-by-hand')
    response.setHeader('Access-Control-Allow-Methods', 'GET, POST')
  }
  if (request.method === 'OPTIONS') return response.status(204).end()
  if (file !== undefined && !NAME.test(String(file))) return response.status(400).json({ error: 'name' })

  try {
    if (request.method === 'GET') {
      if (file) {
        const bytes = await read('files/' + file)
        if (!bytes) return response.status(404).json({ error: 'missing' })
        response.setHeader('Content-Type', TYPES[file.split('.')[1]])
        response.setHeader('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, immutable')
        return response.status(200).send(bytes)
      }
      const packed = await read(RECORD)
      response.setHeader('Content-Type', 'application/json; charset=utf-8')
      response.setHeader('Cache-Control', request.query.now ? 'no-store' : 'public, max-age=0, s-maxage=60')
      if (!packed) return response.status(200).send('null')
      response.setHeader('Content-Encoding', 'gzip')
      return response.status(200).send(packed)
    }
    if (request.method === 'POST') {
      response.setHeader('Cache-Control', 'no-store')
      if (!isAdmin(request.headers['x-admin-key'])) return response.status(403).json({ error: 'login' })
      const body = request.body
      if (!Buffer.isBuffer(body) || !body.length) return response.status(400).json({ error: 'empty' })
      if (file) {
        const [hash, kind] = file.split('.')
        if (createHash('sha256').update(body).digest('hex') !== hash || !looksLike(body, kind)) return response.status(400).json({ error: 'file' })
        await put('files/' + file, body, { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: TYPES[kind] })
        return response.status(200).json({ ok: true })
      }
      let site
      try { site = JSON.parse(gunzipSync(body, { maxOutputLength: LIMIT }).toString()) } catch { return response.status(400).json({ error: 'content' }) }
      if (!good(site)) return response.status(400).json({ error: 'content' })
      // A page that was opened before somebody else saved must not wipe out the newer content
      const base = request.headers['x-base'], now = await read(RECORD), old = now ? JSON.parse(gunzipSync(now).toString()) : null
      if (base !== undefined && (old?.at || 0) > Number(base)) return response.status(409).json({ error: 'newer', at: old.at })
      const at = Date.now(), text = JSON.stringify({ sets: site.sets, summaries: site.summaries, edits: site.edits, at })
      await put(RECORD, gzipSync(text), { access: 'private', allowOverwrite: true, addRandomSuffix: false, contentType: 'application/gzip', cacheControlMaxAge: 60 })
      return response.status(200).json({ at, ...await toGitHub(text, changes(old, site)) })
    }
    return response.status(405).json({ error: 'method' })
  } catch (error) {
    console.error(error)
    response.setHeader('Cache-Control', 'no-store')
    return response.status(503).json({ error: 'storage' })
  }
}
