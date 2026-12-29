import { useEffect, useRef } from 'react'
import { drawPlot } from './drawPlot.js'

export function PlotFigure({ kind, state, hoverP, onHover, onSelect }) {
  const boxRef = useRef(null)
  const svgRef = useRef(null)
  const viewRef = useRef(null)
  const hoverRef = useRef(hoverP)
  const stateRef = useRef(state)
  const onHoverRef = useRef(onHover)
  const onSelectRef = useRef(onSelect)

  hoverRef.current = hoverP
  stateRef.current = state
  onHoverRef.current = onHover
  onSelectRef.current = onSelect

  useEffect(() => {
    const box = boxRef.current
    const svg = svgRef.current
    if (!box || !svg) return undefined

    const paint = () => {
      const width = svg.clientWidth
      const height = svg.clientHeight
      if (width < 150 || height < 110) return
      const view = drawPlot(svg, kind, stateRef.current, width, height)
      viewRef.current = view
      if (hoverRef.current !== null) view.mark(hoverRef.current, true)
    }

    paint()
    let frame = 0
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(paint)
    })
    observer.observe(box)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [kind, state])

  useEffect(() => {
    viewRef.current?.mark(hoverP, true)
  }, [hoverP])

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return undefined

    let origin = null
    let longPress = false
    let pressed = null
    let timer = 0
    let ignoreClickUntil = 0

    const read = (event) => viewRef.current?.fromEvent(event)

    const onMove = (event) => {
      if (!viewRef.current) return
      if (event.pointerType === 'touch') {
        if (longPress) onHoverRef.current(read(event))
        else if (origin && Math.hypot(event.clientX - origin.x, event.clientY - origin.y) > 8) clearTimeout(timer)
      } else if (event.target.hasAttribute?.('data-hit')) onHoverRef.current(read(event))
      else if (hoverRef.current !== null) onHoverRef.current(null)
    }

    const onDown = (event) => {
      pressed = event.target.hasAttribute?.('data-hit') ? read(event) : null
      if (event.pointerType !== 'touch' || !event.target.hasAttribute?.('data-hit')) return
      longPress = false
      origin = { x: event.clientX, y: event.clientY }
      clearTimeout(timer)
      timer = window.setTimeout(() => {
        longPress = true
        onHoverRef.current(read(event))
      }, 390)
    }

    const finish = (event) => {
      clearTimeout(timer)
      origin = null
      if (longPress) {
        ignoreClickUntil = performance.now() + 600
        longPress = false
      }
      if (event.type !== 'pointerup' || event.pointerType === 'touch') onHoverRef.current(null)
    }

    const onClick = (event) => {
      if (!event.target.hasAttribute?.('data-hit') || performance.now() < ignoreClickUntil) return
      const next = Math.round((pressed ?? read(event)) * 1000) / 1000
      pressed = null
      onSelectRef.current(next)
    }

    const onMenu = (event) => {
      if (origin || longPress) event.preventDefault()
    }

    svg.addEventListener('pointermove', onMove)
    svg.addEventListener('pointerdown', onDown)
    svg.addEventListener('pointerleave', finish)
    svg.addEventListener('pointercancel', finish)
    svg.addEventListener('pointerup', finish)
    svg.addEventListener('click', onClick)
    svg.addEventListener('contextmenu', onMenu)

    return () => {
      clearTimeout(timer)
      svg.removeEventListener('pointermove', onMove)
      svg.removeEventListener('pointerdown', onDown)
      svg.removeEventListener('pointerleave', finish)
      svg.removeEventListener('pointercancel', finish)
      svg.removeEventListener('pointerup', finish)
      svg.removeEventListener('click', onClick)
      svg.removeEventListener('contextmenu', onMenu)
    }
  }, [kind])

  return (
    <div ref={boxRef} className="plot-box relative min-h-[180px] flex-1 max-[799px]:min-h-[214px]">
      <svg ref={svgRef} role="img" xmlns="http://www.w3.org/2000/svg" />
    </div>
  )
}
