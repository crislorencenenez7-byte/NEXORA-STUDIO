import { useState } from 'react'
import { Download, Box, Circle, Cylinder, Mountain, Film, Music2, Sparkles, Package, Save } from 'lucide-react'
import type { ReactNode } from 'react'

type Obj = { id:string; name:string; type:string; position:number[]; rotation:number[]; scale:number[]; color:string; parentId:string }
type Props = {
  tab:string; objects:Obj[]; selected:Obj | undefined;
  onAdd:(type:'Cube'|'Sphere'|'Cylinder')=>void;
  onColor:(color:string)=>void; onLog:(message:string)=>void;
  onSave:()=>void; onExport:(format:'nexora'|'json')=>void;
}
const tabs = ['Assets','Terrain','Script','Test','Animation','Audio','AI','Visual','Export']
const scriptTemplates: Record<string,string> = {
  'Server Script': '-- ServerScriptService/GameManager.server.luau\nlocal Players = game:GetService(\"Players\")\n\nPlayers.PlayerAdded:Connect(function(player)\n    print(player.Name .. \" joined the game!\")\nend)\n',
  'Local Script': '-- StarterPlayerScripts/Controls.client.luau\nlocal Players = game:GetService(\"Players\")\nlocal player = Players.LocalPlayer\n\nprint(\"Welcome, \" .. player.Name)\n',
  'Module Script': '-- ReplicatedStorage/Shared/Utils.luau\nlocal Utils = {}\n\nfunction Utils.Greet(name: string): string\n    return \"Hello, \" .. name\nend\n\nreturn Utils\n'
}

