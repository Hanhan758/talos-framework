import assert from 'node:assert/strict'
import { readFile, access } from 'node:fs/promises'
import { test } from 'node:test'
import vm from 'node:vm'

const entry = (await readFile(new URL('../src/app.js', import.meta.url), 'utf8'))
  .replace(/^import[\s\S]*?from '[^']+'\n/gm, '')

function fixture(options = {}) {
  const classes = new Set()
  const events = new Map()
  const status = { textContent: '正在加载互动光影' }
  const calls = { render: 0, dispose: 0, deviceLost: 0, append: 0, remove: 0 }
  let renderer, timer, loop
  class Renderer {
    constructor() {
      if (options.constructorError) throw new Error('fixture')
      renderer = this
      this.domElement = { remove() { calls.remove++ } }
      this.onDeviceLost = () => { calls.deviceLost++ }
    }
    setSize() {}
    setPixelRatio() {}
    async init() {
      if (options.initError) throw new Error('fixture')
      await options.initWait
    }
    render() {
      calls.render++
      if (options.firstFrameError || (options.laterError && calls.render > 1)) {
        throw new Error('fixture')
      }
      return options.frameWait
    }
    setAnimationLoop(callback) {
      loop = callback
      if (!callback && options.stopError) throw new Error('fixture')
    }
    dispose() { calls.dispose++ }
  }
  class Camera {
    position = { set() {} }
    updateProjectionMatrix() {}
  }
  const context = {
    WebGPURenderer: Renderer, AgXToneMapping: 0, Color: class {},
    Scene: class { add() {} }, OrthographicCamera: Camera,
    inspector: {},
    setupDemo: () => ({}),
    setupTextures: async () => {
      if (options.textureError) throw new Error('fixture')
    },
    setupLight() {},
    createPlane: () => ({ scale: { set() {} } }),
    document: {
      documentElement: { dataset: {}, classList: {
        add(name) { classes.add(name) }, remove(name) { classes.delete(name) },
      } },
      getElementById(id) {
        return id === 'render-status' ? status : { append() { calls.append++ } }
      },
    },
    matchMedia: () => ({ matches: !!options.reduced }),
    setTimeout(callback) { timer = callback; return 1 },
    clearTimeout() { timer = undefined },
    addEventListener: (type, callback) => events.set(type, callback),
    removeEventListener: type => events.delete(type),
    location: { search: '' }, URLSearchParams,
    devicePixelRatio: 1, innerWidth: 900, innerHeight: 600,
  }
  return {
    classes, status, calls, events,
    start: () => vm.runInNewContext(`(async () => { ${entry}\n })()`, context),
    lose: () => renderer.onDeviceLost({ reason: 'fixture' }),
    timeout: () => timer(),
    frame: () => loop?.(),
    get loop() { return loop },
  }
}
const flush = () => new Promise(resolve => setImmediate(resolve))
const deferred = () => {
  let resolve
  const promise = new Promise(r => { resolve = r })
  return { promise, resolve }
}
function staticView(f) {
  assert.equal(f.classes.has('render-ready'), false)
  assert.equal(f.classes.has('render-fallback'), true)
  assert.match(f.status.textContent, /静态/)
  assert.equal(f.events.has('resize'), false)
}

test('reveals the canvas only after the first successful render', async () => {
  const frame = deferred()
  const f = fixture({ frameWait: frame.promise })
  const boot = f.start()
  await flush()
  assert.equal(f.calls.render, 1)
  assert.equal(f.classes.has('render-ready'), false)
  assert.match(f.status.textContent, /加载/)
  frame.resolve()
  await boot
  assert.equal(f.classes.has('render-ready'), true)
  assert.match(f.status.textContent, /已加载/)
  assert.equal(typeof f.loop, 'function')
})

for (const failure of ['constructorError', 'initError', 'textureError', 'firstFrameError']) {
  test(`${failure} keeps static content and replaces the loading status`, async () => {
    const f = fixture({ [failure]: true })
    await f.start()
    staticView(f)
    assert.equal(f.loop == null, true)
  })
}

test('device loss restores static view, retains Three callback and stops once', async () => {
  const f = fixture()
  await f.start()
  f.lose()
  staticView(f)
  assert.equal(f.calls.deviceLost, 1)
  assert.equal(f.calls.dispose, 1)
  assert.equal(f.loop, null)
  f.lose()
  assert.equal(f.calls.dispose, 1)
})

test('a later frame failure restores static view even if stopping throws', async () => {
  const f = fixture({ laterError: true, stopError: true })
  await f.start()
  await f.frame()
  staticView(f)
  assert.equal(f.calls.dispose, 1)
})

test('timeout prevents a late initialization from restarting rendering', async () => {
  const init = deferred()
  const f = fixture({ initWait: init.promise })
  const boot = f.start()
  f.timeout()
  staticView(f)
  init.resolve()
  await boot
  assert.equal(f.calls.render, 0)
  assert.equal(f.loop, null)
  assert.equal(f.calls.dispose, 1)
})

test('reduced-motion uses static view without constructing a renderer', async () => {
  const f = fixture({ reduced: true })
  await f.start()
  staticView(f)
  assert.equal(f.calls.append, 0)
  assert.equal(f.calls.render, 0)
})

test('both archived version pointers resolve to existing Markdown files', async () => {
  for (const name of ['TALOS_Manifesto_v0.5_DRAFT.md', 'TALOS_Manifesto_v0.5_DRAFT_EN.md']) {
    const file = new URL(`../../whitepaper/archive/${name}`, import.meta.url)
    const markdown = await readFile(file, 'utf8')
    const target = markdown.match(/\]\(([^)]+\.md)\)/)?.[1]
    assert.ok(target?.startsWith('../'))
    await access(new URL(target, file))
  }
})
