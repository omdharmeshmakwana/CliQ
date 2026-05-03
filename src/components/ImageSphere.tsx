import { useMemo, useRef } from 'react'
import { useFrame, useLoader } from '@react-three/fiber'
import * as THREE from 'three'

const COUNT = 44
const RADIUS = 4.6

const IMAGE_URLS = Array.from(
  { length: COUNT },
  (_, i) => `https://picsum.photos/seed/cliq-${i + 7}/360/450`
)

function fibonacciSphere(samples: number, radius: number): THREE.Vector3[] {
  const points: THREE.Vector3[] = []
  const phi = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / Math.max(1, samples - 1)) * 2
    const r = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = phi * i
    const x = Math.cos(theta) * r
    const z = Math.sin(theta) * r
    points.push(new THREE.Vector3(x * radius, y * radius, z * radius))
  }
  return points
}

export default function ImageSphere() {
  const groupRef = useRef<THREE.Group>(null!)
  const innerRef = useRef<THREE.Group>(null!)
  const textures = useLoader(THREE.TextureLoader, IMAGE_URLS)
  const positions = useMemo(() => fibonacciSphere(COUNT, RADIUS), [])

  useMemo(() => {
    textures.forEach((t) => {
      t.colorSpace = THREE.SRGBColorSpace
      t.minFilter = THREE.LinearFilter
      t.magFilter = THREE.LinearFilter
      t.anisotropy = 8
    })
  }, [textures])

  const target = useRef({ x: 0, y: 0 })

  useFrame((state, delta) => {
    if (!groupRef.current || !innerRef.current) return

    innerRef.current.rotation.y += delta * 0.085
    innerRef.current.rotation.x += delta * 0.012

    target.current.x = state.mouse.y * 0.35
    target.current.y = -state.mouse.x * 0.5

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      target.current.x,
      0.04
    )
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      target.current.y,
      0.04
    )

    const breathe = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.012
    innerRef.current.scale.setScalar(breathe)
  })

  return (
    <group ref={groupRef}>
      <group ref={innerRef}>
        {positions.map((pos, i) => (
          <ImagePlane key={i} position={pos} texture={textures[i]} index={i} />
        ))}
      </group>
    </group>
  )
}

function ImagePlane({
  position,
  texture,
  index,
}: {
  position: THREE.Vector3
  texture: THREE.Texture
  index: number
}) {
  const ref = useRef<THREE.Mesh>(null!)
  const matRef = useRef<THREE.MeshBasicMaterial>(null!)

  const aspect = useMemo(() => {
    const img = texture.image as HTMLImageElement | undefined
    if (img && img.width && img.height) return img.width / img.height
    return 0.8
  }, [texture])

  const baseScale = 0.95 + (index % 5) * 0.05

  useFrame((state) => {
    if (!ref.current) return
    ref.current.lookAt(0, 0, 0)
    ref.current.rotateY(Math.PI)

    if (matRef.current) {
      const worldPos = new THREE.Vector3()
      ref.current.getWorldPosition(worldPos)
      const camDist = worldPos.distanceTo(state.camera.position)
      const t = THREE.MathUtils.clamp((camDist - 3) / 8, 0, 1)
      matRef.current.opacity = THREE.MathUtils.lerp(0.6, 0.18, t)
    }
  })

  const w = baseScale * aspect
  const h = baseScale

  return (
    <mesh ref={ref} position={position}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial
        ref={matRef}
        map={texture}
        transparent
        side={THREE.DoubleSide}
        toneMapped={false}
      />
    </mesh>
  )
}
