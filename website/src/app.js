import {
  AgXToneMapping,
  Color,
  OrthographicCamera,
  Scene,
  WebGPURenderer,
} from 'three/webgpu'
import { inspector } from './debug.js'
import { setupDemo } from './demos.js'
import { setupLight } from './effect/light.js'
import { createPlane } from './effect/plane.js'
import { setupTextures } from './effect/textures.js'

const MAX_PIXEL_RATIO = 2
const VIEW_HEIGHT = 4
const root = document.documentElement
const renderStatus = document.getElementById('render-status')
let renderer
let initialized = false
let disposed = false
let stopped = false
let resize
let loadTimeout

function showStatic(message = '互动光影暂不可用，已显示静态画面。页面内容仍可正常浏览。') {
  stopped = true
  clearTimeout(loadTimeout)
  root.classList.remove('render-ready')
  root.classList.add('render-fallback')
  if (renderStatus) renderStatus.textContent = message
  if (resize) removeEventListener('resize', resize)
  // Do not initialize a failed renderer again just to stop its animation loop.
  if (initialized && !disposed) {
    disposed = true
    try { Promise.resolve(renderer.setAnimationLoop(null)).catch(() => {}) } catch {}
    try { renderer.dispose() } catch {}
  }
  renderer?.domElement.remove()
}

if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  showStatic('已按减少动态效果设置显示静态画面。页面内容仍可正常浏览。')
} else {
  loadTimeout = setTimeout(() => showStatic(), 15000)
  try {
    const demo = setupDemo()
    const debugEnabled = new URLSearchParams(location.search).get('debug') === '1'
    renderer = new WebGPURenderer({ antialias: true })
    const onDeviceLost = renderer.onDeviceLost.bind(renderer)
    renderer.onDeviceLost = (info) => {
      try { onDeviceLost(info) } finally { showStatic() }
    }
    renderer.setPixelRatio(Math.min(devicePixelRatio, MAX_PIXEL_RATIO))
    renderer.setSize(innerWidth, innerHeight)
    renderer.toneMapping = AgXToneMapping

    if (debugEnabled) {
      root.dataset.debug = 'enabled'
      renderer.inspector = inspector
    }

    document.getElementById('app').append(renderer.domElement)
    await renderer.init()
    initialized = true
    if (stopped) {
      showStatic()
    } else {
      await setupTextures(demo)
      if (!stopped) {
        const scene = new Scene()
        scene.background = new Color('#000000')
        const camera = new OrthographicCamera()
        camera.position.set(0, 0, 5)
        setupLight(scene, camera)
        const plane = createPlane()
        scene.add(plane)

        resize = () => {
          if (stopped) return
          try {
            renderer.setSize(innerWidth, innerHeight)
            const aspect = innerWidth / innerHeight
            camera.top = VIEW_HEIGHT * 0.5
            camera.bottom = -camera.top
            camera.right = camera.top * aspect
            camera.left = -camera.right
            camera.updateProjectionMatrix()
            plane.scale.set(VIEW_HEIGHT * aspect, VIEW_HEIGHT, 1)
          } catch {
            showStatic()
          }
        }
        resize()
        // Keep the static background until the first render actually succeeds.
        if (!stopped) await renderer.render(scene, camera)
        if (!stopped) {
          clearTimeout(loadTimeout)
          root.classList.add('render-ready')
          if (renderStatus) renderStatus.textContent = '互动光影已加载。移动指针可以移动光源。'
          addEventListener('resize', resize)
          let rendering = false
          await renderer.setAnimationLoop(async () => {
            if (stopped || rendering) return
            rendering = true
            try {
              await renderer.render(scene, camera)
            } catch {
              showStatic()
            } finally {
              rendering = false
            }
          })
        }
      }
    }
  } catch {
    showStatic()
  }
}
