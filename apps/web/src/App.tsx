import React, { useEffect, useState } from 'react'
import Hub3D, { HubNode } from './components/Hub3D'
import ErrorBoundary from './components/ErrorBoundary'

export default function App() {
  const [nodes, setNodes] = useState<HubNode[]>([])
  const [parallel, setParallel] = useState(false)

  useEffect(() => {
    fetch('/api/artworks?limit=120')
      .then(r => r.json())
      .then(data => {
        const items = (data.items || []).map((a: any, i: number) => ({
          id: a.id,
          label: a.title,
          color: a.color,
          texture: a.texture,
          variantTexture: a.variantTexture,
          position: [
            (Math.sin(i * 12.9898) * 43758.5453 % 1 - 0.5) * 24,
            (Math.sin(i * 78.233) * 12345.6789 % 1 - 0.5) * 12,
            (Math.sin(i * 3.1415) * 24680.1357 % 1 - 0.5) * -14,
          ] as [number, number, number],
          slug: a.slug,
          paletteHex: a.paletteHex,
          mood: a.mood,
        }))
        setNodes(items)
      })
      .catch(console.error)
  }, [])

  return (
    <>
      <div style={{position:'absolute',top:12,left:12,zIndex:10,display:'flex',gap:8}}>
        <button onClick={() => setParallel(p => !p)} style={{padding:'8px 12px',borderRadius:8,border:'1px solid #334',background:'#121826',color:'#eaeef9'}}>
          {parallel ? 'Parallel: ON' : 'Parallel: OFF'}
        </button>
      </div>
      <ErrorBoundary>
        <Hub3D nodes={nodes} parallel={parallel} />
      </ErrorBoundary>
    </>
  )
}