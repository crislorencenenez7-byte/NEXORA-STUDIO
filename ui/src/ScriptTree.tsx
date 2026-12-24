import { useState } from 'react'
import { Code2, Pencil, Plus, Trash2 } from 'lucide-react'
import { SERVICES, type ScriptDocument, type ScriptKind, type SceneObject } from './engine'

const KINDS: ScriptKind[] = ['Script', 'LocalScript', 'ModuleScript']

export type ScriptActions = {
  activeId: string | null
  parts: SceneObject[]
  create: (kind: ScriptKind, parentId: string) => void
  open: (id: string) => void
  rename: (id: string, name: string) => void
  move: (id: string, parentId: string) => void
  remove: (id: string) => void
}

export function ScriptRow({ script, actions }: { script: ScriptDocument; actions: ScriptActions }) {
  const [name, setName] = useState<string | null>(null)
  const [confirm, setConfirm] = useState(false)
  const active = actions.activeId === script.id
  const commit = () => {
    if (name?.trim()) actions.rename(script.id, name.trim())
    setName(null)
  }
  return (
    <div className={active ? 'script-row active' : 'script-row'}>
      {name === null ? (
        <button className="script-name" onClick={() => actions.open(script.id)}>
          <Code2 size={13} /> <span>{script.name}</span>
        </button>
      ) : (
        <input autoFocus aria-label="Script name" value={name} onChange={e => setName(e.target.value)} onBlur={commit}
          onKeyDown={e => { if (e.key === 'Enter') commit(); if (e.key === 'Escape') setName(null) }} />
      )}
      {active && (
        <div className="script-row-actions">
          <button title="Rename script" onClick={() => setName(script.name)}><Pencil size={13} /></button>
          <select aria-label="Move script to" value={script.parentId} onChange={e => actions.move(script.id, e.target.value)}>
            {SERVICES.map(service => <option key={service} value={service}>{service}</option>)}
            {actions.parts.map(part => <option key={part.id} value={part.id}>Part: {part.name}</option>)}
          </select>
          <button title="Delete script" className={confirm ? 'danger' : ''} onBlur={() => setConfirm(false)}
            onClick={() => { if (confirm) actions.remove(script.id); else setConfirm(true) }}>
            {confirm ? 'Delete?' : <Trash2 size={13} />}
          </button>
        </div>
      )}
    </div>
  )
}

export function ScriptServices({ scripts, selectedPart, actions }: {
  scripts: ScriptDocument[]; selectedPart?: SceneObject; actions: ScriptActions
}) {
  const [menu, setMenu] = useState<string | null>(null)
  const container = (id: string, label: string) => (
    <div className="script-container" key={id}>
      <div className="script-container-row">
        <span>{label}</span>
        <button title={`Add a script to ${label}`} aria-expanded={menu === id} onClick={() => setMenu(menu === id ? null : id)}>
          <Plus size={14} />
        </button>
      </div>
      {menu === id && (
        <div className="script-kind-menu">
          {KINDS.map(kind => <button key={kind} onClick={() => { actions.create(kind, id); setMenu(null) }}>+ {kind}</button>)}
        </div>
      )}
      {scripts.filter(s => s.parentId === id).map(s => <ScriptRow key={s.id} script={s} actions={actions} />)}
    </div>
  )
  return (
    <div className="script-services">
      {selectedPart && container(selectedPart.id, `In ${selectedPart.name}`)}
      {container('Workspace', 'Workspace scripts')}
      {container('ReplicatedStorage', 'ReplicatedStorage')}
      {container('ServerScriptService', 'ServerScriptService')}
      {container('ServerStorage', 'ServerStorage')}
      <div className="script-container-row"><span>StarterPlayer</span></div>
      <div className="script-nested">
        {container('StarterCharacterScripts', 'StarterCharacterScripts')}
        {container('StarterPlayerScripts', 'StarterPlayerScripts')}
      </div>
    </div>
  )
}
