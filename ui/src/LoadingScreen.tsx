import { useEffect, useRef, useState } from 'react'
import './LoadingScreen.css'

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)

  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  useEffect(() => {
    const start = Date.now()
    const duration = 7500
    let completionTimer: number | undefined

    const timer = window.setInterval(() => {
      const value = Math.min(
        100,
        Math.round(((Date.now() - start) / duration) * 100)
      )

      setProgress(value)

      if (value >= 100) {
        window.clearInterval(timer)
        completionTimer = window.setTimeout(() => {
          onCompleteRef.current()
        }, 500)
      }
    }, 60)

    return () => {
      window.clearInterval(timer)
      if (completionTimer !== undefined) {
        window.clearTimeout(completionTimer)
      }
    }
  }, [])

  const phase =
    progress < 25 ? 'INITIALIZING NEXORA CORE' :
    progress < 50 ? 'GENERATING CREATIVE WORLDS' :
    progress < 75 ? 'LOADING STUDIO SYSTEMS' :
    progress < 100 ? 'PREPARING YOUR WORKSPACE' :
    'READY TO CREATE'

  return (
    <main className="nx-loading">
      <div className="nx-cinematic" aria-hidden="true">
        <div className="nx-stars" />
        <div className="nx-planet"><span /></div>
        <div className="nx-orbit nx-orbit-one" />
        <div className="nx-orbit nx-orbit-two" />
        <div className="nx-city">
          <i /><i /><i /><i /><i /><i /><i />
        </div>
        <div className="nx-platform nx-platform-back" />
        <div className="nx-platform nx-platform-front" />
        <div className="nx-grid" />
        <div className="nx-light-beam" />
      </div>

      <header className="nx-loading-header">
        <div className="nx-logo">N</div>
        <div>NEXORA <span>CREATION SYSTEM</span></div>
        <small>STUDIO · 0.3</small>
      </header>

      <section className="nx-loading-card">
        <div className="nx-kicker"><i /> THE NEXT WORLD IS YOURS TO BUILD</div>

        <h1>NEXORA <span>STUDIO</span></h1>
        <h2>BUILD. CREATE. EXPLORE.</h2>

        <p>
          From imagination to creation.
          <br />
          Build your own worlds. Bring your ideas to life.
        </p>

        <div className="nx-progress-info">
          <span>{phase}</span>
          <strong>{progress}%</strong>
        </div>

        <div className="nx-progress-track">
          <div className="nx-progress-fill" style={{ width: `${progress}%` }} />
        </div>

        <footer>
          <span>POWERED BY NEXORA</span>
          <span>{progress === 100 ? 'WELCOME CREATOR' : 'LOADING EXPERIENCE'}</span>
        </footer>
      </section>

      <div className="nx-bottom-note">IMAGINE IT. BUILD IT.</div>
    </main>
  )
}
