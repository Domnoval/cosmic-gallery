import React, { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber'

export type HubNode = {
  id: string
  label: string
  color: string
  texture: string
  variantTexture?: string
  position: [number, number, number]
  slug?: string
  paletteHex?: string[]
  mood?: string[]
}

function useCameraFocus(target: THREE.Vector3 | null) {
  const { camera } = useThree()
  const [t, setT] = useState(0)
  const start = useRef(new THREE.Vector3())
  const end = useRef(new THREE.Vector3())

  useFrame((_, dt) => {
    if (target) {
      if (t === 0) start.current.copy(camera.position)
      end.current.copy(target.clone().add(new THREE.Vector3(0, 0, 3.5)))
      const nt = Math.min(1, t + dt * 0.8)
      camera.position.lerpVectors(start.current, end.current, nt)
      camera.lookAt(target)
      setT(nt)
    } else if (t > 0) setT(0)
  })
}

function Billboard({ node, parallel, onHover, onClick }: {
  node: HubNode
  parallel: boolean
  onHover: (n: HubNode | null, x: number, y: number) => void
  onClick: (n: HubNode) => void
}) {
  const group = useRef<THREE.Group>(null)
  const [textureError, setTextureError] = useState(false)
  
  // Ensure we have a valid texture URL
  const textureUrl = (parallel && node.variantTexture) ? node.variantTexture : node.texture
  if (!textureUrl || textureError) {
    // Return a placeholder mesh with color instead of texture
    const fallbackMat = useMemo(() => new THREE.MeshBasicMaterial({ 
      color: node.color || '#666666', 
      transparent: true,
      opacity: 0.8 
    }), [node.color])
    const geo = useMemo(() => new THREE.PlaneGeometry(1.4, 1.4), [])
    
    return (
      <group ref={group} position={node.position}>
        <mesh
          geometry={geo}
          material={fallbackMat}
          onPointerOver={(e) => onHover(node, e.clientX, e.clientY)}
          onPointerOut={() => onHover(null, 0, 0)}
          onClick={() => onClick(node)}
        />
      </group>
    )
  }

  let tex: THREE.Texture
  try {
    tex = useLoader(THREE.TextureLoader, textureUrl, (loader) => {
      // Add error handling for texture loading
      loader.onError = () => {
        console.warn('Failed to load texture for node:', node.id, textureUrl)
        setTextureError(true)
      }
    })
  } catch (error) {
    console.warn('Texture loading error for node:', node.id, error)
    setTextureError(true)
    return null
  }

  const mat = useMemo(() => new THREE.MeshBasicMaterial({ map: tex, transparent: true }), [tex])
  const geo = useMemo(() => new THREE.PlaneGeometry(1.4, 1.4), [])

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.getElapsedTime()
    group.current.rotation.y = Math.sin(t * 0.25 + node.position[0]) * 0.25
    group.current.position.y = node.position[1] + Math.sin(t * 0.6 + node.position[0]) * 0.15
  })

  return (
    <group ref={group} position={node.position}>
      <mesh
        geometry={geo}
        material={mat}
        onPointerOver={(e) => onHover(node, e.clientX, e.clientY)}
        onPointerOut={() => onHover(null, 0, 0)}
        onClick={() => onClick(node)}
      />
    </group>
  )
}

function Scene({ nodes, parallel, onHover, onClick, focus }: {
  nodes: HubNode[]
  parallel: boolean
  onHover: (n: HubNode | null, x: number, y: number) => void
  onClick: (n: HubNode) => void
  focus: THREE.Vector3 | null
}) {
  useCameraFocus(focus)
  
  return (
    <>
      {nodes.map((n) => (
        <Billboard key={n.id} node={n} parallel={parallel} onHover={onHover} onClick={onClick} />
      ))}
      <ambientLight intensity={1} />
    </>
  )
}

export default function Hub3D({ nodes, parallel }: { nodes: HubNode[]; parallel: boolean }) {
  const [hover, setHover] = useState<{ n: HubNode | null; x: number; y: number }>({ n: null, x: 0, y: 0 })
  const [focus, setFocus] = useState<THREE.Vector3 | null>(null)

  const onHover = (n: HubNode | null, x: number, y: number) => setHover({ n, x, y })
  const onClick = (n: HubNode) => setFocus(new THREE.Vector3(...n.position))

  // Show loading state if no nodes yet
  if (!nodes || nodes.length === 0) {
    return (
      <div style={{ 
        position: 'absolute', 
        top: '50%', 
        left: '50%', 
        transform: 'translate(-50%, -50%)',
        color: '#eaeef9',
        fontSize: '18px'
      }}>
        Loading gallery...
      </div>
    )
  }

  return (
    <>
      {hover.n && (
        <div style={{ position: 'fixed', left: hover.x + 12, top: hover.y + 12, background: '#0b1220cc', color: '#eaeef9', border: '1px solid #334', padding: '8px 10px', borderRadius: 8, pointerEvents: 'none', zIndex: 20, maxWidth: 260 }}>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>{hover.n.label}</div>
          {hover.n.mood?.length ? <div style={{ opacity: 0.8, fontSize: 12 }}>Mood: {hover.n.mood.join(', ')}</div> : null}
          {hover.n.paletteHex?.length ? (
            <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
              {hover.n.paletteHex.slice(0,5).map((h, i) => (
                <span key={i} style={{ width: 14, height: 14, background: h, borderRadius: 3, border: '1px solid #223' }} />
              ))}
            </div>
          ) : null}
        </div>
      )}
      <Canvas camera={{ position: [0, 0, 18], fov: 60 }}>
        <Scene nodes={nodes} parallel={parallel} onHover={onHover} onClick={onClick} focus={focus} />
      </Canvas>
    </>
  )
}