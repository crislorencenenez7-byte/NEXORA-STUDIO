// Shrinks or grows the whole interface evenly by changing the page's zoom level.
export const UI_SIZES = [
  { label: 'Normal', scale: 1 },
  { label: 'Small', scale: 0.8 },
  { label: 'Tiny', scale: 0.67 }
]
const KEY = 'nexora-ui-size'

export function savedSize() {
  try {
    const stored = Number(localStorage.getItem(KEY) ?? 1)
    return UI_SIZES[stored] ? stored : 1
  } catch {
    return 1
  }
}

export function saveSize(index: number) {
  try { localStorage.setItem(KEY, String(index)) } catch { /* keep it for this session only */ }
}

export function applyScale(scale: number) {
  document.querySelector('meta[name="viewport"]')?.setAttribute('content',
    `width=device-width, initial-scale=${scale}, minimum-scale=${scale}, maximum-scale=${scale}, user-scalable=no`)
}
