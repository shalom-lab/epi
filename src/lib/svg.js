export function svgEl(tag, attrs = {}, text) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag)
  for (const [key, val] of Object.entries(attrs)) node.setAttribute(key, String(val))
  if (text !== undefined) node.textContent = text
  return node
}

export function add(parent, tag, attrs, text) {
  const node = svgEl(tag, attrs, text)
  parent.appendChild(node)
  return node
}

export function line(parent, x1, y1, x2, y2, stroke, attrs = {}) {
  return add(parent, 'line', { x1, y1, x2, y2, stroke, ...attrs })
}

export function text(parent, x, y, value, attrs = {}) {
  return add(parent, 'text', { x, y, 'text-anchor': 'middle', ...attrs }, value)
}
