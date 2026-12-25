import { listVersions, type ProjectData } from './project'

export default function ProjectPanel({ onExport, onOpen, onRestore, onClose }: {
  onExport: () => void; onOpen: () => void; onRestore: (data: ProjectData) => void; onClose: () => void
}) {
  const versions = listVersions()
  return (
    <div className="project-panel" role="dialog" aria-label="Project">
      <header><b>Project</b><button onClick={onClose}>Close</button></header>
      <button onClick={onExport}>Save a copy to a file</button>
      <button onClick={onOpen}>Open a project file</button>
      <h4>Restore points</h4>
      {versions.length === 0 && <p>None yet.</p>}
      {versions.map(version => (
        <button key={version.time} onClick={() => onRestore(version.data)}>
          {new Date(version.time).toLocaleString()} · {version.data.objects.length} parts, {version.data.scripts.length} scripts
        </button>
      ))}
      <p>Opening or restoring can be undone.</p>
    </div>
  )
}
