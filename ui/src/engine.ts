// Bridge to the native C++ DataModel. Without it (a plain browser) the UI keeps its own objects.
export type SceneObject = {
  id: string
  name: string
  type: 'Cube' | 'Sphere' | 'Cylinder'
  position: [number, number, number]
  rotation: [number, number, number] // radians in the UI, degrees in the engine
  scale: [number, number, number]
  color: string
  parentId: string
  className?: 'SpawnLocation'
}

type Triple = [number, number, number]
type EngineObject = { id: string; parentId: string; name: string; shape: string; color: string; position: Triple; rotation: Triple; size: Triple; className: string }

const SHAPES = { Cube: 'Block', Sphere: 'Ball', Cylinder: 'Cylinder' } as const
const TYPES: Record<string, SceneObject['type']> = { Block: 'Cube', Ball: 'Sphere', Cylinder: 'Cylinder' }
const clean = (text: string) => text.replace(/[\x1d\x1e\x1f]/g, ' ')
const cleanSource = (text: string) => text.replace(/[\x1d\x1e\x1f]/g, '')
const degrees = (value: number) => value * 180 / Math.PI
const radians = (value: number) => value * Math.PI / 180
// Removes the tiny error left by the degree conversion, so Undo compares equal states.
const tidy = (value: number) => Math.round(value * 1e9) / 1e9

function fromEngine(items: EngineObject[], order: SceneObject[]): SceneObject[] {
  const rank = new Map(order.map((item, index) => [item.id, index]))
  return items
    .map(item => {
      const sent = order[rank.get(item.id) ?? -1]
      const rotation = item.rotation.map(radians) as Triple
      return {
        id: item.id,
        name: item.name,
        type: TYPES[item.shape] ?? 'Cube',
        position: item.position,
        rotation: sent && rotation.every((v, i) => Math.abs(v - sent.rotation[i]) < 1e-9) ? sent.rotation : rotation.map(tidy) as Triple,
        scale: item.size,
        color: item.color,
        parentId: item.parentId,
        ...(item.className === 'SpawnLocation' ? { className: 'SpawnLocation' as const } : {})
      }
    })
    .sort((a, b) => (rank.get(a.id) ?? order.length) - (rank.get(b.id) ?? order.length))
}

export type ScriptKind = 'Script' | 'LocalScript' | 'ModuleScript'
export type ScriptDocument = { id: string; name: string; kind: ScriptKind; source: string; parentId: string }
export type Scene = { objects: SceneObject[]; scripts: ScriptDocument[] }

export const SERVICES = ['Workspace', 'ReplicatedStorage', 'ServerScriptService', 'ServerStorage', 'StarterPlayerScripts', 'StarterCharacterScripts']
export const defaultParent = (kind: ScriptKind) =>
  kind === 'Script' ? 'ServerScriptService' : kind === 'LocalScript' ? 'StarterPlayerScripts' : 'ReplicatedStorage'

function orderScripts(items: ScriptDocument[], order: ScriptDocument[]) {
  const rank = new Map(order.map((item, index) => [item.id, index]))
  return [...items].sort((a, b) => (rank.get(a.id) ?? order.length) - (rank.get(b.id) ?? order.length))
}

export const hasEngine = () => Boolean(window.NexoraAndroid?.syncScene)

/** Sends the proposed scene to the engine and returns what the engine now holds. */
export function syncScene(next: Scene): Scene {
  // A script goes away with the part that holds it.
  const ids = new Set(next.objects.map(o => o.id))
  const scripts = next.scripts.filter(s => SERVICES.includes(s.parentId) || ids.has(s.parentId))
  const local = { objects: next.objects, scripts }
  if (!window.NexoraAndroid?.syncScene) return local
  const records = next.objects.map(o => [
    o.id, o.parentId, clean(o.name), SHAPES[o.type] ?? 'Block', o.color,
    ...o.position, ...o.rotation.map(degrees), ...o.scale, o.className ?? 'Part'
  ].join('\x1f')).join('\x1e')
  const code = scripts.map(s => [s.id, s.parentId, clean(s.name), s.kind, cleanSource(s.source)].join('\x1f')).join('\x1e')
  try {
    const reply = window.NexoraAndroid.syncScene(`${records}\x1d${code}`)
    if (!reply) return local
    const stored = JSON.parse(reply) as { objects: EngineObject[]; scripts: ScriptDocument[] }
    return { objects: fromEngine(stored.objects, next.objects), scripts: orderScripts(stored.scripts, scripts) }
  } catch {
    return local
  }
}

export function runScript(script: ScriptDocument, current: Scene) {
  const reply = window.NexoraAndroid?.runLuau?.(`${script.id}\x1d${script.source}`)
  if (!reply) return null
  const result = JSON.parse(reply) as { ok: boolean; output: string; objects: EngineObject[]; scripts: ScriptDocument[] }
  return {
    ok: result.ok, output: result.output,
    objects: fromEngine(result.objects, current.objects), scripts: orderScripts(result.scripts, current.scripts)
  }
}

export type RigPart = {
  id: string; name: string; className: string; shape: string; color: string
  position: Triple; rotation: Triple; size: Triple; transparency: number
}
export type PlayState = {
  ok: boolean; grounded: boolean; respawns: number; walkSpeed: number; jumpPower: number
  root: string; feet: Triple; character: RigPart[]; world?: RigPart[]; output?: string
}

export const canPlay = () => Boolean(window.NexoraAndroid?.play)

/** Sends one play-test command to the engine. Returns null if it failed. */
export function playCommand(...fields: (string | number)[]): PlayState | null {
  try {
    const reply = window.NexoraAndroid?.play?.(fields.join('\x1f'))
    const state = reply ? JSON.parse(reply) as PlayState : null
    return state?.ok ? state : null
  } catch {
    return null
  }
}
