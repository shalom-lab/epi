import { add, line, text } from '../../lib/svg.js'
import { calc, limit, prob, probabilityLabel, rrScale } from './math.js'

const GREEN = '#0a7d6e'
const BLUE = '#4f63c6'
const ORANGE = '#c45a18'
const GRAY = '#879aa6'

export function drawPlot(svg, kind, state, width, height) {
  const rr = kind === 'rr'
  const visible = state.visible
  const or = state.or
  const color = rr ? BLUE : GREEN
  const main = rr ? visible.rr : visible.risk
  const ref = rr ? visible.or : visible.ref
  const W = width
  const H = height
  const L = W < 400 ? 39 : 48
  const R = W - 15
  const T = 15
  const B = H - 43
  const scale = rr ? rrScale(or) : { lo: 0, hi: 1, ticks: [0, 0.2, 0.4, 0.6, 0.8, 1] }
  const x = (p) => L + p * (R - L)
  const y = (n) => B - ((n - scale.lo) / (scale.hi - scale.lo)) * (B - T)
  const value = (p) => (rr ? (p === 1 ? 1 : or / (1 + (or - 1) * p)) : calc(or, p).q)
  const baseline = (p) => (rr ? or : p)
  const range = W < 385 ? [0, 0.25, 0.5, 0.75, 1] : [0, 0.2, 0.4, 0.6, 0.8, 1]

  svg.replaceChildren()
  svg.setAttribute('viewBox', [0, 0, W, H].join(' '))
  svg.setAttribute(
    'aria-label',
    rr ? '相对风险随对照组风险的变化，虚线为给定 OR' : '暴露组风险随对照组风险的变化，虚线为两组风险相等',
  )

  for (const tick of range) {
    line(svg, x(tick), T, x(tick), B, '#e7efec')
    text(svg, x(tick), B + 17, String(tick))
  }
  for (const n of scale.ticks) {
    line(svg, L, y(n), R, y(n), rr && n === 1 ? '#c5d5d0' : '#e4eeea')
    text(svg, L - 11, y(n) + 4, String(n), { 'text-anchor': 'end' })
  }
  text(svg, (L + R) / 2, H - 4, '对照组风险 p₀', { class: 'axis' })

  const samples = Math.max(400, Math.floor(W))
  const points = Array.from({ length: samples + 1 }, (_, i) => {
    const p = i / samples
    return `${x(p).toFixed(2)} ${y(value(p)).toFixed(2)}`
  })
  const path = `M${points.join('L')}`
  if (main && ref) {
    const fill = path + (rr ? `L${R} ${y(or)}L${L} ${y(or)}` : `L${R} ${B}L${L} ${B}`) + 'Z'
    add(svg, 'path', { d: fill, fill: color, 'fill-opacity': rr ? 0.07 : 0.1 })
  }
  if (ref) line(svg, L, y(baseline(0)), R, y(baseline(1)), GRAY, { 'stroke-width': 1.6, 'stroke-dasharray': '6 5' })
  if (main) add(svg, 'path', { d: path, fill: 'none', stroke: color, 'stroke-width': 2.8, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' })
  if (rr && main) add(svg, 'circle', { cx: L, cy: y(or), r: 4, fill: 'white', stroke: color, 'stroke-width': 1.8 })

  const chosen = add(svg, 'g', { 'data-layer': 'selection' })
  const hover = add(svg, 'g', { 'data-layer': 'preview', 'pointer-events': 'none' })

  function mark(p, preview = false) {
    const layer = preview ? hover : chosen
    layer.replaceChildren()
    if (p === null || (!ref && !main)) return
    const a = x(p)
    const b = y(value(p))
    const c = y(baseline(p))
    const paint = preview ? ORANGE : color
    const close = preview && Math.abs(a - x(state.p)) < 8
    line(layer, a, T, a, B, preview ? ORANGE : '#667e8c', {
      'stroke-width': preview ? 1.5 : 1.1,
      'stroke-dasharray': preview ? '5 4' : '3 4',
      opacity: preview ? 0.94 : 0.74,
    })
    if (main && ref && !preview && Math.abs(c - b) > 5) line(layer, a, b, a, c, color, { 'stroke-width': 2.5, opacity: 0.65 })
    if (!preview && main && (!rr || p > 0)) line(layer, L, b, a, b, GRAY, { 'stroke-dasharray': '3 4', opacity: 0.7 })
    if (ref && (!main || Math.abs(c - b) > 8)) {
      const size = close ? 6 : 4
      add(layer, 'rect', {
        x: a - size,
        y: c - size,
        width: 2 * size,
        height: 2 * size,
        fill: preview ? 'none' : 'white',
        stroke: preview ? ORANGE : GRAY,
        'stroke-width': 1.8,
        rx: 1,
      })
    }
    if (main && (!rr || p !== 0)) {
      if (!preview) add(layer, 'circle', { cx: a, cy: b, r: 10, fill: paint, opacity: 0.12 })
      add(layer, 'circle', {
        cx: a,
        cy: b,
        r: close ? 8 : 5.8,
        fill: preview ? 'none' : paint,
        stroke: preview ? paint : 'white',
        'stroke-width': preview ? 2.4 : 1.7,
      })
    }
    if (preview || !main) return
    const right = a - L < 102 ? true : R - a < 102 ? false : rr ? or >= 1 : or < 1
    const label = (yy, str, side = right) =>
      text(layer, a + (side ? 12 : -12), yy, str, { class: 'label', 'text-anchor': side ? 'start' : 'end' })
    const high = b < T + 26
    const primaryY = high || (!rr && or < 1 && b < B - 24) ? b + 22 : b - 12
    label(primaryY, rr ? (p === 0 ? 'RR 未定义' : `RR = ${value(p).toFixed(2)}`) : probabilityLabel('p₁', prob(value(p))))
    if (!rr) {
      let second = limit(c + (c >= b ? 19 : -12), T + 5, B - 3)
      if (Math.abs(second - primaryY) < 18) second = primaryY + (primaryY + 19 > B ? -19 : 19)
      label(second, probabilityLabel('p₀', prob(p)), a - L < 102 ? true : R - a < 102 ? false : or >= 1)
    }
  }

  mark(state.p)
  const hit = add(svg, 'rect', {
    x: L - 6,
    y: T - 7,
    width: R - L + 12,
    height: B - T + 14,
    fill: 'transparent',
    style: 'cursor:crosshair',
    'data-hit': 'true',
  })

  return {
    mark,
    hit,
    fromEvent(event) {
      const rect = svg.getBoundingClientRect()
      return limit((((event.clientX - rect.left) * W) / rect.width - L) / (R - L), 0, 1)
    },
  }
}
