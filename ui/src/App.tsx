import { useCallback, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js'
import {
  Box, Circle, Cylinder, Trash2, Plus, Search,
  Layers, Settings2, Play, Save, Grid3X3,
  Move3D, Rotate3D, Maximize, Terminal, ChevronDown,
  MousePointer2, Folder, Eye, Code2, Copy, Pencil,
  ChevronRight, Undo2, Redo2
} from 'lucide-react'
import './App.css'
import LoadingScreen from './LoadingScreen'
import StudioSystems from './StudioSystems'

type ObjectType = 'Cube' | 'Sphere' | 'Cylinder'


declare global {
  interface Window {
    nexoraFileOpened?: (text: string) => void
    nexoraFileMessage?: (text: string) => void
    NexoraAndroid?: { onPageReady: () => void; downloadUpdate: () => void; runLuau?: (source: string) => string; syncScene?: (records: string) => string; play?: (command: string) => string; saveWorld?: () => string; loadWorld?: (data: string) => boolean; saveFile?: (name: string, content: string) => void; openFile?: () => void }
    onNexoraUpdateAvailable?: (version: string) => void
    onNexoraUpdateStatus?: (status: string, progress: number) => void
  }
}


import { canPlay, defaultParent, hasEngine, runScript, syncScene, type Scene, type SceneObject, type ScriptDocument, type ScriptKind } from './engine'
import { KINDS, ScriptRow, ScriptServices, type ScriptActions } from './ScriptTree'
import PlayMode from './PlayMode'
import './compact.css'
import './theme.css'
import { UI_SIZES, applyScale, saveSize, savedSize } from './uiScale'
import PublishPanel from './PublishPanel'
import ProjectPanel from './ProjectPanel'
import { keepVersion, openFile, parseProject, restoreSavedWorld, saveFile, type ProjectData } from './project'

const initialObjects: SceneObject[] = [
  { id: 'base', name: 'Baseplate', type: 'Cube', position: [0, -0.5, 0], rotation: [0, 0, 0], scale: [128, 1, 128], color: '#737b83', parentId: 'workspace' },
  { id: 'spawn', name: 'SpawnLocation', className: 'SpawnLocation', type: 'Cube', position: [0, 0.2, 0], rotation: [0, 0, 0], scale: [6, 0.4, 6], color: '#2f9e5b', parentId: 'workspace' }
]

function App() {
  useState(restoreSavedWorld) // must stay the first state: it prepares the engine
  const studioRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const meshMap = useRef<Map<string, THREE.Mesh>>(new Map())
  const transformRef = useRef<TransformControls | null>(null)
  const playerRef = useRef<THREE.Group | null>(null)
  const isPlayingRef = useRef(false)
  const joystickRef = useRef({ x: 0, y: 0 })
  const [isPlaying, setIsPlaying] = useState(false)
  const [joystickPosition, setJoystickPosition] = useState({ x: 0, y: 0 })
  const [objects, setObjects] = useState<SceneObject[]>(() => {
    try {
      const saved = localStorage.getItem('nexora-project-autosave')
      const parsed = saved ? JSON.parse(saved) as { objects?: SceneObject[] } : null
      return syncScene({ objects: Array.isArray(parsed?.objects) ? parsed.objects : initialObjects, scripts: [] }).objects
    } catch { return syncScene({ objects: initialObjects, scripts: [] }).objects }
  })
  const objectsRef = useRef<SceneObject[]>(initialObjects)
  objectsRef.current = objects

  const [scripts, setScripts] = useState<ScriptDocument[]>(() => {
    try {
      const old = localStorage.getItem('nexora-project-autosave')
      if (old && !localStorage.getItem('nexora-project-backup-v1')) localStorage.setItem('nexora-project-backup-v1', old)
    } catch { /* storage may be unavailable or full */ }
    try {
      const saved = localStorage.getItem('nexora-project-autosave')
      const parsed = saved ? JSON.parse(saved) as { scripts?: ScriptDocument[] } : null
      return Array.isArray(parsed?.scripts)
        ? parsed.scripts.filter(item =>
            item && typeof item.id === 'string' &&
            typeof item.name === 'string' &&
            typeof item.source === 'string' &&
            ['Script', 'LocalScript', 'ModuleScript'].includes(item.kind)
          ).map(item => ({ ...item, parentId: item.parentId || defaultParent(item.kind) }))
        : []
    } catch { return [] }
  })
  const [openScriptTabs, setOpenScriptTabs] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('nexora-project-autosave')
      const parsed = saved ? JSON.parse(saved) as {
        scripts?: ScriptDocument[]
        openScriptTabs?: string[]
      } : null
      const validIds = new Set(
        Array.isArray(parsed?.scripts) ? parsed.scripts.map(item => item.id) : []
      )
      return Array.isArray(parsed?.openScriptTabs)
        ? parsed.openScriptTabs.filter(id => validIds.has(id))
        : []
    } catch { return [] }
  })
  const [activeScriptId, setActiveScriptId] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem('nexora-project-autosave')
      const parsed = saved ? JSON.parse(saved) as {
        scripts?: ScriptDocument[]
        activeScriptId?: string | null
      } : null
      const validIds = new Set(
        Array.isArray(parsed?.scripts) ? parsed.scripts.map(item => item.id) : []
      )
      return parsed?.activeScriptId && validIds.has(parsed.activeScriptId)
        ? parsed.activeScriptId
        : null
    } catch { return null }
  })
  const scriptsRef = useRef<ScriptDocument[]>(scripts)
  scriptsRef.current = scripts

  type CenterView = 'viewport' | 'script' | 'split'
  const [centerView, setCenterView] = useState<CenterView>('viewport')

  const historyRef = useRef<Scene[]>([{ objects, scripts }])
  const historyIndexRef = useRef(0)
  const [, setHistoryRevision] = useState(0)

  const log = useCallback((message: string) => {
    setLogs(previous => [...previous.slice(-80), message])
  }, [])


  const recordHistory = useCallback((snapshot: Scene) => {
    const shape = (scene: Scene) => JSON.stringify([scene.objects, scene.scripts.map(s => [s.id, s.name, s.kind, s.parentId])])
    const current = historyRef.current
    if (shape(current[historyIndexRef.current]) === shape(snapshot)) return
    const next = current.slice(0, historyIndexRef.current + 1)
    next.push(snapshot)
    if (next.length > 101) next.shift()
    historyRef.current = next
    historyIndexRef.current = next.length - 1
    setHistoryRevision(value => value + 1)
  }, [])

  // The engine validates and stores every committed change.
  const commit = useCallback((next: Scene) => {
    const stored = syncScene(next)
    setObjects(stored.objects)
    setScripts(stored.scripts)
    scriptsRef.current = stored.scripts
    recordHistory(stored)
    return stored
  }, [recordHistory])

  const commitObjects = useCallback((next: SceneObject[]) =>
    commit({ objects: next, scripts: scriptsRef.current }), [commit])

  const restore = useCallback((index: number, label: string) => {
    if (index < 0 || index >= historyRef.current.length) return
    historyIndexRef.current = index
    const snapshot = historyRef.current[index]
    // Keep what has been typed since: undo moves and restores scripts, not their text.
    const typed = new Map(scriptsRef.current.map(s => [s.id, s.source]))
    const stored = syncScene({
      objects: snapshot.objects,
      scripts: snapshot.scripts.map(s => ({ ...s, source: typed.get(s.id) ?? s.source }))
    })
    setObjects(stored.objects)
    setScripts(stored.scripts)
    scriptsRef.current = stored.scripts
    const first = stored.objects[0]?.id ?? ''
    const has = (id: string) => stored.objects.some(obj => obj.id === id)
    setSelectedId(current => has(current) ? current : first)
    setSelectedIds(current => {
      const valid = [...current].filter(has)
      return new Set(valid.length ? valid : first ? [first] : [])
    })
    setHistoryRevision(value => value + 1)
    log(label)
  }, [log])

  const undo = useCallback(() => restore(historyIndexRef.current - 1, 'Undo'), [restore])
  const redo = useCallback(() => restore(historyIndexRef.current + 1, 'Redo'), [restore])

  const canUndo = historyIndexRef.current > 0
  const canRedo = historyIndexRef.current < historyRef.current.length - 1

  const [selectedId, setSelectedId] = useState('spawn')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    new Set(['spawn'])
  )
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    new Set(['workspace', 'base', 'spawn'])
  )
  const [editingId, setEditingId] = useState<string | null>(null)
  const [renameValue, setRenameValue] = useState('')
  const [logs, setLogs] = useState<string[]>(['NEXORA Studio initialized.', '3D viewport ready.', hasEngine() ? 'C++ engine connected.' : 'C++ engine not available here.'])
  const [activeTab, setActiveTab] = useState('Home')
  const [activeTool, setActiveTool] = useState('Select')
  const [search, setSearch] = useState('')
  const [showLoading, setShowLoading] = useState(true)
  const finishLoading = useCallback(() => setShowLoading(false), [])
  const [playOpen, setPlayOpen] = useState(false)
  const [projectOpen, setProjectOpen] = useState(false)
  const [publishOpen, setPublishOpen] = useState(false)
  const [uiSize, setUiSize] = useState(savedSize)
  // Play Mode keeps full-size touch controls.
  useEffect(() => { applyScale(playOpen ? 1 : UI_SIZES[uiSize].scale) }, [playOpen, uiSize])
  const [workspaceMenu, setWorkspaceMenu] = useState(false)
  const [showToolbox, setShowToolbox] = useState(() => window.innerHeight > 650)
  const [showOutput, setShowOutput] = useState(() => window.innerHeight > 650)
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

  const projectText = useCallback(() => JSON.stringify({
    format: 'nexora-project',
    version: 2,
    name: 'Untitled Project',
    objects: objectsRef.current,
    scripts: scriptsRef.current,
    world: window.NexoraAndroid?.saveWorld?.() || undefined,
    openScriptTabs,
    activeScriptId
  }), [openScriptTabs, activeScriptId])

  const saveProject = useCallback(() => {
    try { localStorage.setItem('nexora-project-autosave', projectText()) } catch { log('Could not save inside the app.') }
    keepVersion()
    log('Project saved. Use Project to save a copy to a file.')
  }, [log, projectText])

  const exportProject = useCallback((format: 'nexora' | 'json') => {
    saveFile(format === 'nexora' ? 'NEXORA-Project.nexora' : 'NEXORA-Scene.json', projectText())
  }, [projectText])

  const createScript = useCallback((kind: ScriptKind, parentId: string) => {
    const id = `script-${Date.now()}-${Math.floor(Math.random() * 10000)}`
    const script: ScriptDocument = {
      id, kind, parentId, name: kind,
      source: kind === 'ModuleScript'
        ? 'local module = {}\n\nreturn module'
        : `print("Hello from ${kind}!")`
    }
    commit({ objects: objectsRef.current, scripts: [...scriptsRef.current, script] })
    setOpenScriptTabs(previous => [...previous, id])
    setActiveScriptId(id)
    setCenterView('script')
    log(`Created ${kind}`)
  }, [commit, log])

  const openScript = useCallback((id: string) => {
    setOpenScriptTabs(previous =>
      previous.includes(id) ? previous : [...previous, id]
    )
    setActiveScriptId(id)
    setCenterView('script')
  }, [])

  const closeScriptTab = useCallback((id: string) => {
    setOpenScriptTabs(previous => {
      const next = previous.filter(tabId => tabId !== id)
      if (activeScriptId === id) {
        const oldIndex = previous.indexOf(id)
        const nextActive = next[Math.max(0, oldIndex - 1)] ?? next[0] ?? null
        setActiveScriptId(nextActive)
      }
      return next
    })
  }, [activeScriptId])

  const changeScript = useCallback((id: string, change: Partial<ScriptDocument>) => {
    commit({ objects: objectsRef.current, scripts: scriptsRef.current.map(s => s.id === id ? { ...s, ...change } : s) })
  }, [commit])

  const removeScript = useCallback((id: string) => {
    commit({ objects: objectsRef.current, scripts: scriptsRef.current.filter(s => s.id !== id) })
    log('Deleted script. Undo brings it back.')
  }, [commit, log])

  const updateScriptSource = useCallback((id: string, value: string) => {
    setScripts(previous => previous.map(item =>
      item.id === id ? { ...item, source: value } : item
    ))
  }, [])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('nexora-project-autosave')
      const previous = saved
        ? JSON.parse(saved) as Record<string, unknown>
        : {}
      localStorage.setItem('nexora-project-autosave', JSON.stringify({
        ...previous,
        format: 'nexora-project',
        version: 2,
        objects,
        scripts,
        world: window.NexoraAndroid?.saveWorld?.() || undefined,
        openScriptTabs,
        activeScriptId
      }))
    } catch {
      // Local storage may be unavailable or full.
    }
  }, [objects, scripts, openScriptTabs, activeScriptId])

  const replaceProject = (data: ProjectData, message: string) => {
    keepVersion()
    if (data.world) window.NexoraAndroid?.loadWorld?.(data.world)
    commit({ objects: data.objects, scripts: data.scripts })
    const first = data.objects[0]?.id ?? ''
    setSelectedId(first)
    setSelectedIds(new Set(first ? [first] : []))
    setProjectOpen(false)
    log(message)
  }

  const openProjectFile = () => openFile(source => {
    try {
      replaceProject(parseProject(source), 'Project opened. Undo brings the previous one back.')
    } catch (cause) {
      log(cause instanceof Error ? cause.message : 'The file could not be opened.')
      setShowOutput(true)
    }
  })

  useEffect(() => {
    window.nexoraFileMessage = message => { log(message); setShowOutput(true) }
    const timer = window.setInterval(keepVersion, 5 * 60 * 1000)
    return () => window.clearInterval(timer)
  }, [log])

  const activeScript = scripts.find(item => item.id === activeScriptId) ?? null

  const scriptActions: ScriptActions = {
    activeId: activeScriptId,
    parts: objects,
    create: createScript,
    open: id => openScript(id),
    rename: (id, name) => changeScript(id, { name }),
    move: (id, parentId) => changeScript(id, { parentId }),
    remove: removeScript
  }

  // Close tabs of scripts that no longer exist, and leave the editor if none is open.
  useEffect(() => {
    const alive = new Set(scripts.map(s => s.id))
    setOpenScriptTabs(tabs => tabs.every(id => alive.has(id)) ? tabs : tabs.filter(id => alive.has(id)))
    if (activeScriptId && !alive.has(activeScriptId)) {
      setActiveScriptId(null)
      setCenterView('viewport')
    }
  }, [scripts, activeScriptId])

  const runActiveScript = () => {
    if (!activeScript) return
    try {
      const scene = commit({ objects: objectsRef.current, scripts: scriptsRef.current })
      const result = runScript(activeScript, scene)
      if (!result) {
        log('Running Luau needs the NEXORA Studio Android app.')
        return
      }
      setObjects(result.objects)
      setScripts(result.scripts)
      scriptsRef.current = result.scripts
      recordHistory({ objects: result.objects, scripts: result.scripts })
      setShowOutput(true)
      log(`▶ Run ${activeScript.name}`)
      result.output.split('\n').filter(Boolean).forEach(line => log(line))
      log(result.ok ? '✔ Script finished.' : '✖ Script failed.')
    } catch {
      log('Could not run the script.')
    }
  }

  const updateSelectedColor = useCallback((color: string) => {
    const next = objectsRef.current.map(obj => obj.id === selectedId ? { ...obj, color } : obj)
    commitObjects(next)
    const target = objectsRef.current.find(obj => obj.id === selectedId)
    log(`Updated ${target?.name ?? 'object'} material color.`)
  }, [selectedId, commitObjects, log])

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

  const selectObject = useCallback((id: string, multi = false) => {
    setSelectedId(id)
    setSelectedIds(previous => {
      if (!multi) return new Set([id])
      const next = new Set(previous)
      if (next.has(id)) {
        next.delete(id)
        if (next.size === 0) next.add(id)
      } else {
        next.add(id)
      }
      return next
    })
  }, [])

  const toggleExpanded = useCallback((id: string) => {
    setExpandedIds(previous => {
      const next = new Set(previous)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const beginRename = useCallback((obj: SceneObject) => {
    setEditingId(obj.id)
    setRenameValue(obj.name)
  }, [])

  const commitRename = useCallback(() => {
    if (!editingId) return
    const name = renameValue.trim()
    if (name) {
      const current = objectsRef.current
      if (current.find(obj => obj.id === editingId)?.name !== name) {
        const next = current.map(obj => obj.id === editingId ? { ...obj, name } : obj)
        commitObjects(next)
      }
      log(`Renamed object to ${name}`)
    }
    setEditingId(null)
  }, [editingId, renameValue, log, commitObjects])

  const duplicateSelected = useCallback(() => {
    const source = objects.find(obj => obj.id === selectedId)
    if (!source) return
    const id = `object-${Date.now()}-${Math.floor(Math.random() * 1000)}`
    const copy = {
      ...source,
      id,
      name: `${source.name} Copy`,
      position: [
        source.position[0] + 1.5,
        source.position[1],
        source.position[2]
      ] as [number, number, number]
    }
    const next = [...objectsRef.current, copy]
    commitObjects(next)
    setSelectedId(id)
    setSelectedIds(new Set([id]))
    setExpandedIds(previous => new Set([...previous, source.parentId]))
    log(`Duplicated ${source.name}`)
  }, [objects, selectedId, log, commitObjects])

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
      rotation: [0, 0, 0],
      scale: [1, 1, 1],
      color: '#3988d8',
      parentId
    }
    const next = [...objectsRef.current, newObject]
    commitObjects(next)
    setSelectedId(id)
    setSelectedIds(new Set([id]))
    setExpandedIds(previous => new Set([...previous, parentId]))
    log(`Inserted ${newObject.name}`)
  }, [objects, log, commitObjects])

  const deleteSelected = useCallback(() => {
    const deletable = objects.filter(obj =>
      selectedIds.has(obj.id) && obj.id !== 'base'
    )
    if (!deletable.length) {
      log('Baseplate cannot be deleted.')
      return
    }

    const ids = new Set(deletable.map(obj => obj.id))
    const next = objectsRef.current
      .filter(obj => !ids.has(obj.id))
      .map(obj => ids.has(obj.parentId) ? { ...obj, parentId: 'workspace' } : obj)
    commitObjects(next)

    const remaining = objects.find(obj => !ids.has(obj.id))
    const nextId = remaining?.id ?? ''
    setSelectedId(nextId)
    setSelectedIds(nextId ? new Set([nextId]) : new Set())
    log(`Deleted ${deletable.length} object(s)`)
  }, [objects, selectedIds, log, commitObjects])

  const updateSelected = useCallback((
    field: 'position' | 'rotation' | 'scale',
    axis: number,
    value: number
  ) => {
    const next = objectsRef.current.map(obj => {
      if (obj.id !== selectedId) return obj
      const values = [...obj[field]] as [number, number, number]
      values[axis] = value
      return { ...obj, [field]: values }
    })
    commitObjects(next)
  }, [selectedId, commitObjects])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (document.querySelector('.play-mode')) return
      const target = event.target as HTMLElement | null
      const tag = target?.tagName
      const isTyping =
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable

      if ((event.ctrlKey || event.metaKey) && !event.altKey && !isTyping) {
        const key = event.key.toLowerCase()
        if (key === 'z') {
          event.preventDefault()
          if (event.shiftKey) redo()
          else undo()
          return
        }
        if (key === 'y') {
          event.preventDefault()
          redo()
          return
        }
      }

      if (event.ctrlKey || event.metaKey || event.altKey) return
      if (isTyping) return

      const keys: Record<string, string> = {
        q: 'Select', w: 'Move', e: 'Rotate', r: 'Scale'
      }
      const tool = keys[event.key.toLowerCase()]
      if (tool) setActiveTool(tool)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [undo, redo])

  useEffect(() => {
    const host = viewportRef.current
    if (!host) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#9bd5f5')
    scene.fog = new THREE.Fog('#9bd5f5', 85, 180)

    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1000)
    camera.position.set(16, 13, 20)

    const grid = new THREE.GridHelper(128, 32, '#3d4650', '#59636e')
    grid.position.y = 0.02
    const axes = new THREE.AxesHelper(10)
    axes.position.y = 0.45
    scene.add(grid, axes)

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

      if (event.value) {
        recordHistory({ objects: objectsRef.current, scripts: scriptsRef.current })
        return
      }

      const target = transform.object
      const id = target?.userData.id as string | undefined
      if (!target || !id) return

      const position: [number, number, number] = [
        target.position.x, target.position.y, target.position.z
      ]
      const rotation: [number, number, number] = [
        target.rotation.x, target.rotation.y, target.rotation.z
      ]
      const scale: [number, number, number] = [
        target.scale.x, target.scale.y, target.scale.z
      ]

      const finalSnapshot = objectsRef.current.map(obj =>
        obj.id === id ? { ...obj, position, rotation, scale } : obj
      )

      commitObjects(finalSnapshot)
    })

    const onTransformChange = () => {
      const target = transform.object
      if (!target) return
      const id = target.userData.id as string | undefined
      if (!id) return

      const position: [number, number, number] = [
        target.position.x, target.position.y, target.position.z
      ]
      const rotation: [number, number, number] = [
        target.rotation.x, target.rotation.y, target.rotation.z
      ]
      const scale: [number, number, number] = [
        target.scale.x, target.scale.y, target.scale.z
      ]

      setObjects(previous => previous.map(obj =>
        obj.id === id ? { ...obj, position, rotation, scale } : obj
      ))
    }
    transform.addEventListener('objectChange', onTransformChange)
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
        if (id) selectObject(id)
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
      transform.removeEventListener('objectChange', onTransformChange)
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
  }, [showLoading, selectObject, recordHistory, commitObjects])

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
      mesh.rotation.set(...obj.rotation)
      mesh.scale.set(...obj.scale)

      const material = mesh.material as THREE.MeshStandardMaterial
      material.color.set(obj.color)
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
  }, [objects, selectedId, activeTool, showLoading])

  if (showLoading) return <LoadingScreen onComplete={finishLoading} />

  const visibleObjects = objects.filter(obj =>
    obj.name.toLowerCase().includes(search.toLowerCase())
  )

  const renderTree = (parentId: string, depth = 0): React.JSX.Element[] =>
    visibleObjects
      .filter(obj => obj.parentId === parentId)
      .map(obj => {
        const hasChildren = objects.some(child => child.parentId === obj.id) || scripts.some(s => s.parentId === obj.id)
        const expanded = expandedIds.has(obj.id)
        const isSelected = selectedIds.has(obj.id)
        return (
          <div className="tree-node" key={obj.id}>
            <div className="tree-node-row">
              <button
                className="tree-chevron"
                title={expanded ? 'Collapse' : 'Expand'}
                onClick={() => toggleExpanded(obj.id)}
              >
                {hasChildren
                  ? expanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />
                  : <span className="tree-chevron-spacer" />}
              </button>
              {editingId === obj.id ? (
                <input
                  className="tree-rename-input"
                  autoFocus
                  value={renameValue}
                  onChange={event => setRenameValue(event.target.value)}
                  onBlur={commitRename}
                  onKeyDown={event => {
                    if (event.key === 'Enter') commitRename()
                    if (event.key === 'Escape') setEditingId(null)
                  }}
                />
              ) : (
                <button
                  className={isSelected ? 'tree-item selected' : 'tree-item'}
                  style={{ paddingLeft: `${Math.max(2, depth * 8)}px` }}
                  onClick={event => selectObject(
                    obj.id,
                    event.ctrlKey || event.metaKey
                  )}
                  onDoubleClick={() => beginRename(obj)}
                  title="Click to select · Double-click to rename · Ctrl-click for multi-select"
                >
                  {obj.type === 'Sphere'
                    ? <Circle size={14} />
                    : obj.type === 'Cylinder'
                      ? <Cylinder size={14} />
                      : <Box size={14} />}
                  <span>{obj.name}</span>
                </button>
              )}
              <button className="tree-action" title="Rename" onClick={() => beginRename(obj)}><Pencil size={12} /></button>
              <button className="tree-action" title="Duplicate" onClick={() => {
                selectObject(obj.id)
                setTimeout(() => {
                  const id = `object-${Date.now()}-${Math.floor(Math.random() * 1000)}`
                  const copy = {
                    ...obj,
                    id,
                    name: `${obj.name} Copy`,
                    position: [obj.position[0] + 1.5, obj.position[1], obj.position[2]] as [number, number, number]
                  }
                  const next = [...objectsRef.current, copy]
                  commitObjects(next)
                  selectObject(id)
                  log(`Duplicated ${obj.name}`)
                }, 0)
              }}><Copy size={12} /></button>
              <button className="tree-add" title={`Add child to ${obj.name}`} onClick={() => addObject('Cube', obj.id)}><Plus size={13} /></button>
            </div>
            {expanded && <div className="tree-scripts">{scripts.filter(s => s.parentId === obj.id).map(s => <ScriptRow key={s.id} script={s} actions={scriptActions} />)}</div>}
            {expanded && renderTree(obj.id, depth + 1)}
          </div>
        )
      })

  return (
    <main className={`studio${showToolbox ? '' : ' no-toolbox'}${showOutput ? '' : ' no-output'}`} ref={studioRef}>
      {playOpen && <PlayMode onStop={() => setPlayOpen(false)} />}
      {publishOpen && <PublishPanel onClose={() => setPublishOpen(false)} buildPackage={() => JSON.stringify({
        format: 'nexora-package', version: 1, engine: '1.9.0',
        objects: objectsRef.current, scripts: scriptsRef.current,
        world: window.NexoraAndroid?.saveWorld?.() || undefined
      })} />}
      {projectOpen && <ProjectPanel onClose={() => setProjectOpen(false)} onExport={() => exportProject('nexora')}
        onOpen={openProjectFile} onRestore={data => replaceProject(data, 'Restored. Undo brings the previous project back.')} />}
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
          <button className="icon-button" title="Save project" onClick={saveProject}><Save size={17} /></button>
          <button className="publish-button" onClick={() => { commit({ objects: objectsRef.current, scripts: scriptsRef.current }); setPublishOpen(true) }}>Publish</button>
        </div>
      </header>

      <nav className="ribbon">
        <div className="ribbon-tabs">
          {['Home', 'Test'].map(tab => (
            <button
              key={tab}
              className={activeTab === tab ? 'ribbon-tab active' : 'ribbon-tab'}
              onClick={() => setActiveTab(tab)}
            >{tab}</button>
          ))}
        </div>
        <div className="ribbon-tools">
          <button
            className="tool history-tool"
            title="Undo (Ctrl+Z)"
            disabled={!canUndo}
            onClick={undo}
          ><Undo2 size={16} /> Undo</button>
          <button
            className="tool history-tool"
            title="Redo (Ctrl+Y)"
            disabled={!canRedo}
            onClick={redo}
          ><Redo2 size={16} /> Redo</button>
          <div className="ribbon-divider" />
          <button title="Select (Q)" onClick={() => setActiveTool('Select')} className={activeTool === 'Select' ? 'tool active' : 'tool'}><MousePointer2 size={16} /> Select <kbd>Q</kbd></button>
          <button title="Move (W)" onClick={() => setActiveTool('Move')} className={activeTool === 'Move' ? 'tool active' : 'tool'}><Move3D size={16} /> Move <kbd>W</kbd></button>
          <button title="Rotate (E)" onClick={() => setActiveTool('Rotate')} className={activeTool === 'Rotate' ? 'tool active' : 'tool'}><Rotate3D size={16} /> Rotate <kbd>E</kbd></button>
          <button title="Scale (R)" onClick={() => setActiveTool('Scale')} className={activeTool === 'Scale' ? 'tool active' : 'tool'}><Maximize size={16} /> Scale <kbd>R</kbd></button>
          <div className="ribbon-divider" />
          <button
            className={isPlaying ? 'tool active' : 'tool'}
            onClick={() => {
              if (canPlay()) {
                commit({ objects: objectsRef.current, scripts: scriptsRef.current })
                setPlayOpen(true)
                return
              }
              const next = !isPlaying
              isPlayingRef.current = next
              setIsPlaying(next)
              joystickRef.current = { x: 0, y: 0 }
              setJoystickPosition({ x: 0, y: 0 })
              if (playerRef.current) playerRef.current.visible = next
              log(next ? 'Play mode started. Use the mobile joystick.' : 'Play mode stopped.')
            }}
          ><Play size={16} /> {isPlaying ? 'Stop' : 'Play'}</button>
          <div className="ribbon-divider" />
          <button className="tool" onClick={() => {
            commitObjects([...objectsRef.current, {
              id: `object-${Date.now()}`, name: 'SpawnLocation', className: 'SpawnLocation', type: 'Cube',
              position: [8, 0.2, 0], rotation: [0, 0, 0], scale: [6, 0.4, 6], color: '#2f9e5b', parentId: 'workspace'
            }])
            log('Inserted SpawnLocation. Play uses the first one in the Explorer.')
          }}>+ Spawn</button>
          <button className="tool" onClick={() => setProjectOpen(true)}>Project</button>
          <button className="tool" onClick={() => {
            keepVersion()
            commitObjects(initialObjects)
            setSelectedId('spawn')
            setSelectedIds(new Set(['spawn']))
            log('New Baseplate. Press Undo to bring the previous world back.')
          }}>New Baseplate</button>
          <button className="tool" onClick={() => {
            const next = (uiSize + 1) % UI_SIZES.length
            saveSize(next)
            setUiSize(next)
          }}>UI: {UI_SIZES[uiSize].label}</button>
          <button className="tool" aria-pressed={showToolbox} onClick={() => setShowToolbox(v => !v)}>Toolbox</button>
          <button className="tool" aria-pressed={showOutput} onClick={() => setShowOutput(v => !v)}>Output</button>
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
          <div className="toolbox-section">{activeTab === 'Home' || activeTab === 'Model' ? 'ASSET LIBRARY' : activeTab.toUpperCase()}</div>
          <StudioSystems
            tab={activeTab}
            objects={objects}
            selected={selected}
            onAdd={type => addObject(type)}
            onColor={updateSelectedColor}
            onLog={log}
            onSave={saveProject}
            onExport={exportProject}
          />
          <div className="toolbox-footer">NEXORA STUDIO<br /><span>Integrated creation workspace</span></div>
        </aside>

        <section className="center-column">
          <div className="center-mode-bar">
            <button
              className={centerView === 'viewport' ? 'center-mode-button active' : 'center-mode-button'}
              onClick={() => setCenterView('viewport')}
            >3D Viewport</button>
            <button
              className={centerView === 'script' ? 'center-mode-button active' : 'center-mode-button'}
              onClick={() => setCenterView('script')}
              disabled={!activeScript}
            >Script Editor</button>
            <button
              className={centerView === 'split' ? 'center-mode-button active' : 'center-mode-button'}
              onClick={() => setCenterView('split')}
              disabled={!activeScript}
            >Split View</button>
          </div>

          <div className={`center-workspace center-workspace-${centerView}`}>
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

          <section className="script-editor-panel panel">
            <div className="script-editor-heading">
              <span><Code2 size={14} /> SCRIPT EDITOR</span>
              <span className="script-editor-status">
                {activeScript ? activeScript.kind : 'No script open'}
              </span>
              <button
                className="script-run-button"
                onClick={runActiveScript}
                disabled={!activeScript}
              >▶ Run</button>
            </div>

            {openScriptTabs.length > 0 && (
              <div className="script-tabs">
                {openScriptTabs.map(id => {
                  const script = scripts.find(item => item.id === id)
                  if (!script) return null
                  return (
                    <div
                      className={activeScriptId === id ? 'script-tab active' : 'script-tab'}
                      key={id}
                    >
                      <button onClick={() => {
                        setActiveScriptId(id)
                        setCenterView('script')
                      }}>
                        <Code2 size={12} />
                        <span>{script.name}</span>
                      </button>
                      <button
                        className="script-tab-close"
                        title="Close tab (does not delete script)"
                        onClick={() => closeScriptTab(id)}
                      >×</button>
                    </div>
                  )
                })}
              </div>
            )}

            {activeScript ? (
              <div className="script-editor-body">
                <div className="script-line-numbers" aria-hidden="true">
                  {activeScript.source.split('\n').map((_, index) => (
                    <span key={index}>{index + 1}</span>
                  ))}
                </div>
                <textarea
                  className="script-code-input"
                  aria-label={`${activeScript.name} source code`}
                  spellCheck={false}
                  autoCapitalize="off"
                  autoCorrect="off"
                  value={activeScript.source}
                  onChange={event => updateScriptSource(activeScript.id, event.target.value)}
                  onKeyDown={event => {
                    if (event.key === 'Tab') {
                      event.preventDefault()
                      const target = event.currentTarget
                      const start = target.selectionStart
                      const end = target.selectionEnd
                      const value = target.value
                      updateScriptSource(
                        activeScript.id,
                        value.slice(0, start) + '  ' + value.slice(end)
                      )
                      requestAnimationFrame(() => {
                        target.selectionStart = target.selectionEnd = start + 2
                      })
                    }
                    if (event.key === 'Enter') {
                      const target = event.currentTarget
                      const start = target.selectionStart
                      const lineStart = target.value.lastIndexOf('\n', start - 1) + 1
                      const indent = target.value.slice(lineStart, start).match(/^\s*/)?.[0] ?? ''
                      if (indent) {
                        event.preventDefault()
                        const value = target.value
                        updateScriptSource(
                          activeScript.id,
                          value.slice(0, start) + '\n' + indent + value.slice(target.selectionEnd)
                        )
                        requestAnimationFrame(() => {
                          target.selectionStart = target.selectionEnd = start + 1 + indent.length
                        })
                      }
                    }
                  }}
                />
              </div>
            ) : (
              <div className="script-editor-empty">
                Select a script in Explorer or create a new Script, LocalScript, or ModuleScript.
              </div>
            )}
            <div className="script-editor-footer">
              <span>{activeScript ? `${activeScript.source.split('\n').length} lines` : 'Ready'}</span>
              <span>Luau · Local editing</span>
            </div>
          </section>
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
                <span>
                  <button className="tree-chevron" onClick={() => toggleExpanded('workspace')} title="Toggle Workspace">
                    {expandedIds.has('workspace') ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  </button>
                  <Folder size={15} /> Workspace
                </span>
                <button className="tree-add" title="Add to Workspace" aria-expanded={workspaceMenu}
                  onClick={() => setWorkspaceMenu(open => !open)}><Plus size={14} /></button>
              </div>
              {workspaceMenu && (
                <div className="script-kind-menu">
                  <button onClick={() => { addObject('Cube', 'workspace'); setWorkspaceMenu(false) }}>+ Part</button>
                  {KINDS.map(kind => <button key={kind} onClick={() => {
                    createScript(kind, 'Workspace')
                    setExpandedIds(previous => new Set(previous).add('workspace'))
                    setWorkspaceMenu(false)
                  }}>+ {kind}</button>)}
                </div>
              )}
              {expandedIds.has('workspace') && (
                <div className="tree-workspace">
                  {renderTree('workspace')}
                  {scripts.filter(s => s.parentId === 'Workspace').map(s => <ScriptRow key={s.id} script={s} actions={scriptActions} />)}
                </div>
              )}
              <ScriptServices scripts={scripts} actions={scriptActions} />
              <div className="explorer-actions">
                <button onClick={duplicateSelected} disabled={!selected}> <Copy size={12} /> Duplicate</button>
                <button onClick={() => selected && beginRename(selected)} disabled={!selected}><Pencil size={12} /> Rename</button>
                <button onClick={deleteSelected} disabled={!selectedIds.size}><Trash2 size={12} /> Delete</button>
              </div>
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
                  <div className="property-label">Rotation (degrees)</div>
                  {(['X', 'Y', 'Z'] as const).map((axis, index) => (
                    <label className="property-row" key={`r-${axis}`}>
                      <span>{axis}</span>
                      <input
                        type="number"
                        step="1"
                        value={Number(THREE.MathUtils.radToDeg(selected.rotation[index]).toFixed(1))}
                        onChange={e => updateSelected('rotation', index, THREE.MathUtils.degToRad(Number(e.target.value)))}
                      />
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
        <span><span className="status-dot" /> NEXORA Studio v1.9.1</span>
        <span><Code2 size={13} /> React + Three.js</span>
        <span>Ready</span>
      </footer>
    </main>
  )
}

export default App
