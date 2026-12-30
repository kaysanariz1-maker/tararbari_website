// The whole TararBari website with Vite: all templates, the edit mode and the finished 3D world.
//   npm run dev      open it while working on it
//   npm run build    make the finished website in the folder "dist" (Vercel does this by itself)
//   npm run preview  look at the finished website
import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const skip = new Set(JSON.parse(await readFile(join(here, 'build-skip.json'), 'utf8')).files)
const parts = ['assets', 'game', 'saved', 'look.json', 'package.json', 'vite.config.js', 'build-skip.json', 'vercel.json']
const slash = (path) => relative(here, path).split(sep).join('/')

async function list(folder, base = folder) {
  const found = []
  for (const item of await readdir(folder, { withFileTypes: true })) {
    const path = join(folder, item.name)
    if (item.isDirectory()) found.push(...await list(path, base))
    else found.push(relative(base, path).split(sep).join('/'))
  }
  return found.sort()
}

// index.html is one finished page. "Export ZIP" and the editor read it again while it runs, so Vite must hand it over unchanged.
function website() {
  let out, building = false
  return {
    name: 'tararbari-website',
    config: (_, { command }) => command === 'build' ? { build: { rollupOptions: { input: 'virtual:website' } } } : {},
    configResolved(config) { out = resolve(config.root, config.build.outDir); building = config.command === 'build' },
    resolveId: (id) => id === 'virtual:website' ? '\0website' : null,
    load: (id) => id === '\0website' ? 'export {}' : null,
    generateBundle(_, bundle) { for (const name of Object.keys(bundle)) delete bundle[name] },
    configureServer(server) {
      server.middlewares.use(async (request, answer, next) => {
        const path = decodeURIComponent(request.url.split('?')[0])
        if (!['/', '/index.html', '/game/', '/game/index.html'].includes(path)) return next()
        answer.setHeader('Content-Type', 'text/html; charset=utf-8')
        answer.setHeader('Cache-Control', 'no-store')
        answer.end(await readFile(join(here, path.endsWith('/') ? path + 'index.html' : path)))
      })
    },
    async closeBundle() {
      if (!building) return
      await mkdir(out, { recursive: true })
      await cp(join(here, 'index.html'), join(out, 'index.html'))
      for (const part of parts) await cp(join(here, part), join(out, part), { recursive: true, filter: (path) => !skip.has(slash(path)) })
      const files = [...await list(out), 'files.json'].filter((name, i, all) => all.indexOf(name) === i)
      await writeFile(join(out, 'files.json'), JSON.stringify(files)) // the list for "Export ZIP"
      console.log(`${files.length} files are ready in ${out}`)
    }
  }
}

export default {
  root: here,
  base: './',
  publicDir: false,
  appType: 'mpa',
  optimizeDeps: { noDiscovery: true },
  build: { outDir: 'dist', emptyOutDir: true },
  plugins: [website()]
}
