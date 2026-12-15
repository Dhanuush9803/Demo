import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { AdaptiveDpr, Environment, Float, Lightformer, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function Sculpture() {
  const group = useRef<THREE.Group>(null)
  const knot = useRef<THREE.Mesh>(null)
  const ringA = useRef<THREE.Mesh>(null)
  const ringB = useRef<THREE.Mesh>(null)
  const satellites = useRef<THREE.Group>(null)

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime

    if (group.current) {
      group.current.rotation.y = THREE.MathUtils.damp(
        group.current.rotation.y,
        state.pointer.x * 0.38 + Math.sin(t * 0.24) * 0.14,
        2.2,
        dt,
      )
      group.current.rotation.x = THREE.MathUtils.damp(
        group.current.rotation.x,
        -state.pointer.y * 0.26 + Math.sin(t * 0.31) * 0.05,
        2.2,
        dt,
      )
    }

    if (knot.current) {
      knot.current.rotation.x += dt * 0.12
      knot.current.rotation.z += dt * 0.07
    }
    if (ringA.current) ringA.current.rotation.z += dt * 0.1
    if (ringB.current) ringB.current.rotation.z -= dt * 0.14
    if (satellites.current) satellites.current.rotation.y += dt * 0.16
  })

  return (
    <group ref={group} scale={0.94}>
      <Float speed={1.25} rotationIntensity={0.18} floatIntensity={0.5}>
        <mesh ref={knot}>
          <torusKnotGeometry args={[1.08, 0.4, 260, 44, 2, 3]} />
          <meshPhysicalMaterial
            color="#d7dce6"
            metalness={1}
            roughness={0.13}
            clearcoat={1}
            clearcoatRoughness={0.07}
            envMapIntensity={1.5}
            iridescence={0.22}
            iridescenceIOR={1.6}
          />
        </mesh>

        <mesh ref={ringA} rotation={[Math.PI / 2.25, 0.22, 0.45]}>
          <torusGeometry args={[2.26, 0.016, 16, 200]} />
          <meshStandardMaterial
            color="#d4ff3f"
            emissive="#b6ff1a"
            emissiveIntensity={2.4}
            toneMapped={false}
          />
        </mesh>

        <mesh ref={ringB} rotation={[-0.52, 0.95, 0.18]}>
          <torusGeometry args={[2.05, 0.008, 12, 200]} />
          <meshStandardMaterial
            color="#b9a9ff"
            emissive="#8b6cff"
            emissiveIntensity={1.6}
            toneMapped={false}
          />
        </mesh>

        <group ref={satellites}>
          <mesh position={[2.26, 0.55, 0.3]}>
            <sphereGeometry args={[0.085, 32, 32]} />
            <meshPhysicalMaterial
              color="#d4ff3f"
              metalness={0.3}
              roughness={0.15}
              clearcoat={1}
              emissive="#9bd914"
              emissiveIntensity={0.6}
            />
          </mesh>
          <mesh position={[-2.1, -0.72, 0.45]}>
            <sphereGeometry args={[0.06, 24, 24]} />
            <meshStandardMaterial
              color="#d4ff3f"
              emissive="#b6ff1a"
              emissiveIntensity={2.2}
              toneMapped={false}
            />
          </mesh>
          <mesh position={[0.7, -2.05, 0.2]}>
            <sphereGeometry args={[0.11, 32, 32]} />
            <meshPhysicalMaterial
              color="#ffffff"
              metalness={1}
              roughness={0.06}
              envMapIntensity={1.8}
            />
          </mesh>
        </group>
      </Float>
    </group>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8.2], fov: 38 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} />
        <pointLight position={[-3.5, 1, 3]} color="#c8ff3d" intensity={22} distance={10} />
        <pointLight position={[3.5, 1.5, 2]} color="#8b6cff" intensity={26} distance={10} />

        <Environment resolution={256} frames={1}>
          <group>
            <Lightformer
              form="rect"
              intensity={7}
              color="#ffffff"
              position={[0, 5, 3]}
              scale={[8, 2.5, 1]}
            />
            <Lightformer
              form="rect"
              intensity={4}
              color="#c8ff3d"
              position={[-6, 0, 0]}
              scale={[2.5, 8, 1]}
            />
            <Lightformer
              form="rect"
              intensity={4.5}
              color="#8b6cff"
              position={[6, 1, -1]}
              scale={[2.5, 8, 1]}
            />
            <Lightformer
              form="ring"
              intensity={2.5}
              color="#ffffff"
              position={[0, 2, -6]}
              scale={6}
            />
            <Lightformer
              form="rect"
              intensity={2}
              color="#ffd9f2"
              position={[2, -5, 2]}
              scale={[6, 2, 1]}
            />
          </group>
        </Environment>

        <Sculpture />

        <Sparkles
          count={70}
          scale={[7, 5, 4]}
          size={2.2}
          speed={0.25}
          opacity={0.65}
          color="#d4ff3f"
          noise={0.4}
        />
        <Sparkles
          count={30}
          scale={[6, 5, 3]}
          size={1.6}
          speed={0.2}
          opacity={0.45}
          color="#b9a9ff"
          noise={0.5}
        />

        
        <AdaptiveDpr pixelated />
      </Suspense>
    </Canvas>
  )
}
