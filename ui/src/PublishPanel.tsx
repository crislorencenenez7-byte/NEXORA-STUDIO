import { useEffect, useState, type FormEvent } from 'react'
import { categories, myGames, publishGame, signIn, unpublishGame, type Account, type MyGame } from './releases'

// Kept while the app is open; the password is never stored.
let remembered: Account | null = null

export default function PublishPanel({ buildPackage, onClose }: { buildPackage: () => string; onClose: () => void }) {
  const [account, setAccount] = useState(remembered)
  const [creating, setCreating] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [games, setGames] = useState<MyGame[]>([])
  const [kinds, setKinds] = useState<{ id: string; name: string }[]>([])
  const [gameId, setGameId] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('other')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)

  const run = async (work: () => Promise<void>) => {
    setBusy(true)
    setMessage('')
    try { await work() } catch (error) {
      const text = error instanceof Error ? error.message : 'Something went wrong.'
      setMessage(text)
      if (text === 'Please sign in again.') { remembered = null; setAccount(null) }
    }
    setBusy(false)
  }

  useEffect(() => {
    if (!account) return
    void run(async () => {
      setKinds(await categories())
      setGames(await myGames(account))
    })
  }, [account])

  const login = (event: FormEvent) => {
    event.preventDefault()
    void run(async () => {
      remembered = await signIn(username, password, creating)
      setPassword('')
      setAccount(remembered)
    })
  }

  const choose = (id: string) => {
    const game = games.find(item => item.id === id)
    setGameId(id)
    setTitle(game?.title ?? '')
    setDescription(game?.description ?? '')
    setCategory(game?.category_id ?? 'other')
  }

  const publish = (event: FormEvent) => {
    event.preventDefault()
    if (!account) return
    void run(async () => {
      const result = await publishGame(account, { gameId: gameId || undefined, title, description, category, package: buildPackage() })
      setGames(await myGames(account))
      setGameId(result.gameId)
      setMessage(`Published version ${result.number}. Open NEXORA Releases to play it.`)
    })
  }

  return (
    <div className="project-panel" role="dialog" aria-label="Publish">
      <header><b>Publish to NEXORA Releases</b><button onClick={onClose}>Close</button></header>
      {!account ? (
        <form onSubmit={login}>
          <input aria-label="Username" placeholder="Username" autoCapitalize="none" required value={username} onChange={e => setUsername(e.target.value)} />
          <input aria-label="Password" placeholder="Password (8+ characters)" type="password" minLength={8} required value={password} onChange={e => setPassword(e.target.value)} />
          <button className="primary" disabled={busy}>{creating ? 'Create account' : 'Sign in'}</button>
          <button type="button" onClick={() => { setCreating(!creating); setMessage('') }}>{creating ? 'I have an account' : 'New account'}</button>
          {creating && <p>Keep your password safe. There is no email, so it cannot be reset.</p>}
        </form>
      ) : (
        <form onSubmit={publish}>
          <p>Signed in as <b>{account.username}</b></p>
          <select aria-label="Game" value={gameId} onChange={e => choose(e.target.value)}>
            <option value="">New game</option>
            {games.map(game => <option key={game.id} value={game.id}>Update: {game.title} ({game.status})</option>)}
          </select>
          <input aria-label="Title" placeholder="Game title" maxLength={60} required value={title} onChange={e => setTitle(e.target.value)} />
          <textarea aria-label="Description" placeholder="Description" maxLength={2000} rows={3} value={description} onChange={e => setDescription(e.target.value)} />
          <select aria-label="Category" value={category} onChange={e => setCategory(e.target.value)}>
            {kinds.map(kind => <option key={kind.id} value={kind.id}>{kind.name}</option>)}
          </select>
          <button className="primary" disabled={busy}>{busy ? 'Please wait…' : gameId ? 'Publish update' : 'Publish'}</button>
          {games.find(g => g.id === gameId)?.status === 'published' && (
            <button type="button" disabled={busy} onClick={() => void run(async () => {
              await unpublishGame(account, gameId)
              setGames(await myGames(account))
              setMessage('Unpublished. Players can no longer see it.')
            })}>Unpublish</button>
          )}
          <p>Everything in your scripts is downloaded by players. Do not put passwords or keys in them.</p>
        </form>
      )}
      {message && <p role="alert">{message}</p>}
    </div>
  )
}
