import { useMemo, useState } from 'react'
import { ArrowUpRight, ChevronDown, CircleHelp, Download, Layers3, Ruler, ScanLine, ShieldCheck, Sparkles, WandSparkles } from 'lucide-react'

type Unit = 'mm' | 'cm'
type Surface = 'lid' | 'palmrest' | 'bottom'
const toMm = (v: number, unit: Unit) => unit === 'cm' ? v * 10 : v
const fmt = (n: number) => Number.isInteger(n) ? String(n) : n.toFixed(1)

function App() {
  const [brand, setBrand] = useState('Other / not listed')
  const [model, setModel] = useState('')
  const [unit, setUnit] = useState<Unit>('mm')
  const [width, setWidth] = useState('')
  const [depth, setDepth] = useState('')
  const [radius, setRadius] = useState('8')
  const [surface, setSurface] = useState<Surface>('lid')
  const [generated, setGenerated] = useState(false)
  const [error, setError] = useState('')

  const dims = useMemo(() => {
    const w = toMm(Number(width), unit)
    const h = toMm(Number(depth), unit)
    const r = toMm(Number(radius || 0), unit)
    if (!Number.isFinite(w) || !Number.isFinite(h) || w <= 0 || h <= 0) return null
    return { w, h, r: Math.max(0, Math.min(r, Math.min(w, h) / 2)) }
  }, [width, depth, radius, unit])

  const generate = () => {
    if (!dims) { setError('Enter a valid width and depth to generate your template.'); setGenerated(false); return }
    if (dims.w > 600 || dims.h > 600) { setError('Check your units: dimensions above 600 mm are unusual for a laptop panel.'); setGenerated(false); return }
    setError('')
    setGenerated(true)
  }

  const exportSvg = () => {
    if (!dims) return
    const pad = 20
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${dims.w + pad * 2}mm" height="${dims.h + pad * 2}mm" viewBox="0 0 ${dims.w + pad * 2} ${dims.h + pad * 2}"><title>SkinForge ${surface} outline — ${dims.w} × ${dims.h} mm</title><rect x="${pad}" y="${pad}" width="${dims.w}" height="${dims.h}" rx="${dims.r}" ry="${dims.r}" fill="none" stroke="#111" stroke-width=".25"/><text x="${pad}" y="${dims.h + pad + 12}" font-family="Arial" font-size="4">SKINFORGE • ${surface.toUpperCase()} • ${dims.w} × ${dims.h} mm</text></svg>`
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `skinforge-${surface}-${dims.w}x${dims.h}mm.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  const printTemplate = () => {
    if (!dims) return
    const win = window.open('', '_blank', 'width=900,height=700')
    if (!win) { setError('Allow pop-ups to open the print view.'); return }
    win.document.write(`<html><head><title>SkinForge print template</title><style>@page{margin:12mm}body{font:12px Arial;color:#111}svg{max-width:100%;height:auto}</style></head><body><h2>SkinForge — ${surface} template</h2><p>Target size: ${dims.w} × ${dims.h} mm. Print at 100% / Actual size; disable Fit to page.</p><svg xmlns="http://www.w3.org/2000/svg" width="${dims.w}mm" height="${dims.h}mm" viewBox="0 0 ${dims.w} ${dims.h}"><rect x=".2" y=".2" width="${dims.w - .4}" height="${dims.h - .4}" rx="${dims.r}" ry="${dims.r}" fill="none" stroke="#111" stroke-width=".4"/></svg><p>Verify printed dimensions with a ruler. This draft does not include device-specific openings or details.</p><script>window.onload=()=>window.print()<\/script></body></html>`)
    win.document.close()
  }

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#"><span className="brand-mark"><ScanLine size={19}/></span><span>SKIN<span className="accent">FORGE</span><small>DEVICE SKIN LAB</small></span></a>
      <nav><a href="#generator">Generator</a><a href="#workflow">How it works</a><a href="#accuracy">Accuracy</a></nav>
      <a className="top-cta" href="#generator">Start creating <ArrowUpRight size={15}/></a>
    </header>
    <main>
      <section className="hero">
        <div>
          <div className="eyebrow"><i/> FREE CREATOR WORKSPACE</div>
          <h1>Make your device<br/><span>fit your vision.</span></h1>
          <p className="hero-text">Turn laptop measurements into a clean, scalable skin outline. No tracing. No drawing. Enter the dimensions and let SkinForge build your starting template.</p>
          <div className="hero-actions"><a className="primary-btn" href="#generator">Generate a cutout <ArrowUpRight size={17}/></a><a className="text-link" href="#workflow">Explore the process ↗</a></div>
          <div className="stats"><div><b>01</b><small>MEASURE</small></div><div><b>02</b><small>GENERATE</small></div><div><b>03</b><small>EXPORT</small></div></div>
        </div>
        <div className="hero-visual"><div className="orbit"/><div className="laptop-art"><div className="lid">SF</div><div className="base"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div></div><div className="float-tag">VECTOR OUTLINE <b>LIVE</b></div></div>
      </section>

      <section id="generator" className="generator-section">
        <div className="section-heading"><div><div className="eyebrow">THE CUTOUT ENGINE / 001</div><h2>Start with your <span>dimensions.</span></h2></div><p>Give us the panel size. We'll generate a dimensioned vector outline you can inspect and export.</p></div>
        <div className="workspace">
          <div className="form-panel">
            <div className="panel-title"><b>01</b><div><h3>Device parameters</h3><p>Tell us what we're shaping.</p></div></div>
            <label>MANUFACTURER</label>
            <div className="select-wrap"><select value={brand} onChange={e=>setBrand(e.target.value)}><option>Other / not listed</option><option>HP</option><option>Dell</option><option>Lenovo</option><option>Apple</option><option>ASUS</option><option>Acer</option><option>Microsoft</option></select><ChevronDown size={15}/></div>
            <label>MODEL NAME <small>OPTIONAL</small></label>
            <input value={model} onChange={e=>setModel(e.target.value)} placeholder="e.g. ThinkPad T14 Gen 4"/>
            <div className="field-row"><div><label>PANEL WIDTH</label><input type="number" min="1" value={width} onChange={e=>setWidth(e.target.value)} placeholder="e.g. 350"/></div><div><label>PANEL DEPTH</label><input type="number" min="1" value={depth} onChange={e=>setDepth(e.target.value)} placeholder="e.g. 240"/></div></div>
            <div className="field-row"><div><label>UNITS</label><div className="unit-toggle"><button className={unit==='mm'?'active':''} onClick={()=>setUnit('mm')}>mm</button><button className={unit==='cm'?'active':''} onClick={()=>setUnit('cm')}>cm</button></div></div><div><label>CORNER RADIUS</label><input type="number" min="0" value={radius} onChange={e=>setRadius(e.target.value)}/></div></div>
            <label>WHAT ARE YOU GENERATING?</label>
            <div className="surface-options">
              <button className={surface==='lid'?'selected':''} onClick={()=>setSurface('lid')}><b>Top cover</b><small>Screen lid exterior</small></button>
              <button className={surface==='palmrest'?'selected':''} onClick={()=>setSurface('palmrest')}><b>Palm rest</b><small>Keyboard deck panel</small></button>
              <button className={surface==='bottom'?'selected':''} onClick={()=>setSurface('bottom')}><b>Bottom panel</b><small>Underside exterior</small></button>
            </div>
            <button className="generate-btn" onClick={generate}><WandSparkles size={17}/> Generate cutout <ArrowUpRight size={17}/></button>
            {error && <p className="error-msg">{error}</p>}
            <p className="privacy-note"><ShieldCheck size={14}/> Measurements stay in this browser.</p>
          </div>
          <div className="preview-panel">
            <div className="preview-top"><div><small>LIVE CANVAS</small><h3>Template preview</h3></div><span className={generated?'status ready':'status'}>{generated?'GENERATED':'AWAITING INPUT'}</span></div>
            <div className="canvas"><div className="canvas-center">
              {generated && dims ? <svg className="template-svg" viewBox={`0 0 ${dims.w + 80} ${dims.h + 80}`} role="img" aria-label="Generated laptop skin outline">
                <defs><pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".55" fill="#1b9fa6" opacity=".35"/></pattern></defs>
                <rect x="40" y="40" width={dims.w} height={dims.h} rx={dims.r} fill="url(#dots)" stroke="#4be1d2" strokeWidth="1.2"/>
                <path d={`M40 18 H${dims.w + 40} M18 40 V${dims.h + 40}`} stroke="#8aa6b5" strokeWidth=".7" fill="none"/>
                <text x={dims.w/2+40} y="12" fill="#a9c4cf" fontSize="7" textAnchor="middle">{fmt(dims.w)} mm</text>
                <text x="8" y={dims.h/2+40} fill="#a9c4cf" fontSize="7" textAnchor="middle" transform={`rotate(-90 8 ${dims.h/2+40})`}>{fmt(dims.h)} mm</text>
              </svg> : <div className="empty-preview"><ScanLine size={30}/><b>Your cutout will appear here</b><span>Enter panel width and depth, then generate.</span></div>}
            </div><span className="canvas-zoom">100% VIEW</span></div>
            <div className="preview-meta"><div><small>DEVICE</small><b>{brand}{model ? ` / ${model}` : ''}</b></div><div><small>OUTPUT</small><b>{generated && dims ? `${fmt(dims.w)} × ${fmt(dims.h)} mm` : 'Not generated'}</b></div><div><small>GEOMETRY</small><b>{generated?'Rounded rectangle':'Awaiting dimensions'}</b></div></div>
            <div className="export-row"><button disabled={!generated} onClick={exportSvg}><Download size={16}/> Export SVG</button><button disabled={!generated} onClick={printTemplate}>Print template <ArrowUpRight size={15}/></button></div>
          </div>
        </div>
      </section>

      <section id="workflow" className="workflow"><div className="eyebrow">A SIMPLE WORKFLOW / 002</div><h2>From dimensions to <span>direction.</span></h2><div className="workflow-grid"><article><Ruler/><small>01 / INPUT</small><h3>Set the scale</h3><p>Enter panel width, depth and corner radius using a consistent unit system.</p></article><article><Layers3/><small>02 / GENERATE</small><h3>Build the outline</h3><p>Create a vector starting shape with physical dimensions embedded in the export.</p></article><article><Sparkles/><small>03 / CREATE</small><h3>Make it yours</h3><p>Next: add artwork concepts, surface-aware previews and animated product showcases.</p></article></div></section>
      <section id="accuracy" className="accuracy"><CircleHelp/><div><div className="eyebrow">PRECISION NOTE / READ BEFORE PRINTING</div><h3>A measured outline is a starting point — not a verified device fit.</h3><p>This version uses only the width, depth and corner radius you provide. It does not detect hinges, vents, logos, ports, openings or irregular edges from photos. Check the outline against your actual laptop and print at <b>100% / Actual size</b>. Never assume an unverified template is ready to cut.</p></div></section>
    </main>
    <footer><a className="brand" href="#">SKIN<span className="accent">FORGE</span></a><span>FREE TO CREATE. BUILT FOR MAKERS.</span><span>© 2026 SKINFORGE</span></footer>
  </div>
}
export default App
