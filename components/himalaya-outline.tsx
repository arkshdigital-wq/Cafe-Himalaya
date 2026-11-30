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
  stroke: string
  peaks: Peak[]
}

const ridge: RidgeLayer = {
  base: 0.96,
  amplitude: 0.76,
  parallax: 5,
  speed: 0.026,
  stroke: 'rgba(117, 67, 45, 0.58)',
  peaks: [
    { center: -0.03, height: 0.34, leftWidth: 0.08, rightWidth: 0.055 },
    { center: 0.07, height: 0.48, leftWidth: 0.07, rightWidth: 0.055 },
    { center: 0.16, height: 0.62, leftWidth: 0.08, rightWidth: 0.05 },
    { center: 0.25, height: 0.4, leftWidth: 0.06, rightWidth: 0.07 },
    { center: 0.34, height: 0.76, leftWidth: 0.075, rightWidth: 0.05 },
    { center: 0.43, height: 0.94, leftWidth: 0.085, rightWidth: 0.045 },
    { center: 0.52, height: 0.48, leftWidth: 0.06, rightWidth: 0.075 },
    { center: 0.61, height: 0.58, leftWidth: 0.075, rightWidth: 0.05 },
    { center: 0.7, height: 0.8, leftWidth: 0.08, rightWidth: 0.05 },
    { center: 0.79, height: 0.45, leftWidth: 0.06, rightWidth: 0.08 },
    { center: 0.88, height: 0.72, leftWidth: 0.08, rightWidth: 0.05 },
    { center: 0.98, height: 0.86, leftWidth: 0.085, rightWidth: 0.05 },
  ],
}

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
      const points: { x: number; y: number }[] = []
      const offset = pointer.current * layer.parallax

      for (let index = 0; index < segments; index++) {
        const x = (index - 1) * 2.5
        const elevation = ridgeShape(
          (x + offset) / Math.max(width, 1) - (time / 1000) * layer.speed,
          layer.peaks,
        )
        points.push({ x, y: height * layer.base - elevation * height * layer.amplitude })
      }

      const visiblePoints = points.slice(0, visibleSegments)
      if (visiblePoints.length < 2) return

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

    }

    const draw = (time: number, reveal: number) => {
      context.clearRect(0, 0, width, height)
      pointer.current += (pointer.target - pointer.current) * 0.035
      drawLayer(ridge, time, reveal)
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
