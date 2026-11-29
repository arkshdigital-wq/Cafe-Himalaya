'use client'

import { useEffect, useRef } from 'react'

type Peak = {
  center: number
  height: number
  leftWidth: number
  rightWidth: number
}

type Ridge = {
  base: number
  amplitude: number
  parallax: number
  speed: number
  fill: string
  stroke: string
  peaks: Peak[]
}

const ridge: Ridge = {
  base: 0.98,
  amplitude: 0.84,
  parallax: 3,
  speed: 0.003,
  fill: 'rgba(117, 67, 45, 0.07)',
  stroke: 'rgba(117, 67, 45, 0.46)',
  peaks: [
    { center: 0.08, height: 0.36, leftWidth: 0.12, rightWidth: 0.09 },
    { center: 0.34, height: 0.68, leftWidth: 0.1, rightWidth: 0.15 },
    { center: 0.59, height: 0.43, leftWidth: 0.14, rightWidth: 0.1 },
    { center: 0.84, height: 0.78, leftWidth: 0.12, rightWidth: 0.16 },
    { center: 1.08, height: 0.4, leftWidth: 0.1, rightWidth: 0.12 },
  ],
}

function ridgeShape(position: number, peaks: Peak[]) {
  const wrappedPosition = ((position % 1) + 1) % 1
  let highestPeak = 0

  peaks.forEach((peak) => {
    const distance = ((wrappedPosition - peak.center + 1.5) % 1) - 0.5
    const reach = distance < 0 ? peak.leftWidth : peak.rightWidth
    const shoulder = Math.max(0, 1 - Math.abs(distance) / reach)
    const summit = Math.pow(shoulder, 0.72 + peak.height * 0.2)
    highestPeak = Math.max(highestPeak, peak.height * summit)
  })

  const detail =
    Math.sin(wrappedPosition * Math.PI * 46 + 0.4) * 0.012 +
    Math.sin(wrappedPosition * Math.PI * 83 + 2.1) * 0.006 +
    Math.sin(wrappedPosition * Math.PI * 137 + 0.8) * 0.003
  return Math.max(0.025, Math.min(0.92, 0.035 + highestPeak + detail * Math.pow(highestPeak, 1.5)))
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

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height)
      pointer.current += (pointer.target - pointer.current) * 0.035
      const seconds = time / 1000
      const segments = Math.ceil(width / 2.5) + 2

      const points: { x: number; y: number; elevation: number }[] = []
      const offset = pointer.current * ridge.parallax

      for (let i = 0; i < segments; i++) {
        const x = (i - 1) * 2.5
        const elevation = ridgeShape(
          (x + offset) / Math.max(width, 1) + seconds * ridge.speed,
          ridge.peaks,
        )
        points.push({ x, y: height * ridge.base - elevation * height * ridge.amplitude, elevation })
      }

      context.beginPath()
      points.forEach(({ x, y }, index) => {
        if (index === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      })
      context.lineTo(width, height)
      context.lineTo(0, height)
      context.closePath()
      context.fillStyle = ridge.fill
      context.fill()

      context.beginPath()
      points.forEach(({ x, y }, index) => {
        if (index === 0) context.moveTo(x, y)
        else context.lineTo(x, y)
      })
      context.strokeStyle = ridge.stroke
      context.lineWidth = 1.35
      context.lineJoin = 'round'
      context.lineCap = 'round'
      context.stroke()

      context.beginPath()
      let tracingSnowline = false
      points.forEach(({ x, y, elevation }) => {
        if (elevation > 0.55) {
          if (!tracingSnowline) context.moveTo(x, y + 2)
          else context.lineTo(x, y + 2)
          tracingSnowline = true
        } else {
          tracingSnowline = false
        }
      })
      context.strokeStyle = 'rgba(255, 247, 232, 0.62)'
      context.lineWidth = 1.15
      context.stroke()
    }

    const animate = (time: number) => {
      draw(time)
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
      if (reducedMotion.matches) draw(0)
    }

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect()
      pointer.target = ((event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5) * 2
    }

    const onMotionChange = () => {
      window.cancelAnimationFrame(animationFrame)
      if (reducedMotion.matches) draw(0)
      else animationFrame = window.requestAnimationFrame(animate)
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
