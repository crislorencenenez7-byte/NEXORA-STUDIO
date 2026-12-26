import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { playCommand, type PlayState, type RigPart } from './engine'
import './PlayMode.css'

function makeMesh(part: RigPart) {
  const geometry = part.shape === 'Ball' ? new THREE.SphereGeometry(0.5, 24, 16)
    : part.shape === 'Cylinder' ? new THREE.CylinderGeometry(0.5, 0.5, 1, 24)
    : new THREE.BoxGeometry(1, 1, 1)
  const material = new THREE.MeshStandardMaterial({ color: part.color })
  const mesh = new THREE.Mesh(geometry, material)
  mesh.visible = part.transparency < 1
  mesh.castShadow = mesh.receiveShadow = true
  place(mesh, part)
  return mesh
}

function place(mesh: THREE.Mesh, part: RigPart) {
  const toRadians = Math.PI / 180
  mesh.position.set(...part.position)
  mesh.rotation.set(part.rotation[0] * toRadians, part.rotation[1] * toRadians, part.rotation[2] * toRadians)
  mesh.scale.set(...part.size)
}

// With `game` set, the editor controls are hidden and a player menu is shown instead.
export default function PlayMode({ onStop, game = false, extra }: { onStop: () => void; game?: boolean; extra?: React.ReactNode }) {
  const [menu, setMenu] = useState(false)
  const paused = useRef(false)
  const respawn = useRef(false)
  const hostRef = useRef<HTMLDivElement>(null)
  const stick = useRef({ x: 0, y: 0 })
  const jump = useRef(false)
  const [knob, setKnob] = useState({ x: 0, y: 0 })
  const [state, setState] = useState<PlayState | null>(null)
  const [showTree, setShowTree] = useState(false)
  const [selected, setSelected] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [output, setOutput] = useState<string[]>([])

  useEffect(() => {
    const host = hostRef.current
    const start = playCommand('start')
    if (!host || !start) { setError('The engine could not start Play Mode.'); return }

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true })
    } catch {
      setError('3D graphics are not available.')
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#9bd5f5')
    scene.add(new THREE.HemisphereLight('#ffffff', '#667788', 1.8))
    const sun = new THREE.DirectionalLight('#ffffff', 1.6)
    sun.position.set(20, 40, 15)
    scene.add(sun)
    const camera = new THREE.PerspectiveCamera(65, 1, 0.1, 1000)

    let scenery: THREE.Mesh[] = []
    const byId = new Map<string, { mesh: THREE.Mesh; shape: string }>()
    const dispose = (mesh: THREE.Mesh) => {
      scene.remove(mesh)
      mesh.geometry.dispose()
      ;(mesh.material as THREE.Material).dispose()
    }
    // Scripts can change the world, so the engine resends it when it differs.
    // Meshes are updated in place; recreating them every frame is too slow on a phone.
    const rebuild = (parts: RigPart[]) => {
      const seen = new Set<string>()
      scenery = parts.map(part => {
        seen.add(part.id)
        let entry = byId.get(part.id)
        if (entry && entry.shape !== part.shape) { dispose(entry.mesh); entry = undefined }
        if (!entry) {
          entry = { mesh: makeMesh(part), shape: part.shape }
          byId.set(part.id, entry)
          scene.add(entry.mesh)
        } else {
          place(entry.mesh, part)
          entry.mesh.visible = part.transparency < 1
          ;(entry.mesh.material as THREE.MeshStandardMaterial).color.set(part.color)
        }
        return entry.mesh
      })
      byId.forEach((entry, id) => { if (!seen.has(id)) { dispose(entry.mesh); byId.delete(id) } })
    }
    const report = (state: PlayState) => {
      const lines = state.output?.split('\n').filter(Boolean)
      if (lines?.length) setOutput(previous => [...previous, ...lines].slice(-6))
      if (state.world) rebuild(state.world)
    }
    report(start)
    const rig = new Map(start.character.filter(part => part.className === 'Part').map(part => [part.id, makeMesh(part)]))
    rig.forEach(mesh => scene.add(mesh))
    setState(start)

    let yaw = 0, pitch = 0.35, distance = 16
    const keys = new Set<string>()
    const pointers = new Map<number, { x: number; y: number }>()

    const onKey = (event: KeyboardEvent) => {
      const typing = (event.target as HTMLElement)?.tagName === 'INPUT'
      const key = event.code
      if (typing || !['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space'].includes(key)) return
      event.preventDefault()
      if (event.type === 'keydown') keys.add(key); else keys.delete(key)
    }
    const release = () => { keys.clear(); jump.current = false; stick.current = { x: 0, y: 0 }; setKnob({ x: 0, y: 0 }) }
    const canvas = renderer.domElement
    const down = (e: PointerEvent) => { canvas.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }) }
    const up = (e: PointerEvent) => { pointers.delete(e.pointerId) }
    const zoom = (amount: number) => { distance = Math.min(40, Math.max(6, distance * amount)) }
    const move = (e: PointerEvent) => {
      const last = pointers.get(e.pointerId)
      if (!last) return
      const other = [...pointers].find(([id]) => id !== e.pointerId)?.[1]
      if (other) {
        const before = Math.hypot(last.x - other.x, last.y - other.y)
        const after = Math.hypot(e.clientX - other.x, e.clientY - other.y)
        if (after > 1) zoom(before / after)
      } else {
        yaw -= (e.clientX - last.x) * 0.008
        pitch = Math.min(1.3, Math.max(-0.2, pitch + (e.clientY - last.y) * 0.006))
      }
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY })
    }
    const wheel = (e: WheelEvent) => { e.preventDefault(); zoom(e.deltaY > 0 ? 1.1 : 0.9) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', onKey)
    window.addEventListener('blur', release)
    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointercancel', up)
    canvas.addEventListener('wheel', wheel, { passive: false })

    const resize = () => {
      renderer.setSize(host.clientWidth, host.clientHeight)
      camera.aspect = host.clientWidth / Math.max(host.clientHeight, 1)
      camera.updateProjectionMatrix()
    }
    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(host)

    const ray = new THREE.Raycaster()
    const target = new THREE.Vector3()
    const offset = new THREE.Vector3()
    let previous = performance.now(), frame = 0, lastUi = 0

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop)
      const seconds = Math.min((now - previous) / 1000, 0.1)
      previous = now
      if (paused.current) return
      if (respawn.current) {
        respawn.current = false
        const state = playCommand('respawn')
        if (state) report(state)
      }
      const right = stick.current.x + (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0)
      const forward = -stick.current.y + (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0)
      const moveX = -Math.sin(yaw) * forward + Math.cos(yaw) * right
      const moveZ = -Math.cos(yaw) * forward - Math.sin(yaw) * right
      const next = playCommand('step', seconds, moveX, moveZ, jump.current || keys.has('Space') ? 1 : 0)
      if (!next) return
      report(next)
      next.character.forEach(part => { const mesh = rig.get(part.id); if (mesh) place(mesh, part) })
      if (now - lastUi > 150) { setState(next); lastUi = now }

      target.set(next.feet[0], next.feet[1] + 4, next.feet[2])
      offset.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch))
      ray.set(target, offset)
      ray.far = distance
      const hit = ray.intersectObjects(scenery)[0]
      camera.position.copy(target).addScaledVector(offset, hit ? Math.max(hit.distance - 0.3, 1) : distance)
      camera.lookAt(target)
      renderer.render(scene, camera)
    }
    frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keyup', onKey)
      window.removeEventListener('blur', release)
      ;[...scenery, ...rig.values()].forEach(dispose)
      renderer.dispose()
      canvas.remove()
      playCommand('stop')
    }
  }, [])

  const joystick = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    const box = event.currentTarget.getBoundingClientRect()
    let x = (event.clientX - box.left - box.width / 2) / (box.width / 2)
    let y = (event.clientY - box.top - box.height / 2) / (box.height / 2)
    const length = Math.hypot(x, y)
    if (length > 1) { x /= length; y /= length }
    stick.current = { x, y }
    setKnob({ x, y })
  }
  const letGo = () => { stick.current = { x: 0, y: 0 }; setKnob({ x: 0, y: 0 }) }
  const picked = state?.character.find(part => part.id === selected)
  const humanoid = picked?.className === 'Humanoid'
  const format = (values: number[]) => values.map(v => v.toFixed(1)).join(', ')

  return (
    <div className="play-mode">
      <div className="play-canvas" ref={hostRef} />
      <div className="play-bar">
        {extra}
        {game ? <button aria-label="Menu" onClick={() => { paused.current = true; setMenu(true) }}>☰</button> : <>
          <span className="play-badge">● PLAY MODE</span>
          <button onClick={() => setShowTree(v => !v)}>Explorer</button>
          <button className="play-stop" onClick={onStop}>■ Stop</button>
        </>}
      </div>
      {menu && (
        <div className="play-menu" role="dialog" aria-label="Game menu">
          <button onClick={() => { paused.current = false; setMenu(false) }}>▶ Resume</button>
          <button onClick={() => { respawn.current = true; paused.current = false; setMenu(false) }}>↺ Respawn</button>
          <button className="play-stop" onClick={onStop}>✕ Leave</button>
        </div>
      )}
      {error && <div className="play-error">{error}</div>}
      {output.length > 0 && <pre className="play-output">{output.join('\n')}</pre>}
      {showTree && state && (
        <aside className="play-tree">
          <div>▾ Workspace</div>
          <div className="play-node depth-1">▾ Player</div>
          {state.character.map(part => (
            <button key={part.id} className={part.id === selected ? 'play-node depth-2 selected' : 'play-node depth-2'}
              onClick={() => setSelected(part.id)}>{part.name}</button>
          ))}
          {picked && (
            <div className="play-properties">
              <b>{picked.name}</b> <small>{picked.className}</small>
              {humanoid ? (['walkSpeed', 'jumpPower'] as const).map(key => (
                <label key={key}>{key === 'walkSpeed' ? 'WalkSpeed' : 'JumpPower'}
                  <input type="number" key={state[key]} defaultValue={state[key]} onBlur={e => {
                    const value = Number(e.target.value)
                    const next = playCommand('tune', key === 'walkSpeed' ? value : state.walkSpeed, key === 'jumpPower' ? value : state.jumpPower)
                    if (next) setState(next)
                  }} />
                </label>
              )) : <>
                <div>Position {format(picked.position)}</div>
                <div>Size {format(picked.size)}</div>
              </>}
            </div>
          )}
        </aside>
      )}
      <div className="play-joystick" aria-label="Move"
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); joystick(e) }}
        onPointerMove={joystick} onPointerUp={letGo} onPointerCancel={letGo}>
        <div style={{ transform: `translate(${knob.x * 34}px, ${knob.y * 34}px)` }} />
      </div>
      <button className="play-jump"
        onPointerDown={e => { e.currentTarget.setPointerCapture(e.pointerId); jump.current = true }}
        onPointerUp={() => { jump.current = false }} onPointerCancel={() => { jump.current = false }}>Jump</button>
    </div>
  )
}
