'use client'

import { useEffect, useRef } from 'react'

type Peak = {
  center: number
  height: number
  leftWidth: number
  rightWidth: number
}

type RidgeLayer = {
  base: number
  amplitude: number
  parallax: number
  speed: number
  fill: string
  stroke: string
  snow: string
  snowline: number
  peaks: Peak[]
}

const ridgeLayers: RidgeLayer[] = [
  {
    base: 0.99,
    amplitude: 0.32,
    parallax: 2,
    speed: 0.0012,
    fill: 'rgba(186, 159, 137, 0.22)',
    stroke: 'rgba(117, 82, 62, 0.35)',
    snow: 'rgba(255, 247, 232, 0.26)',
    snowline: 0.72,
    peaks: [
      { center: 0.02, height: 0.25, leftWidth: 0.06, rightWidth: 0.1 },
      { center: 0.17, height: 0.38, leftWidth: 0.12, rightWidth: 0.08 },
      { center: 0.31, height: 0.28, leftWidth: 0.08, rightWidth: 0.11 },
      { center: 0.47, height: 0.46, leftWidth: 0.1, rightWidth: 0.14 },
      { center: 0.64, height: 0.3, leftWidth: 0.09, rightWidth: 0.08 },
      { center: 0.79, height: 0.42, leftWidth: 0.13, rightWidth: 0.09 },
      { center: 0.96, height: 0.34, leftWidth: 0.08, rightWidth: 0.12 },
    ],
  },
  {
    base: 0.96,
    amplitude: 0.56,
    parallax: 3.5,
    speed: 0.0018,
    fill: 'rgba(154, 119, 96, 0.2)',
    stroke: 'rgba(117, 67, 45, 0.36)',
    snow: 'rgba(255, 247, 232, 0.48)',
    snowline: 0.66,
    peaks: [
      { center: 0.01, height: 0.34, leftWidth: 0.08, rightWidth: 0.12 },
      { center: 0.14, height: 0.56, leftWidth: 0.12, rightWidth: 0.08 },
      { center: 0.29, height: 0.38, leftWidth: 0.08, rightWidth: 0.13 },
      { center: 0.44, height: 0.75, leftWidth: 0.12, rightWidth: 0.07 },
      { center: 0.57, height: 0.43, leftWidth: 0.08, rightWidth: 0.12 },
      { center: 0.72, height: 0.64, leftWidth: 0.13, rightWidth: 0.08 },
      { center: 0.88, height: 0.46, leftWidth: 0.09, rightWidth: 0.12 },
      { center: 1.03, height: 0.62, leftWidth: 0.11, rightWidth: 0.08 },
    ],
  },
  {
    base: 0.92,
    amplitude: 0.78,
    parallax: 5,
    speed: 0.0025,
    fill: 'rgba(117, 67, 45, 0.13)',
    stroke: 'rgba(117, 67, 45, 0.48)',
    snow: 'rgba(255, 250, 239, 0.72)',
    snowline: 0.58,
    peaks: [
      { center: -0.03, height: 0.34, leftWidth: 0.09, rightWidth: 0.06 },
      { center: 0.12, height: 0.62, leftWidth: 0.12, rightWidth: 0.07 },
      { center: 0.28, height: 0.43, leftWidth: 0.08, rightWidth: 0.12 },
      { center: 0.41, height: 0.94, leftWidth: 0.11, rightWidth: 0.055 },
      { center: 0.53, height: 0.48, leftWidth: 0.07, rightWidth: 0.12 },
      { center: 0.68, height: 0.77, leftWidth: 0.13, rightWidth: 0.065 },
      { center: 0.82, height: 0.45, leftWidth: 0.075, rightWidth: 0.11 },
      { center: 0.94, height: 0.82, leftWidth: 0.12, rightWidth: 0.06 },
      { center: 1.08, height: 0.48, leftWidth: 0.08, rightWidth: 0.1 },
    ],
  },
]

