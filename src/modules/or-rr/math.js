export function initialState() {
  return {
    or: 6.03,
    p: 0.123,
    visible: { risk: true, ref: true, rr: true, or: true },
  }
}

export function limit(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

export function calc(or, p) {
  const q = p === 1 ? 1 : (p * or) / (1 + (or - 1) * p)
  return { p, q, rr: p === 0 ? null : q / p, rd: q - p }
}

export function prob(value, complement = false) {
  // Complement the rounded percentage so both cells in a group add up to one.
  const rounded = Math.round(value * 100)
  const hundredths = complement ? 100 - rounded : rounded
  if (complement) value = 1 - value
  if (hundredths === 0 && value > 0) return '<0.01'
  if (hundredths === 100 && value < 1) return '>0.99'
  return (hundredths / 100).toFixed(2)
}

export function probabilityLabel(symbol, formatted) {
  return `${symbol} ${/^[<>]/.test(formatted) ? '' : '= '}${formatted}`
}

export function signed(value) {
  return (Math.abs(value) < 0.00005 ? '' : value > 0 ? '+' : '−') + (Math.abs(value) * 100).toFixed(2)
}

export function display(values) {
  return {
    p: prob(values.p),
    q: prob(values.q),
    rr: values.rr === null ? '未定义' : values.rr.toFixed(2),
    rd: signed(values.rd),
  }
}

export function rrScale(or) {
  const lo = Math.min(or, 1)
  const hi = Math.max(or, 1)
  const span = Math.max(0.2, hi - lo)
  const rough = span / 4
  const magnitude = 10 ** Math.floor(Math.log10(rough))
  const step = [1, 2, 2.5, 5, 10].map((k) => k * magnitude).find((k) => k >= rough - 1e-10) || 10 * magnitude
  const bottom = or >= 1.2 ? 1 : Math.max(0, Math.floor((Math.min(0.92, lo) + 1e-9) / step) * step)
  const top = or <= 0.8 ? 1 : Math.ceil((Math.max(1.08, hi) - 1e-9) / step) * step
  const ticks = []
  if (bottom === 1 && step > 1) ticks.push(1)
  for (let n = 0; (bottom === 1 && step > 1 ? step : bottom) + n * step <= top + 1e-8; n += 1) {
    ticks.push(+((bottom === 1 && step > 1 ? step : bottom) + n * step).toFixed(4))
  }
  if (!ticks.includes(1) && ticks.every((tick) => Math.abs(1 - tick) >= step * 0.49)) ticks.push(1)
  return { lo: bottom, hi: top, ticks }
}
