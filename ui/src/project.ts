// Project files, automatic restore points and native file access.
import { SERVICES, defaultParent, type SceneObject, type ScriptDocument } from './engine'

export const SAVE_KEY = 'nexora-project-autosave'
const VERSIONS_KEY = 'nexora-project-versions'

export type ProjectData = { objects: SceneObject[]; scripts: ScriptDocument[]; world?: string }
export type Version = { time: number; data: ProjectData }

const text = (value: unknown, max: number): value is string => typeof value === 'string' && value.length <= max
const triple = (value: unknown) => Array.isArray(value) && value.length === 3 && value.every(v => Number.isFinite(v))

/** Checks a project file from outside the app. Throws with a readable reason. */
export function parseProject(source: string): ProjectData {
  let file: { format?: unknown; objects?: unknown; scripts?: unknown; world?: unknown }
  try { file = JSON.parse(source) } catch { throw new Error('This is not a NEXORA project file.') }
  if (file?.format !== 'nexora-project' || !Array.isArray(file.objects)) throw new Error('This is not a NEXORA project file.')
  const scripts = Array.isArray(file.scripts) ? file.scripts : []
  if (file.objects.length > 2000 || scripts.length > 200) throw new Error('The project is too large.')
  const ids = new Set<string>()
  const unique = (id: unknown): id is string => text(id, 100) && id !== '' && !ids.has(id) && Boolean(ids.add(id))
  const objects = (file.objects as SceneObject[]).map(o => {
    if (!o || !unique(o.id) || !text(o.name, 100) || !['Cube', 'Sphere', 'Cylinder'].includes(o.type)
      || !triple(o.position) || !triple(o.rotation) || !triple(o.scale)
      || !/^#[0-9a-f]{6}$/i.test(o.color) || !text(o.parentId, 100)) throw new Error('The project has a damaged object.')
    return o
  })
  const checked = (scripts as ScriptDocument[]).map(s => {
    if (!s || !unique(s.id) || !text(s.name, 100) || !text(s.source, 200000)
      || !['Script', 'LocalScript', 'ModuleScript'].includes(s.kind)) throw new Error('The project has a damaged script.')
    const parentId = text(s.parentId, 100) && (SERVICES.includes(s.parentId) || ids.has(s.parentId)) ? s.parentId : defaultParent(s.kind)
    return { ...s, parentId }
  })
  return { objects, scripts: checked, world: text(file.world, 4_000_000) ? file.world : undefined }
}

export function listVersions(): Version[] {
  try {
    const stored = JSON.parse(localStorage.getItem(VERSIONS_KEY) ?? '[]')
    return Array.isArray(stored) ? stored : []
  } catch { return [] }
}

/** Keeps the current save as a restore point (newest first, at most 8, no repeats). */
export function keepVersion() {
  try {
    const saved = localStorage.getItem(SAVE_KEY)
    if (!saved) return
    const { objects, scripts = [], world } = JSON.parse(saved) as ProjectData
    const data = { objects, scripts, world }
    const versions = listVersions()
    if (versions[0] && JSON.stringify(versions[0].data) === JSON.stringify(data)) return
    let next = [{ time: Date.now(), data }, ...versions].slice(0, 8)
    while (next.length) {
      try { localStorage.setItem(VERSIONS_KEY, JSON.stringify(next)); return } catch { next = next.slice(0, -1) }
    }
  } catch { /* a damaged save is kept aside at startup instead */ }
}

/** Loads the saved world into the engine before the UI reads the scene. Runs once. */
export function restoreSavedWorld() {
  try {
    const saved = localStorage.getItem(SAVE_KEY)
    if (!saved) return
    try {
      const data = JSON.parse(saved) as ProjectData
      if (data.world) window.NexoraAndroid?.loadWorld?.(data.world)
      keepVersion()
    } catch {
      // Never let a fresh project overwrite a save that could not be read.
      localStorage.setItem('nexora-project-damaged', saved)
    }
  } catch { /* storage unavailable */ }
}

export function saveFile(name: string, content: string) {
  if (window.NexoraAndroid?.saveFile) { window.NexoraAndroid.saveFile(name, content); return }
  const url = URL.createObjectURL(new Blob([content], { type: 'application/json' }))
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = name
  anchor.click()
  URL.revokeObjectURL(url)
}

export function openFile(onText: (source: string) => void) {
  window.nexoraFileOpened = onText
  if (window.NexoraAndroid?.openFile) { window.NexoraAndroid.openFile(); return }
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.nexora,.json'
  input.onchange = () => { void input.files?.[0]?.text().then(onText) }
  input.click()
}