function ridgeShape(position: number, peaks: Peak[]) {
  const wrappedPosition = ((position % 1) + 1) % 1
  let highestPeak = 0

  peaks.forEach((peak) => {
    const distance = ((wrappedPosition - peak.center + 1.5) % 1) - 0.5
    const reach = distance < 0 ? peak.leftWidth : peak.rightWidth
    const shoulder = Math.max(0, 1 - Math.abs(distance) / reach)
    const summit = Math.pow(shoulder, 0.62 + peak.height * 0.16)
    highestPeak = Math.max(highestPeak, peak.height * summit)
  })

  const detail =
    Math.sin(wrappedPosition * Math.PI * 39 + 0.7) * 0.024 +
    Math.sin(wrappedPosition * Math.PI * 71 + 2.4) * 0.011 +
    Math.sin(wrappedPosition * Math.PI * 119 + 1.1) * 0.005

  return Math.max(0.025, Math.min(0.96, 0.025 + highestPeak + detail * Math.pow(highestPeak, 1.35)))
}

export function HimalayaOutline() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { current: 0, target: 0 }
    let width = 0
    let height = 0
    let animationFrame = 0
    let animationStart: number | null = null

    const drawLayer = (layer: RidgeLayer, time: number, reveal: number) => {
      const segments = Math.ceil(width / 2.5) + 2
      const visibleSegments = Math.max(2, Math.ceil(segments * reveal))
      const points: { x: number; y: number; elevation: number }[] = []
      const offset = pointer.current * layer.parallax

      for (let index = 0; index < segments; index++) {
        const x = (index - 1) * 2.5
        const elevation = ridgeShape(
          (x + offset) / Math.max(width, 1) + (time / 1000) * layer.speed,
          layer.peaks,
        )
        points.push({ x, y: height * layer.base - elevation * height * layer.amplitude, elevation })
      }

      const visiblePoints = points.slice(0, visibleSegments)
      if (visiblePoints.length < 2) return

      context.beginPath()
      visiblePoints.forEach(({ x, y }, index) => {
        if (index === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      })
      context.lineTo(visiblePoints[visiblePoints.length - 1].x, height)
      context.lineTo(visiblePoints[0].x, height)
      context.closePath()
      context.fillStyle = layer.fill
      context.fill()

      context.beginPath()
      visiblePoints.forEach(({ x, y }, index) => {
        if (index === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      })
      context.strokeStyle = layer.stroke
      context.lineWidth = 1.25
      context.lineJoin = 'round'
      context.lineCap = 'round'
      context.stroke()

      context.beginPath()
      let tracingSnowline = false
      visiblePoints.forEach(({ x, y, elevation }) => {
        if (elevation > layer.snowline) {
          if (!tracingSnowline) context.moveTo(x, y + 1.5)
          else context.lineTo(x, y + 1.5)
          tracingSnowline = true
        } else {
          tracingSnowline = false
        }
      })
      context.strokeStyle = layer.snow
      context.lineWidth = 1.1
      context.stroke()
    }

    const draw = (time: number, reveal: number) => {
      context.clearRect(0, 0, width, height)
      pointer.current += (pointer.target - pointer.current) * 0.035
      ridgeLayers.forEach((layer) => drawLayer(layer, time, reveal))
    }

    const animate = (time: number) => {
      if (animationStart === null) animationStart = time
      const reveal = Math.min(1, (time - animationStart) / 2200)
      draw(time, reveal)
      animationFrame = window.requestAnimationFrame(animate)
    }

    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = bounds.width
      height = bounds.height
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      if (reducedMotion.matches) draw(0, 1)
    }

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect()
      pointer.target = ((event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5) * 2
    }

    const onMotionChange = () => {
      window.cancelAnimationFrame(animationFrame)
      if (reducedMotion.matches) draw(0, 1)
      else {
        animationStart = null
        animationFrame = window.requestAnimationFrame(animate)
      }
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    reducedMotion.addEventListener('change', onMotionChange)
    resize()
    if (!reducedMotion.matches) animationFrame = window.requestAnimationFrame(animate)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      reducedMotion.removeEventListener('change', onMotionChange)
      window.cancelAnimationFrame(animationFrame)
    }
  }, [])

  return <canvas ref={canvasRef} className="block h-full w-full" aria-hidden="true" />
}
