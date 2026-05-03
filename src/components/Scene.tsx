import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import ImageSphere from './ImageSphere'

export default function Scene() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 8], fov: 55, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={['#000000']} />
      <fog attach="fog" args={['#000000', 8, 18]} />

      <ambientLight intensity={1.2} />

      <Stars
        radius={40}
        depth={30}
        count={2200}
        factor={3}
        saturation={0}
        fade
        speed={0.4}
      />

      <Suspense fallback={null}>
        <ImageSphere />
      </Suspense>
    </Canvas>
  )
}