export default function StudioSystems({tab,objects,selected,onAdd,onColor,onLog,onSave,onExport}:Props) {
  const [scriptKind,setScriptKind] = useState('Server Script')
  const [script,setScript] = useState(scriptTemplates['Server Script'])
  const [scriptOutput,setScriptOutput] = useState('Luau editor ready. Select a script type and save your .luau source.')
  const [gravity,setGravity] = useState(true)
  const [terrainHeight,setTerrainHeight] = useState(2)
  const [keyframe,setKeyframe] = useState(0)
  const [audioFrequency,setAudioFrequency] = useState(440)
  const [aiPrompt,setAiPrompt] = useState('')
  const [aiAnswer,setAiAnswer] = useState('I can explain the editor and help draft NEXORA Script. This offline assistant does not send your project to a server.')
  const [nodes,setNodes] = useState(['On Start','Move Object','Set Color'])
  const [material,setMaterial] = useState('Standard')
  const [terrainSeed,setTerrainSeed] = useState(7)
  const title = tabs.includes(tab) ? tab : 'Assets'
  const saveLuauScript = () => {
    try {
      const key = `nexora-luau-${scriptKind.toLowerCase().replaceAll(' ', '-')}`
      localStorage.setItem(key, script)
      setScriptOutput(`Saved ${scriptKind} source locally as ${key}.luau\nNative Luau VM execution is provided by the C++ runtime target, not this WebView preview.`)
      onLog(`Saved ${scriptKind} Luau source.`)
    } catch { setScriptOutput('Could not save script in local storage.') }
  }
  const loadLuauTemplate = (kind:string) => {
    setScriptKind(kind)
    const key = `nexora-luau-${kind.toLowerCase().replaceAll(' ', '-')}`
    setScript(localStorage.getItem(key) ?? scriptTemplates[kind])
    setScriptOutput(`${kind} template loaded. Save to keep your changes.`)
  }
  const playTone = () => {
    try {
      const AudioCtx = window.AudioContext
      const ctx = new AudioCtx()
      const oscillator = ctx.createOscillator(); const gain = ctx.createGain()
      oscillator.frequency.value = audioFrequency; gain.gain.value = 0.08
      oscillator.connect(gain); gain.connect(ctx.destination); oscillator.start()
      gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.45)
      oscillator.stop(ctx.currentTime+0.46)
      oscillator.onended = () => void ctx.close()
      onLog(`Audio preview played at ${audioFrequency} Hz.`)
    } catch { onLog('Audio preview is unavailable in this WebView.') }
  }
  const askAI = () => {
    const q=aiPrompt.trim(); if(!q) return
    setAiAnswer(q.toLowerCase().includes('script') ? 'Start with print("Hello!"). NEXORA is adopting the official Luau language. Use Server Script, Local Script, and Module Script templates in the Script tab.' : q.toLowerCase().includes('physics') ? 'Phase 4 will use a fixed-step physics simulation with gravity, colliders, and rigid bodies. The current play mode is a preview, not a full physics simulation.' : 'I can help plan editor workflows. Try asking about scripts, physics, assets, materials, or exporting a project. This is an offline rule-based assistant prototype.')
  }
  const addNode=(name:string)=>{setNodes(v=>[...v,name]);onLog(`Visual node added: ${name}`)}
  const panel=(heading:string,children:ReactNode)=><div className="nx-system-panel"><div className="nx-system-heading">{heading}</div>{children}</div>

  if(title==='Assets') return panel('ASSET LIBRARY',<>
    <p className="nx-muted">Insert built-in primitives into the current Workspace.</p>
    <div className="nx-asset-grid">
      <button onClick={()=>onAdd('Cube')}><Box/><b>Part</b><small>Cube</small></button>
      <button onClick={()=>onAdd('Sphere')}><Circle/><b>Sphere</b><small>Round</small></button>
      <button onClick={()=>onAdd('Cylinder')}><Cylinder/><b>Cylinder</b><small>Tube</small></button>
    </div>
    <div className="nx-system-heading">MATERIALS</div>
    <label className="nx-field">Material preset<select value={material} onChange={e=>{setMaterial(e.target.value);onLog(`Material preset selected: ${e.target.value}.`)}}><option>Standard</option><option>Metallic</option><option>Matte</option><option>Plastic</option><option>Emissive preview</option></select></label>
    <label className="nx-field">Selected object color<input type="color" value={selected?.color ?? '#3988d8'} disabled={!selected} onChange={e=>onColor(e.target.value)}/></label>
    <p className="nx-muted">Material presets are currently metadata; color is applied to the selected scene object.</p>
  </>)
  if(title==='Terrain') return panel('TERRAIN TOOLS',<>
    <p className="nx-muted">Create editable terrain starter tiles. Terrain sculpting and chunk streaming are future engine work.</p>
    <label className="nx-field">Tile height <input type="range" min="1" max="12" value={terrainHeight} onChange={e=>setTerrainHeight(Number(e.target.value))}/><b>{terrainHeight}</b></label>
    <label className="nx-field">Seed <input type="number" value={terrainSeed} onChange={e=>setTerrainSeed(Number(e.target.value)||1)}/></label>
    <button className="nx-primary" onClick={()=>{onAdd('Cube');onLog(`Terrain foundation tile requested (height ${terrainHeight}, seed ${terrainSeed}). Set its scale in Properties.`)}}><Mountain size={15}/> Add terrain tile</button>
    <p className="nx-muted">Current limitation: adds a primitive tile; heightmap sculpting is not implemented yet.</p>
  </>)
  if(title==='Script') return panel('NEXORA LUAU SCRIPT EDITOR · .LUAU',<>
    <p className="nx-muted">Luau is the scripting language for NEXORA games. Server and client scripts run in separate runtime contexts.</p>
    <label className="nx-field">Script type<select value={scriptKind} onChange={e=>loadLuauTemplate(e.target.value)}><option>Server Script</option><option>Local Script</option><option>Module Script</option></select></label>
    <div className="nx-status-card"><b>{scriptKind}</b><span>{scriptKind==='Server Script'?'Server-side game logic':scriptKind==='Local Script'?'Client-side input, camera and UI':'Reusable shared module'}</span></div>
    <textarea className="nx-code-editor" spellCheck={false} value={script} onChange={e=>setScript(e.target.value)}/>
    <div className="nx-inline-actions"><button className="nx-primary" onClick={saveLuauScript}><Save size={14}/> Save .luau script</button><button onClick={()=>loadLuauTemplate(scriptKind)}>Reload template</button></div>
    <pre className="nx-output">{scriptOutput}</pre>
    <p className="nx-muted">Editor templates use Luau syntax. The native C++ Luau VM target is separate from this WebView editor; game services and server-client networking are being integrated in engine runtime stages.</p>
  </>)
  if(title==='Test') return panel('PLAYTEST & PHYSICS',<>
    <div className="nx-status-card"><b>Playtest controls</b><span>Use the main Play button to enter or leave preview mode.</span></div>
    <label className="nx-check"><input type="checkbox" checked={gravity} onChange={e=>setGravity(e.target.checked)}/> Gravity enabled (simulation setting)</label>
    <div className="nx-stat-grid"><div><small>Objects</small><b>{objects.length}</b></div><div><small>Gravity</small><b>{gravity?'On':'Off'}</b></div></div>
    <p className="nx-muted">Physics engine integration is not yet active. These settings are stored in the editor session only.</p>
  </>)
  if(title==='Animation') return panel('ANIMATION TIMELINE',<>
    <div className="nx-status-card"><b>Selected: {selected?.name ?? 'None'}</b><span>Animation tracks and keyframe data foundation.</span></div>
    <label className="nx-field">Timeline frame <input type="range" min="0" max="120" value={keyframe} onChange={e=>setKeyframe(Number(e.target.value))}/><b>{keyframe} / 120</b></label>
    <button className="nx-primary" disabled={!selected} onClick={()=>onLog(`Keyframe marker created at frame ${keyframe} for ${selected?.name}.`)}><Film size={15}/> Add keyframe marker</button>
    <p className="nx-muted">Keyframe markers are currently logged, not persisted as animated tracks.</p>
  </>)
  if(title==='Audio') return panel('AUDIO WORKSPACE',<>
    <p className="nx-muted">Web Audio preview tone. This verifies audio output; it is not a full asset importer or mixer.</p>
    <label className="nx-field">Preview frequency <input type="range" min="110" max="880" step="10" value={audioFrequency} onChange={e=>setAudioFrequency(Number(e.target.value))}/><b>{audioFrequency} Hz</b></label>
    <button className="nx-primary" onClick={playTone}><Music2 size={15}/> Play audio preview</button>
  </>)
  if(title==='AI') return panel('NEXORA AI ASSISTANT',<>
    <div className="nx-ai-answer">{aiAnswer}</div>
    <textarea className="nx-ai-input" placeholder="Ask about NEXORA Studio..." value={aiPrompt} onChange={e=>setAiPrompt(e.target.value)}/>
    <button className="nx-primary" onClick={askAI}><Sparkles size={15}/> Ask offline assistant</button>
    <p className="nx-muted">Offline prototype only. No remote model/API is connected.</p>
  </>)
  if(title==='Visual') return panel('VISUAL SCRIPTING',<>
    <p className="nx-muted">Starter node graph. Add nodes to assemble a draft flow.</p>
    <div className="nx-node-canvas">{nodes.map((n,i)=><div className="nx-node" key={`${n}-${i}`}><span/>{n}<small>NODE {i+1}</small></div>)}</div>
    <div className="nx-inline-actions"><button onClick={()=>addNode('Wait')}>+ Wait</button><button onClick={()=>addNode('Print Message')}>+ Print</button><button onClick={()=>addNode('Set Position')}>+ Set Position</button></div>
    <p className="nx-muted">Node connections and graph execution are not implemented yet.</p>
  </>)
  return panel('PROJECT EXPORT & PUBLISH',<>
    <div className="nx-status-card"><b>Project: NEXORA Studio</b><span>{objects.length} scene objects · local project data</span></div>
    <button className="nx-primary" onClick={onSave}><Save size={15}/> Save project file</button>
    <button onClick={()=>onExport('nexora')}><Package size={15}/> Export .nexora project</button>
    <button onClick={()=>onExport('json')}><Download size={15}/> Export scene JSON</button>
    <p className="nx-muted">Android APK/game publishing requires the separate runtime template and Android build toolchain. This editor export does not compile an APK.</p>
  </>)
}
