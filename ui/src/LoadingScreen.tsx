import { useCallback, useEffect, useState } from 'react'
import { hasEngine } from './engine'
import './LoadingScreen.css'

type Step = { label: string; run: () => Promise<string> }

// Each step is a real check. Progress is the number of checks that have finished.
const STEPS: Step[] = [
  { label: 'Engine', run: async () => hasEngine() ? 'C++ engine connected' : 'Browser mode: no native engine' },
  { label: 'Project', run: async () => {
    const saved = localStorage.getItem('nexora-project-autosave')
    if (!saved) return 'New Baseplate'
    const count = (JSON.parse(saved) as { objects?: unknown[] }).objects?.length ?? 0
    return `${count} objects loaded`
  } },
  { label: 'Viewport', run: async () => {
    const context = document.createElement('canvas').getContext('webgl2')
    if (!context) throw new Error('3D graphics (WebGL 2) are not available.')
    context.getExtension('WEBGL_lose_context')?.loseContext()
    return '3D graphics ready'
  } }
]

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [done, setDone] = useState<string[]>([])
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  const retry = useCallback(() => { setDone([]); setError(''); setAttempt(a => a + 1) }, [])

  useEffect(() => {
    let cancelled = false
    void (async () => {
      const results: string[] = []
      for (const step of STEPS) {
        try {
          results.push(await step.run())
        } catch (cause) {
          if (!cancelled) setError(`${step.label}: ${cause instanceof Error ? cause.message : 'failed'}`)
          return
        }
        if (cancelled) return
        setDone([...results])
        await new Promise(requestAnimationFrame) // let the screen update
      }
      if (!cancelled) onComplete()
    })()
    return () => { cancelled = true }
  }, [attempt, onComplete])

  return (
    <div className="loading-screen" role="status">
      <h1>NEXORA <span>STUDIO</span></h1>
      <progress max={STEPS.length} value={done.length} />
      <p>{error || done[done.length - 1] || 'Starting…'}</p>
      {error && <button onClick={retry}>Retry</button>}
    </div>
  )
}
