import { Suspense, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  AdaptiveDpr,
  Environment,
  Float,
  Lightformer,
  OrbitControls,
  Sparkles,
} from '@react-three/drei'
import * as THREE from 'three'

export type Finish = 'chrome' | 'aurora' | 'glass'

type FinishConfig = {
  color: THREE.Color
  attenuation: THREE.Color
  emissive: THREE.Color
  metalness: number
  roughness: number
  transmission: number
  thickness: number
  ior: number
  iridescence: number
  iridescenceIOR: number
  clearcoat: number
  clearcoatRoughness: number
  envMapIntensity: number
  emissiveIntensity: number
}

const FINISHES: Record<Finish, FinishConfig> = {
  chrome: {
    color: new THREE.Color('#ffffff'),
    attenuation: new THREE.Color('#ffffff'),
    emissive: new THREE.Color('#000000'),
    metalness: 1,
    roughness: 0.045,
    transmission: 0,
    thickness: 0,
    ior: 1.5,
    iridescence: 0,
    iridescenceIOR: 1.5,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    envMapIntensity: 2.1,
    emissiveIntensity: 0,
  },
  aurora: {
    color: new THREE.Color('#b7a4ff'),
    attenuation: new THREE.Color('#e9d5ff'),
    emissive: new THREE.Color('#5b21b6'),
    metalness: 0.7,
    roughness: 0.18,
    transmission: 0.08,
    thickness: 0.4,
    ior: 1.6,
    iridescence: 1,
    iridescenceIOR: 1.85,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.45,
    emissiveIntensity: 0.22,
  },
  glass: {
    color: new THREE.Color('#e4ff8a'),
    attenuation: new THREE.Color('#c8ff3d'),
    emissive: new THREE.Color('#000000'),
    metalness: 0,
    roughness: 0.035,
    transmission: 1,
    thickness: 1.5,
    ior: 1.48,
    iridescence: 0.3,
    iridescenceIOR: 1.4,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.3,
    emissiveIntensity: 0,
  },
}

function CameraRig() {
  const camera = useThree((state) => state.camera)
  const width = useThree((state) => state.size.width)
  const height = useThree((state) => state.size.height)

  useEffect(() => {
    const aspect = width / Math.max(height, 1)
    const z = aspect < 0.85 ? 8.8 : aspect < 1.3 ? 7.6 : 6.6
    camera.position.set(0, 0, z)
    camera.lookAt(0, 0, 0)
    camera.updateProjectionMatrix()
  }, [camera, width, height])

  return null
}

function Gem({ finish }: { finish: Finish }) {
  const material = useRef<THREE.MeshPhysicalMaterial>(null)
  const gem = useRef<THREE.Mesh>(null)
  const root = useRef<THREE.Group>(null)
  const ringA = useRef<THREE.Mesh>(null)
  const ringB = useRef<THREE.Mesh>(null)

  useEffect(() => {
    if (material.current) material.current.needsUpdate = true
  }, [finish])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const target = FINISHES[finish]
    const m = material.current

    if (m) {
      const k = 1 - Math.exp(-4.5 * dt)
      m.color.lerp(target.color, k)
      m.attenuationColor.lerp(target.attenuation, k)
      m.emissive.lerp(target.emissive, k)
      m.metalness = THREE.MathUtils.damp(m.metalness, target.metalness, 4.5, dt)
      m.roughness = THREE.MathUtils.damp(m.roughness, target.roughness, 4.5, dt)
      m.transmission = THREE.MathUtils.damp(m.transmission, target.transmission, 4.5, dt)
      m.thickness = THREE.MathUtils.damp(m.thickness, target.thickness, 4.5, dt)
      m.ior = THREE.MathUtils.damp(m.ior, target.ior, 4.5, dt)
      m.iridescence = Math.max(
        0.001,
        THREE.MathUtils.damp(m.iridescence, target.iridescence, 4.5, dt),
      )
      m.iridescenceIOR = THREE.MathUtils.damp(m.iridescenceIOR, target.iridescenceIOR, 4.5, dt)
      m.clearcoat = THREE.MathUtils.damp(m.clearcoat, target.clearcoat, 4.5, dt)
      m.clearcoatRoughness = THREE.MathUtils.damp(
        m.clearcoatRoughness,
        target.clearcoatRoughness,
        4.5,
        dt,
      )
      m.envMapIntensity = THREE.MathUtils.damp(m.envMapIntensity, target.envMapIntensity, 4.5, dt)
      m.emissiveIntensity = THREE.MathUtils.damp(
        m.emissiveIntensity,
        target.emissiveIntensity,
        4.5,
        dt,
      )
    }

    if (gem.current) {
      gem.current.rotation.y += dt * 0.22
      gem.current.rotation.x += dt * 0.09
    }
    if (ringA.current) ringA.current.rotation.z += dt * 0.12
    if (ringB.current) ringB.current.rotation.z -= dt * 0.16
    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.damp(
        root.current.rotation.y,
        state.pointer.x * 0.16,
        2,
        dt,
      )
      root.current.rotation.x = THREE.MathUtils.damp(
        root.current.rotation.x,
        -state.pointer.y * 0.12,
        2,
        dt,
      )
    }
  })

  return (
    <group ref={root}>
      <Float speed={1.3} rotationIntensity={0.15} floatIntensity={0.45}>
        <mesh ref={gem}>
          <icosahedronGeometry args={[1.42, 0]} />
          <meshPhysicalMaterial
            ref={material}
            flatShading
            color="#e2e6ef"
            attenuationColor="#ffffff"
            metalness={1}
            roughness={0.045}
            transmission={0}
            thickness={0}
            ior={1.5}
            iridescence={0.001}
            iridescenceIOR={1.5}
            clearcoat={1}
            clearcoatRoughness={0.05}
            envMapIntensity={2.1}
            emissive="#000000"
            emissiveIntensity={0}
          />
        </mesh>

        <mesh ref={ringA} rotation={[Math.PI / 2.5, 0.25, 0.2]}>
          <torusGeometry args={[2.06, 0.018, 16, 200]} />
          <meshStandardMaterial
            color="#d4ff3f"
            emissive="#b6ff1a"
            emissiveIntensity={2.3}
            toneMapped={false}
          />
        </mesh>

        <mesh ref={ringB} rotation={[-0.5, 0.85, 0.15]}>
          <torusGeometry args={[1.88, 0.009, 12, 200]} />
          <meshStandardMaterial
            color="#c4b5fd"
            emissive="#8b6cff"
            emissiveIntensity={1.5}
            toneMapped={false}
          />
        </mesh>

        <mesh position={[2.04, 0.95, 0.4]}>
          <sphereGeometry args={[0.16, 32, 32]} />
          <meshPhysicalMaterial color="#e5e9f2" metalness={1} roughness={0.08} />
        </mesh>
        <mesh position={[-2.02, -0.9, 0.3]}>
          <sphereGeometry args={[0.1, 32, 32]} />
          <meshStandardMaterial
            color="#d4ff3f"
            emissive="#b6ff1a"
            emissiveIntensity={2.2}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[-1.7, 1.2, -0.3]}>
          <sphereGeometry args={[0.075, 24, 24]} />
          <meshPhysicalMaterial color="#c4b5fd" metalness={0.9} roughness={0.12} />
        </mesh>
      </Float>
    </group>
  )
}

