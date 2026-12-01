import { useEffect, useRef, useSyncExternalStore } from 'react'

const motionPreference = '(prefers-reduced-motion: reduce)'
function subscribeMotionPreference(callback: () => void) {
  const media = window.matchMedia(motionPreference)
  media.addEventListener('change', callback)
  return () => media.removeEventListener('change', callback)
}
const getMotionPreference = () => window.matchMedia(motionPreference).matches
const rotationSpeeds = { pink: .65, teal: -.25, gold: 1.05 }

// Icosaedros construídos com geometria própria, sem modelos ou imagens externas.
const ratio = (1 + Math.sqrt(5)) / 2
const vertices = [
  [-1, ratio, 0], [1, ratio, 0], [-1, -ratio, 0], [1, -ratio, 0],
  [0, -1, ratio], [0, 1, ratio], [0, -1, -ratio], [0, 1, -ratio],
  [ratio, 0, -1], [ratio, 0, 1], [-ratio, 0, -1], [-ratio, 0, 1],
].map(point => point.map(value => value / Math.sqrt(1 + ratio * ratio)))
const edges: [number, number][] = []
vertices.forEach((a, i) => vertices.forEach((b, j) => {
  if (j > i && Math.hypot(...a.map((value, axis) => value - b[axis])) < 1.1) edges.push([i, j])
}))

export default function WireframeScene() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useSyncExternalStore(subscribeMotionPreference, getMotionPreference, () => true)

  useEffect(() => {
    const element = canvas.current
    const context = element?.getContext('2d')
    if (!element || !context) return
    let width = 0, height = 0, frame = 0, visible = true, lastFrame = 0, time = 0
    let pointerX = 0, pointerY = 0
    const container = element.parentElement!
    const palette = getComputedStyle(element)
    const colors = ['--wire-primary', '--wire-secondary', '--wire-tertiary'].map(name => palette.getPropertyValue(name).trim())

    function draw() {
      context!.clearRect(0, 0, width, height)
      const mobile = width < 760
      const scale = Math.min(width / 1440, height / 850)
      const shapes = mobile ? [
        { x: .72, y: .3, radius: Math.min(width * .44, 190), speed: rotationSpeeds.pink, phase: .7, color: colors[0] },
        { x: .16, y: .76, radius: width * .22, speed: -rotationSpeeds.gold, phase: 2.8, color: colors[2] },
      ] : [
        { x: .52, y: .4, radius: 250 * scale, speed: rotationSpeeds.pink, phase: .5, color: colors[0] },
        { x: .78, y: .53, radius: 200 * scale, speed: rotationSpeeds.teal, phase: 2.2, color: colors[1] },
        { x: .28, y: .75, radius: 115 * scale, speed: rotationSpeeds.gold, phase: 1.6, color: colors[2] },
      ]
      for (const shape of shapes) {
        const angle = time * shape.speed + shape.phase + pointerX * .14
        const tilt = .5 + shape.phase * .4 + pointerY * .12
        const points = vertices.map(([x, y, z]) => {
          const rx = x * Math.cos(angle) + z * Math.sin(angle)
          const rz = -x * Math.sin(angle) + z * Math.cos(angle)
          const ry = y * Math.cos(tilt) - rz * Math.sin(tilt)
          const depth = y * Math.sin(tilt) + rz * Math.cos(tilt)
          const perspective = 3.8 / (3.8 + depth)
          return { x: width * shape.x + rx * shape.radius * perspective, y: height * shape.y + ry * shape.radius * perspective, depth }
        })
        edges.map(([a, b]) => ({ a: points[a], b: points[b] })).sort((a, b) => b.a.depth + b.b.depth - a.a.depth - a.b.depth).forEach(({ a, b }) => {
          const opacity = (mobile ? .13 : .22) + (1 - (a.depth + b.depth) / 2) * .3
          context!.beginPath()
          context!.strokeStyle = `rgba(${shape.color},${opacity})`
          context!.lineWidth = Math.max(1, scale * 1.4)
          context!.moveTo(a.x, a.y); context!.lineTo(b.x, b.y); context!.stroke()
        })
      }
    }
    function tick(timestamp: number) {
      if (!visible || document.hidden) { frame = 0; return }
      if (timestamp - lastFrame >= 32) { time += .006; draw(); lastFrame = timestamp }
      frame = requestAnimationFrame(tick)
    }
    function start() { if (!reduced && visible && !document.hidden && !frame) frame = requestAnimationFrame(tick) }
    const resize = new ResizeObserver(entries => {
      const bounds = entries[0].contentRect
      width = bounds.width; height = bounds.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      element.width = Math.round(width * dpr); element.height = Math.round(height * dpr)
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(); start()
    })
    const visibility = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting
      if (!visible && frame) { cancelAnimationFrame(frame); frame = 0 }
      else start()
    })
    function onPointer(event: PointerEvent) {
      if (reduced || event.pointerType === 'touch') return
      const bounds = container.getBoundingClientRect()
      pointerX = (event.clientX - bounds.left) / width - .5
      pointerY = (event.clientY - bounds.top) / height - .5
    }
    function onVisibility() { if (document.hidden && frame) { cancelAnimationFrame(frame); frame = 0 } else start() }
    resize.observe(container); visibility.observe(container)
    container.addEventListener('pointermove', onPointer)
    document.addEventListener('visibilitychange', onVisibility)
    return () => { cancelAnimationFrame(frame); resize.disconnect(); visibility.disconnect(); container.removeEventListener('pointermove', onPointer); document.removeEventListener('visibilitychange', onVisibility) }
  }, [reduced])

  return <canvas ref={canvas} className="wireframe-scene" aria-hidden="true" />
}
