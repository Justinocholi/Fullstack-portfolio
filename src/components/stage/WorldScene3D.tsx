import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { sampleCameraKeyframes, scrollTelemetry } from '../../lib/scrollStory'
import { audioTelemetry, studioAudio } from '../../lib/audioEngine'

const DIMENSION_COORDS: [number, number, number][] = [
  [-2.6, 1.3, -1.2],
  [-1.5, -1.1, -1.8],
  [0.2, 1.6, -2.1],
  [1.9, 0.7, -1.5],
  [2.5, -1.0, -1.3],
  [0.6, -1.6, -2.0],
  [-0.9, 0.2, -2.6]
]

function WorldRig() {
  const { camera } = useThree()
  const lookTarget = useRef(new THREE.Vector3())
  const desiredPos = useRef(new THREE.Vector3())
  const desiredTarget = useRef(new THREE.Vector3())
  const dynamicColor = useRef(new THREE.Color('#7dd3fc'))

  const apertureRef = useRef<THREE.Group>(null)
  const prismRef = useRef<THREE.Mesh>(null)
  const blueprintRef = useRef<THREE.Group>(null)
  const matrixRef = useRef<THREE.Group>(null)
  const audioGroupRef = useRef<THREE.Group>(null)
  const horizonRef = useRef<THREE.Group>(null)
  const pointsMatRef = useRef<THREE.PointsMaterial>(null)
  const particlesRef = useRef<THREE.Points>(null)

  const particlePositions = useMemo(() => {
    const count = 820
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = 3.2 + ((i * 73) % 100) * 0.085
      const angle = (i * 137.5 * Math.PI) / 180
      arr[i3] = Math.cos(angle) * radius
      arr[i3 + 1] = (((i * 29) % 100) / 100 - 0.5) * 9.5
      arr[i3 + 2] = Math.sin(angle) * radius - 3.5
    }
    return arr
  }, [])

  const matrixNodes = useMemo(() => {
    const coords: [number, number, number][] = []
    for (let x = -1.5; x <= 1.5; x += 1) {
      for (let y = -1.5; y <= 1.5; y += 1) {
        coords.push([x * 0.95, y * 0.95, 0])
      }
    }
    return coords
  }, [])

  const audioBars = useMemo(() => new Array(24).fill(0), [])

  useEffect(() => {
    return () => {
      // Geometry cleanup handled automatically by R3F unmount
    }
  }, [])

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05)
    const damp = 1 - Math.exp(-delta * 5.2)
    const time = state.clock.elapsedTime

    studioAudio.sampleSpectrum()
    const sampled = sampleCameraKeyframes(scrollTelemetry.progress)

    // Smooth camera glide + subtle pointer parallax
    desiredPos.current.set(
      sampled.position[0] + scrollTelemetry.pointerX * 0.42,
      sampled.position[1] + scrollTelemetry.pointerY * 0.28,
      sampled.position[2]
    )
    desiredTarget.current.set(
      sampled.target[0] + scrollTelemetry.pointerX * 0.14,
      sampled.target[1] + scrollTelemetry.pointerY * 0.1,
      sampled.target[2]
    )

    camera.position.lerp(desiredPos.current, damp)
    lookTarget.current.lerp(desiredTarget.current, damp)
    camera.lookAt(lookTarget.current)

    dynamicColor.current.setRGB(
      sampled.rgb[0] / 255,
      sampled.rgb[1] / 255,
      sampled.rgb[2] / 255
    )

    if (pointsMatRef.current) {
      pointsMatRef.current.color.lerp(dynamicColor.current, damp)
      pointsMatRef.current.opacity = 0.42 + audioTelemetry.energy * 0.25
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.025 + scrollTelemetry.progress * 0.85
    }

    // Scene 01-02 Aperture & Prism
    if (apertureRef.current) {
      const scale = 0.85 + sampled.constellationMix * 0.25
      apertureRef.current.scale.setScalar(THREE.MathUtils.lerp(apertureRef.current.scale.x, scale, damp))
      apertureRef.current.rotation.z = time * 0.04 + scrollTelemetry.progress * 0.9
      apertureRef.current.visible = sampled.constellationMix > 0.04 || scrollTelemetry.progress < 0.35
    }

    if (prismRef.current) {
      prismRef.current.rotation.x = time * 0.18 + scrollTelemetry.progress * 2.2
      prismRef.current.rotation.y = time * 0.24
    }

    // Scene 04 Architectural Blueprint Lattice
    if (blueprintRef.current) {
      blueprintRef.current.visible = sampled.blueprintMix > 0.03
      blueprintRef.current.scale.setScalar(0.75 + sampled.blueprintMix * 0.35)
      blueprintRef.current.rotation.y = -0.35 + scrollTelemetry.progress * 0.9 + time * 0.06
    }

    // Scene 05 Spatial Matrix
    if (matrixRef.current) {
      matrixRef.current.visible = sampled.matrixMix > 0.03
      matrixRef.current.rotation.x = 0.45 * sampled.matrixMix
      matrixRef.current.rotation.y = Math.sin(time * 0.25) * 0.22
      matrixRef.current.scale.setScalar(0.6 + sampled.matrixMix * 0.45)
    }

    // Scene 06 Studio Sound-Reactive Rings
    if (audioGroupRef.current) {
      audioGroupRef.current.visible = sampled.audioMix > 0.03
      audioGroupRef.current.scale.setScalar(0.8 + sampled.audioMix * 0.35)
      audioGroupRef.current.children.forEach((child, idx) => {
        const wave = audioTelemetry.isPlaying
          ? audioTelemetry.bass * 0.9 + Math.sin(time * 4 + idx * 0.5) * audioTelemetry.mid * 0.7
          : Math.sin(time * 1.4 + idx * 0.38) * 0.14
        const s = 1 + wave * 0.28
        child.scale.set(s, s, 1)
        child.rotation.z = time * (idx % 2 === 0 ? 0.12 : -0.09)
      })
    }

    // Scene 07-08 Horizon Vector Geometry
    if (horizonRef.current) {
      horizonRef.current.visible = sampled.horizonMix > 0.03
      horizonRef.current.position.y = -1.6 + (1 - sampled.horizonMix) * -0.6
    }
  })

  return (
    <>
      <color attach="background" args={['#060709']} />
      <fog attach="fog" args={['#060709', 7, 22]} />

      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 6, 4]} intensity={1.1} color="#e2e8f0" />
      <pointLight position={[-4, -2, 3]} intensity={1.4} color="#7dd3fc" />

      {/* Atmospheric Depth Points */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={pointsMatRef}
          size={0.042}
          color="#7dd3fc"
          transparent
          opacity={0.45}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Scene 01 & 02: Calibrated Aperture & Dimensional Constellation */}
      <group ref={apertureRef} position={[0, 0, -1.2]}>
        <mesh ref={prismRef}>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshStandardMaterial
            color="#94a3b8"
            wireframe
            transparent
            opacity={0.22}
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[2.35, 0.012, 16, 96]} />
          <meshBasicMaterial color="#e2e8f0" transparent opacity={0.22} />
        </mesh>

        <mesh rotation={[-Math.PI / 3, -0.3, 0]}>
          <torusGeometry args={[3.1, 0.009, 12, 96]} />
          <meshBasicMaterial color="#7dd3fc" transparent opacity={0.16} />
        </mesh>

        {DIMENSION_COORDS.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <octahedronGeometry args={[0.11, 0]} />
            <meshStandardMaterial
              color={idx === scrollTelemetry.activeDimensionIndex ? '#f8fafc' : '#7dd3fc'}
              emissive={idx === scrollTelemetry.activeDimensionIndex ? '#7dd3fc' : '#000000'}
              emissiveIntensity={idx === scrollTelemetry.activeDimensionIndex ? 1.1 : 0}
              roughness={0.25}
              metalness={0.7}
            />
          </mesh>
        ))}
      </group>

      {/* Scene 04: Architectural Blueprint Lattice */}
      <group ref={blueprintRef} position={[-0.6, 0, -1.6]} visible={false}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.6, 2.6, 2.6]} />
          <meshBasicMaterial color="#94a3b8" wireframe transparent opacity={0.14} />
        </mesh>
        <mesh position={[0.45, -0.25, 0.45]}>
          <boxGeometry args={[1.45, 1.85, 1.45]} />
          <meshBasicMaterial color="#7dd3fc" wireframe transparent opacity={0.22} />
        </mesh>
      </group>

      {/* Scene 05: Spatial Capability Matrix */}
      <group ref={matrixRef} position={[0, 0, -1.5]} visible={false}>
        {matrixNodes.map((pos, idx) => (
          <mesh key={idx} position={pos}>
            <boxGeometry args={[0.2, 0.2, 0.04]} />
            <meshStandardMaterial
              color="#7dd3fc"
              transparent
              opacity={0.35}
              metalness={0.6}
              roughness={0.2}
            />
          </mesh>
        ))}
      </group>

      {/* Scene 06: Studio Sound-Reactive Sculpture */}
      <group ref={audioGroupRef} position={[0, 0, -1.2]} visible={false}>
        {audioBars.map((_, idx) => (
          <mesh key={idx} position={[0, 0, -idx * 0.08]}>
            <torusGeometry args={[0.75 + idx * 0.11, 0.008, 8, 72]} />
            <meshBasicMaterial
              color={idx % 3 === 0 ? '#f59e0b' : '#d97706'}
              transparent
              opacity={0.34 - idx * 0.01}
            />
          </mesh>
        ))}
      </group>

      {/* Scene 07-08: Horizon Vector Floor */}
      <group ref={horizonRef} position={[0, -1.8, -3]} visible={false}>
        <gridHelper args={[26, 26, '#334155', '#111827']} />
      </group>
    </>
  )
}

export default function WorldScene3D() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ fov: 46, near: 0.1, far: 60, position: [0, 0.2, 8.2] }}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}
    >
      <WorldRig />
    </Canvas>
  )
}
