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
const clean = (text: string) => text.replace(/[\x1e\x1f]/g, ' ')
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

export const hasEngine = () => Boolean(window.NexoraAndroid?.syncScene)

/** Sends the proposed scene to the engine and returns what the engine now holds. */
export function syncScene(next: SceneObject[]): SceneObject[] {
  if (!window.NexoraAndroid?.syncScene) return next
  const records = next.map(o => [
    o.id, o.parentId, clean(o.name), SHAPES[o.type] ?? 'Block', o.color,
    ...o.position, ...o.rotation.map(degrees), ...o.scale, o.className ?? 'Part'
  ].join('\x1f')).join('\x1e')
  try {
    const reply = window.NexoraAndroid.syncScene(records)
    return reply ? fromEngine((JSON.parse(reply) as { objects: EngineObject[] }).objects, next) : next
  } catch {
    return next
  }
}

export function runScript(source: string, current: SceneObject[]) {
  const reply = window.NexoraAndroid?.runLuau?.(source)
  if (!reply) return null
  const result = JSON.parse(reply) as { ok: boolean; output: string; objects: EngineObject[] }
  return { ok: result.ok, output: result.output, objects: fromEngine(result.objects, current) }
}

export type RigPart = {
  id: string; name: string; className: string; shape: string; color: string
  position: Triple; rotation: Triple; size: Triple; transparency: number
}
export type PlayState = {
  ok: boolean; grounded: boolean; respawns: number; walkSpeed: number; jumpPower: number
  root: string; feet: Triple; character: RigPart[]; world?: RigPart[]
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