export default function LabScene({ finish }: { finish: Finish }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.6], fov: 38 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <CameraRig />
        <ambientLight intensity={0.3} />
        <pointLight position={[-3, 2, 3]} color="#c8ff3d" intensity={22} distance={10} />
        <pointLight position={[3.5, 1, 3]} color="#8b6cff" intensity={24} distance={10} />

        <Environment resolution={256} frames={1}>
          <mesh scale={30}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshBasicMaterial color="#7d8199" side={THREE.BackSide} />
          </mesh>
          <group>
            <Lightformer
              form="rect"
              intensity={1}
              color="#ffffff"
              position={[0, 1.5, 7]}
              scale={[4, 3, 1]}
            />
            <Lightformer
              form="rect"
              intensity={2}
              color="#eef2ff"
              position={[-6, 1, 5]}
              scale={[3, 6, 1]}
            />
            <Lightformer
              form="rect"
              intensity={2}
              color="#c4b5fd"
              position={[6, -2, 5]}
              scale={[3, 6, 1]}
            />
            <Lightformer
              form="rect"
              intensity={3}
              color="#ffe9fb"
              position={[1, -7, 4]}
              scale={[8, 3, 1]}
            />
            <Lightformer
              form="rect"
              intensity={7}
              color="#ffffff"
              position={[0, 5, 3]}
              scale={[8, 2.5, 1]}
            />
            <Lightformer
              form="rect"
              intensity={4.5}
              color="#c8ff3d"
              position={[-6, 0.5, 0]}
              scale={[2.5, 8, 1]}
            />
            <Lightformer
              form="rect"
              intensity={5}
              color="#7c5cff"
              position={[6, 0.5, -1]}
              scale={[2.5, 8, 1]}
            />
            <Lightformer
              form="rect"
              intensity={3}
              color="#4dd8ff"
              position={[0, 1, -6]}
              scale={[6, 4, 1]}
            />
            <Lightformer
              form="ring"
              intensity={2.5}
              color="#ff9ee8"
              position={[-2, -5, 2]}
              scale={5}
            />
          </group>
        </Environment>

        <OrbitControls
          makeDefault
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.75}
          rotateSpeed={0.85}
          minPolarAngle={Math.PI / 3.1}
          maxPolarAngle={Math.PI / 1.65}
        />

        <Gem finish={finish} />

        <Sparkles
          count={55}
          scale={[8, 5, 4]}
          size={2.1}
          speed={0.25}
          opacity={0.6}
          color="#d4ff3f"
          noise={0.4}
        />
        <Sparkles
          count={30}
          scale={[7, 5, 3]}
          size={1.5}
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
