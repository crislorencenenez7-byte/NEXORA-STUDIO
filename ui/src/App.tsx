import { useCallback, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js'
import {
  Box, Circle, Cylinder, Trash2, Plus, Search,
  Layers, Settings2, Play, Save, Grid3X3,
  Move3D, Rotate3D, Maximize, Terminal, ChevronDown,
  MousePointer2, Folder, Eye, Code2
} from 'lucide-react'
import './App.css'
import LoadingScreen from './LoadingScreen'

type ObjectType = 'Cube' | 'Sphere' | 'Cylinder'

declare global {
  interface Window {
    NexoraAndroid?: { onPageReady: () => void; downloadUpdate: () => void }
    onNexoraUpdateAvailable?: (version: string) => void
    onNexoraUpdateStatus?: (status: string, progress: number) => void
  }
}

type SceneObject = {
  id: string
  name: string
  type: ObjectType
  position: [number, number, number]
  scale: [number, number, number]
  color: string
  parentId: string
}

const initialObjects: SceneObject[] = [
  {
    id: 'base',
    name: 'Baseplate',
    type: 'Cube',
    position: [0, -0.25, 0],
    scale: [32, 0.5, 32],
    color: '#737b83',
    parentId: 'workspace'
  },
  {
    id: 'part-1',
    name: 'Part',
    type: 'Cube',
    position: [0, 0.62, 0],
    scale: [1, 1, 1],
    color: '#3988d8',
    parentId: 'workspace'
  }
]

function App() {
  const studioRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const meshMap = useRef<Map<string, THREE.Mesh>>(new Map())
  const transformRef = useRef<TransformControls | null>(null)
  const playerRef = useRef<THREE.Group | null>(null)
  const isPlayingRef = useRef(false)
  const joystickRef = useRef({ x: 0, y: 0 })
  const [isPlaying, setIsPlaying] = useState(false)
  const [joystickPosition, setJoystickPosition] = useState({ x: 0, y: 0 })
  const [objects, setObjects] = useState<SceneObject[]>(initialObjects)
  const [selectedId, setSelectedId] = useState('part-1')
  const [logs, setLogs] = useState<string[]>(['NEXORA Studio initialized.', '3D viewport ready.'])
  const [activeTab, setActiveTab] = useState('Home')
  const [activeTool, setActiveTool] = useState('Select')
  const [search, setSearch] = useState('')
  const [showLoading, setShowLoading] = useState(true)
  const [updateVersion, setUpdateVersion] = useState<string | null>(null)
  const [updateStatus, setUpdateStatus] = useState('Ready to download')
  const [updateProgress, setUpdateProgress] = useState(0)

  useEffect(() => {
    window.onNexoraUpdateAvailable = (version: string) => {
      setUpdateVersion(version)
    }

    window.onNexoraUpdateStatus = (status: string, progress: number) => {
      setUpdateStatus(status)
      setUpdateProgress(Math.max(0, Math.min(100, progress)))
    }

    // Tell Android that React is ready to receive the pending update.
    window.NexoraAndroid?.onPageReady()

    return () => {
      delete window.onNexoraUpdateAvailable
      delete window.onNexoraUpdateStatus
    }
  }, [])

  const startUpdate = () => {
    if (window.NexoraAndroid?.downloadUpdate) {
      window.NexoraAndroid.downloadUpdate()
    } else {
      log('APK update is available in the Android app only.')
    }
  }


  // Measure the actual available Studio dimensions.
  useEffect(() => {
    const root = studioRef.current
    if (!root) return

    const updateSize = () => {
      const width = root.clientWidth
      const height = root.clientHeight
      if (!width || !height) return

      const scale = Math.min(width / 1280, height / 800)

      root.style.setProperty('--nx-width', `${width}px`)
      root.style.setProperty('--nx-height', `${height}px`)
      root.style.setProperty('--nx-scale', String(
        Math.max(0.65, Math.min(1.25, scale))
      ))
    }

    const observer = new ResizeObserver(updateSize)
    observer.observe(root)
    updateSize()

    return () => observer.disconnect()
  }, [showLoading])

  const selected = objects.find(obj => obj.id === selectedId)

  const log = useCallback((message: string) => {
    setLogs(previous => [...previous.slice(-80), message])
  }, [])

  const addObject = useCallback((type: ObjectType, parentId = 'workspace') => {
    const id = `object-${Date.now()}-${Math.floor(Math.random() * 1000)}`
    const count = objects.filter(obj => obj.type === type).length + 1
    const parent = objects.find(obj => obj.id === parentId)
    const position: [number, number, number] = parent
      ? [parent.position[0], parent.position[1] + 1.5, parent.position[2]]
      : [0, 0.5, 0]
    const newObject: SceneObject = {
      id,
      name: type === 'Cube' ? 'Part' : `${type}${count}`,
      type,
      position,
      scale: [1, 1, 1],
      color: '#3988d8',
      parentId
    }
    setObjects(previous => [...previous, newObject])
    setSelectedId(id)
    log(`Inserted ${newObject.name}`)
  }, [objects, log])

  const deleteSelected = useCallback(() => {
    if (!selected) return
    if (selected.name === 'Baseplate') {
      log('Baseplate cannot be deleted in this prototype.')
      return
    }
    setObjects(previous => previous
      .filter(obj => obj.id !== selectedId)
      .map(obj => obj.parentId === selectedId
        ? { ...obj, parentId: selected.parentId }
        : obj))
    log(`Deleted ${selected.name}`)
    setSelectedId('base')
  }, [selected, selectedId, log])

  const updateSelected = useCallback((
    field: 'position' | 'scale',
    axis: number,
    value: number
  ) => {
    setObjects(previous => previous.map(obj => {
      if (obj.id !== selectedId) return obj
      const next = [...obj[field]] as [number, number, number]
      next[axis] = value
      return { ...obj, [field]: next }
    }))
  }, [selectedId])

  useEffect(() => {
    const host = viewportRef.current
    if (!host) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#9bd5f5')
    scene.fog = new THREE.Fog('#9bd5f5', 85, 180)

    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1000)
    camera.position.set(8, 7, 10)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    host.appendChild(renderer.domElement)

    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.target.set(0, 0, 0)

    const transform = new TransformControls(camera, renderer.domElement)
    scene.add(transform.getHelper())
    transform.addEventListener('dragging-changed', event => {
      controls.enabled = !event.value
    })
    transformRef.current = transform

    scene.add(new THREE.HemisphereLight(0xffffff, 0x45516b, 2))

    const sun = new THREE.DirectionalLight(0xffffff, 2.8)
    sun.position.set(5, 12, 7)
    sun.castShadow = true
    scene.add(sun)

    // Simple preview character for mobile Play mode.
    const player = new THREE.Group()
    const body = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.32, 0.65, 4, 10),
      new THREE.MeshStandardMaterial({ color: '#2878d0', roughness: 0.7 })
    )
    body.position.y = 0.82
    body.castShadow = true
    player.add(body)

    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.23, 20, 16),
      new THREE.MeshStandardMaterial({ color: '#f0c9a4', roughness: 0.8 })
    )
    head.position.y = 1.48
    head.castShadow = true
    player.add(head)

    player.position.set(0, 0, 3)
    player.visible = false
    scene.add(player)
    playerRef.current = player

    const resize = () => {
      const width = host.clientWidth
      const height = host.clientHeight
      if (!width || !height) return
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(host)

    const raycaster = new THREE.Raycaster()
    const pointer = new THREE.Vector2()

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0 || transform.dragging) return
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects([...meshMap.current.values()])
      if (hits.length) {
        const id = hits[0].object.userData.id as string
        if (id) setSelectedId(id)
      }
    }

    renderer.domElement.addEventListener('pointerdown', onPointerDown)

    let frame = 0
    const clock = new THREE.Clock()
    const animate = () => {
      frame = requestAnimationFrame(animate)
      const delta = Math.min(clock.getDelta(), 0.05)

      if (player.visible && isPlayingRef.current) {
        player.position.x += joystickRef.current.x * 5 * delta
        player.position.z += joystickRef.current.y * 5 * delta
        player.position.x = THREE.MathUtils.clamp(player.position.x, -15, 15)
        player.position.z = THREE.MathUtils.clamp(player.position.z, -15, 15)
      }

      controls.update()
      renderer.render(scene, camera)
    }
    animate()

    const sceneRef = { scene }
    ;(host as HTMLDivElement & { __nexoraScene?: THREE.Scene }).__nexoraScene = sceneRef.scene

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      renderer.domElement.removeEventListener('pointerdown', onPointerDown)
      controls.dispose()
      transform.detach()
      transform.dispose()
      transformRef.current = null
      playerRef.current = null
      meshMap.current.forEach(mesh => {
        mesh.geometry.dispose()
        const material = mesh.material
        if (Array.isArray(material)) material.forEach(m => m.dispose())
        else material.dispose()
      })
      meshMap.current.clear()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [showLoading])

  useEffect(() => {
    const host = viewportRef.current as (HTMLDivElement & {
      __nexoraScene?: THREE.Scene
    }) | null
    const scene = host?.__nexoraScene
    if (!scene) return

    const activeIds = new Set(objects.map(obj => obj.id))

    meshMap.current.forEach((mesh, id) => {
      if (!activeIds.has(id)) {
        scene.remove(mesh)
        mesh.geometry.dispose()
        ;(mesh.material as THREE.Material).dispose()
        meshMap.current.delete(id)
      }
    })

    objects.forEach(obj => {
      let mesh = meshMap.current.get(obj.id)

      if (!mesh) {
        let geometry: THREE.BufferGeometry
        if (obj.type === 'Sphere') {
          geometry = new THREE.SphereGeometry(0.5, 32, 24)
        } else if (obj.type === 'Cylinder') {
          geometry = new THREE.CylinderGeometry(0.5, 0.5, 1, 32)
        } else {
          geometry = new THREE.BoxGeometry(1, 1, 1)
        }

        mesh = new THREE.Mesh(
          geometry,
          new THREE.MeshStandardMaterial({
            color: obj.color,
            roughness: obj.id === 'base' ? 0.9 : 0.65,
            metalness: obj.id === 'base' ? 0 : 0.1
          })
        )

        mesh.userData.id = obj.id
        mesh.castShadow = true
        mesh.receiveShadow = true
        scene.add(mesh)
        meshMap.current.set(obj.id, mesh)
      }

      mesh.position.set(...obj.position)
      mesh.scale.set(...obj.scale)

      const material = mesh.material as THREE.MeshStandardMaterial
      material.emissive.set(obj.id === selectedId ? '#173b62' : '#000000')
    })

    const transform = transformRef.current
    const selectedMesh = meshMap.current.get(selectedId)
    if (transform) {
      if (selectedMesh && activeTool !== 'Select') {
        transform.attach(selectedMesh)
        const mode = activeTool === 'Move' ? 'translate'
          : activeTool === 'Rotate' ? 'rotate' : 'scale'
        transform.setMode(mode)
        transform.setSpace('world')
      } else {
        transform.detach()
      }
    }
  }, [objects, selectedId, activeTool])

  if (showLoading) return <LoadingScreen onComplete={() => setShowLoading(false)} />

  const visibleObjects = objects.filter(obj =>
    obj.name.toLowerCase().includes(search.toLowerCase())
  )

  const renderTree = (parentId: string, depth = 0): React.JSX.Element[] =>
    visibleObjects
      .filter(obj => obj.parentId === parentId)
      .map(obj => (
        <div className="tree-node" key={obj.id}>
          <div className="tree-node-row">
            <button
              className={selectedId === obj.id ? 'tree-item selected' : 'tree-item'}
              style={{ paddingLeft: `${12 + depth * 14}px` }}
              onClick={() => setSelectedId(obj.id)}
            >
              {obj.type === 'Sphere' ? <Circle size={14} /> : obj.type === 'Cylinder' ? <Cylinder size={14} /> : <Box size={14} />}
              <span>{obj.name}</span>
            </button>
            <button className="tree-add" title={`Add child to ${obj.name}`} onClick={() => addObject('Cube', obj.id)}><Plus size={13} /></button>
          </div>
          {renderTree(obj.id, depth + 1)}
        </div>
      ))

  return (
    <main className="studio" ref={studioRef}>
      {updateVersion && (
        <section className="update-banner" role="status" aria-live="polite">
          <div className="update-banner-copy">
            <strong>New Version Detected · v{updateVersion}</strong>
            <span>{updateStatus}</span>
            <div
              className="update-progress-track"
              role="progressbar"
              aria-label="Update download progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={updateProgress}
            >
              <div
                className="update-progress-fill"
                style={{ width: `${updateProgress}%` }}
              />
            </div>
            <small className="update-progress-label">
              {updateProgress}%
            </small>
          </div>
          <button
            className="update-now-button"
            onClick={startUpdate}
            disabled={[
              'Downloading update',
              'Validating APK',
              'Opening Android installer'
            ].includes(updateStatus)}
          >
            {updateStatus === 'Downloading update'
              ? 'Downloading...'
              : updateStatus === 'Validating APK'
                ? 'Verifying...'
                : updateStatus === 'Opening Android installer'
                  ? 'Opening...'
                  : 'Update now'}
          </button>
        </section>
      )}
      <header className="topbar">
        <div className="brand">
          <img className="brand-logo" src="./nexora-logo.png" alt="NEXORA" />
        </div>

        <div className="project-name">
          <span>Workspace</span>
          <ChevronDown size={14} />
          <b>Untitled Project</b>
        </div>

        <div className="top-actions">
          <button className="icon-button" title="Save project" onClick={() => log('Project save is not connected yet.')}><Save size={17} /></button>
          <button className="publish-button" onClick={() => log('Publishing is not available yet.')}>Publish</button>
        </div>
      </header>

      <nav className="ribbon">
        <div className="ribbon-tabs">
          {['Home', 'Model', 'Avatar', 'Test', 'View', 'Plugins'].map(tab => (
            <button
              key={tab}
              className={activeTab === tab ? 'ribbon-tab active' : 'ribbon-tab'}
              onClick={() => setActiveTab(tab)}
            >{tab}</button>
          ))}
        </div>
        <div className="ribbon-tools">
          <button onClick={() => setActiveTool('Select')} className={activeTool === 'Select' ? 'tool active' : 'tool'}><MousePointer2 size={16} /> Select</button>
          <button onClick={() => setActiveTool('Move')} className={activeTool === 'Move' ? 'tool active' : 'tool'}><Move3D size={16} /> Move</button>
          <button onClick={() => setActiveTool('Rotate')} className={activeTool === 'Rotate' ? 'tool active' : 'tool'}><Rotate3D size={16} /> Rotate</button>
          <button onClick={() => setActiveTool('Scale')} className={activeTool === 'Scale' ? 'tool active' : 'tool'}><Maximize size={16} /> Scale</button>
          <div className="ribbon-divider" />
          <button
            className={isPlaying ? 'tool active' : 'tool'}
            onClick={() => {
              const next = !isPlaying
              isPlayingRef.current = next
              setIsPlaying(next)
              joystickRef.current = { x: 0, y: 0 }
              setJoystickPosition({ x: 0, y: 0 })
              if (playerRef.current) playerRef.current.visible = next
              log(next ? 'Play mode started. Use the mobile joystick.' : 'Play mode stopped.')
            }}
          ><Play size={16} /> {isPlaying ? 'Stop' : 'Play'}</button>
        </div>
      </nav>

      <section className="workspace">
        <aside className="toolbox panel">
          <div className="panel-heading">
            <span><Grid3X3 size={15} /> TOOLBOX</span>
            <button className="subtle-icon"><ChevronDown size={14} /></button>
          </div>
          <div className="search-box">
            <Search size={14} />
            <input placeholder="Search objects..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="toolbox-section">ASSET LIBRARY</div>
          <div className="toolbox-hint"><Folder size={16} /><span>Workspace Objects</span><small>{objects.length}</small></div>
          <div className="toolbox-empty">
            <Layers size={25} />
            <b>Scene Explorer</b>
            <span>Add and organize objects using the Explorer panel.</span>
          </div>
          <div className="toolbox-footer">NEXORA ASSET LIBRARY<br /><span>Scene hierarchy workspace</span></div>
        </aside>

        <section className="center-column">
          <div className="viewport-panel panel">
            <div className="viewport-heading">
              <div><Eye size={15} /><b>3D VIEWPORT</b><span className="live-dot" /></div>
              <span className="viewport-mode">Perspective · {activeTool}</span>
            </div>
            <div className="viewport" ref={viewportRef}>
              <div className="viewport-label">NEXORA SCENE</div>
              <div className="viewport-controls">
                {isPlaying ? 'Joystick: Move character · Stop to edit' : 'Left click: Select · Drag: Orbit · Scroll: Zoom'}
              </div>
              {isPlaying && (
                <div
                  className="mobile-joystick"
                  onPointerDown={event => {
                    event.currentTarget.setPointerCapture(event.pointerId)
                    const rect = event.currentTarget.getBoundingClientRect()
                    const x = (event.clientX - rect.left - rect.width / 2) / (rect.width * 0.34)
                    const y = (event.clientY - rect.top - rect.height / 2) / (rect.height * 0.34)
                    const length = Math.max(1, Math.hypot(x, y))
                    const next = { x: x / length, y: y / length }
                    joystickRef.current = next
                    setJoystickPosition({ x: next.x * 25, y: next.y * 25 })
                  }}
                  onPointerMove={event => {
                    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
                    const rect = event.currentTarget.getBoundingClientRect()
                    const x = (event.clientX - rect.left - rect.width / 2) / (rect.width * 0.34)
                    const y = (event.clientY - rect.top - rect.height / 2) / (rect.height * 0.34)
                    const length = Math.max(1, Math.hypot(x, y))
                    const next = { x: x / length, y: y / length }
                    joystickRef.current = next
                    setJoystickPosition({ x: next.x * 25, y: next.y * 25 })
                  }}
                  onPointerUp={event => {
                    event.currentTarget.releasePointerCapture(event.pointerId)
                    joystickRef.current = { x: 0, y: 0 }
                    setJoystickPosition({ x: 0, y: 0 })
                  }}
                  onPointerCancel={() => {
                    joystickRef.current = { x: 0, y: 0 }
                    setJoystickPosition({ x: 0, y: 0 })
                  }}
                >
                  <div
                    className="mobile-joystick-knob"
                    style={{ transform: `translate(${joystickPosition.x}px, ${joystickPosition.y}px)` }}
                  />
                </div>
              )}
            </div>
            <div className="viewport-footer">
              <span><span className="status-dot" /> Ready</span>
              <span>Objects: {objects.length}</span>
              <span>Renderer: WebGL</span>
            </div>
          </div>

          <div className="output-panel panel">
            <div className="panel-heading">
              <span><Terminal size={15} /> OUTPUT</span>
              <button className="clear-button" onClick={() => setLogs([])}>Clear</button>
            </div>
            <div className="output-lines">
              {logs.map((entry, index) => (
                <div className="output-line" key={`${index}-${entry}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>{entry}
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="right-column">
          <section className="explorer-panel panel">
            <div className="panel-heading">
              <span><Layers size={15} /> EXPLORER</span>
              <button className="subtle-icon" onClick={() => addObject('Cube')}><Plus size={15} /></button>
            </div>
            <div className="explorer-tree">
              <div className="tree-root">
                <span><ChevronDown size={14} /><Folder size={15} /> Workspace</span>
                <button className="tree-add" title="Add Part to Workspace" onClick={() => addObject('Cube', 'workspace')}><Plus size={14} /></button>
              </div>
              {renderTree('workspace')}
            </div>
          </section>

          <section className="properties-panel panel">
            <div className="panel-heading">
              <span><Settings2 size={15} /> PROPERTIES</span>
            </div>
            {selected ? (
              <div className="properties-content">
                <div className="selected-object">
                  <Box size={20} />
                  <div><b>{selected.name}</b><small>{selected.type}</small></div>
                </div>
                <div className="property-group">
                  <div className="property-title">TRANSFORM</div>
                  <div className="property-label">Position</div>
                  {(['X', 'Y', 'Z'] as const).map((axis, index) => (
                    <label className="property-row" key={`p-${axis}`}>
                      <span>{axis}</span>
                      <input type="number" step="0.1" value={selected.position[index]} onChange={e => updateSelected('position', index, Number(e.target.value))} />
                    </label>
                  ))}
                  <div className="property-label">Scale</div>
                  {(['X', 'Y', 'Z'] as const).map((axis, index) => (
                    <label className="property-row" key={`s-${axis}`}>
                      <span>{axis}</span>
                      <input type="number" min="0.1" step="0.1" value={selected.scale[index]} onChange={e => updateSelected('scale', index, Math.max(0.1, Number(e.target.value)))} />
                    </label>
                  ))}
                </div>
                <button className="delete-button" onClick={deleteSelected}><Trash2 size={15} /> Delete Object</button>
              </div>
            ) : <div className="empty-properties">Select an object to edit its properties.</div>}
          </section>
        </aside>
      </section>

      <footer className="statusbar">
        <span><span className="status-dot" /> NEXORA Studio v0.6.0</span>
        <span><Code2 size={13} /> React + Three.js</span>
        <span>Ready</span>
      </footer>
    </main>
  )
}

export default App
