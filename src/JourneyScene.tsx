import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars } from '@react-three/drei';
import * as THREE from 'three';

type SceneProps = { progress: number; reducedMotion: boolean };

function Planet({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return <group position={position} scale={scale}>
    <mesh><sphereGeometry args={[5, 64, 64]} /><meshStandardMaterial color="#153c70" roughness={0.72} metalness={0.18} /></mesh>
    <mesh scale={1.035}><sphereGeometry args={[5, 48, 48]} /><meshBasicMaterial color="#43a8ff" wireframe transparent opacity={0.12} /></mesh>
    <mesh rotation={[0.45, 0.2, -0.35]}><torusGeometry args={[6.3, 0.035, 8, 160]} /><meshBasicMaterial color="#6bd8ff" transparent opacity={0.65} /></mesh>
    <pointLight color="#4baaff" intensity={20} distance={30} />
  </group>;
}

function City({ position }: { position: [number, number, number] }) {
  const buildings = useMemo(() => Array.from({ length: 42 }, (_, i) => ({
    x: ((i * 17) % 19 - 9) * 1.7,
    z: -((i * 11) % 17) * 1.25,
    h: 2.5 + ((i * 13) % 9) * 0.8,
    w: 0.7 + ((i * 7) % 5) * 0.22,
  })), []);
  return <group position={position}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, -9]}><planeGeometry args={[65, 55]} /><meshStandardMaterial color="#071321" metalness={0.45} roughness={0.5} /></mesh>
    {buildings.map((b, i) => <group key={i} position={[b.x, b.h / 2, b.z]}>
      <mesh><boxGeometry args={[b.w, b.h, b.w]} /><meshStandardMaterial color={i % 3 === 0 ? '#19344e' : '#0d2035'} metalness={0.62} roughness={0.32} /></mesh>
      <mesh position={[0, 0, b.w / 2 + 0.012]}><planeGeometry args={[b.w * 0.72, b.h * 0.84]} /><meshBasicMaterial color={i % 4 === 0 ? '#f4b86a' : '#39b9f3'} transparent opacity={0.55} /></mesh>
    </group>)}
    <mesh position={[0, 0.02, -9]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[3, 3.08, 80]} /><meshBasicMaterial color="#4dd9ff" /></mesh>
  </group>;
}

function Building({ position }: { position: [number, number, number] }) {
  return <group position={position}>
    <mesh position={[0, 5, 0]}><boxGeometry args={[13, 10, 8]} /><meshStandardMaterial color="#142d43" metalness={0.72} roughness={0.24} transparent opacity={0.76} /></mesh>
    {Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[-5.2 + i * 2.08, 5, 4.04]}><planeGeometry args={[1.45, 8.6]} /><meshBasicMaterial color={i % 2 ? '#46caff' : '#d2efff'} transparent opacity={0.48} /></mesh>)}
    {Array.from({ length: 5 }, (_, i) => <mesh key={i} position={[0, 1 + i * 1.85, 4.08]}><boxGeometry args={[12.5, 0.035, 0.035]} /><meshBasicMaterial color="#65dfff" /></mesh>)}
    <mesh position={[0, 10.12, 0]}><boxGeometry args={[13.6, 0.22, 8.6]} /><meshStandardMaterial color="#4acbff" emissive="#0c5e8a" emissiveIntensity={0.8} /></mesh>
    <pointLight position={[0, 6, 5]} color="#40c8ff" intensity={18} distance={24} />
  </group>;
}

function ServerRoom({ position }: { position: [number, number, number] }) {
  return <group position={position}>
    {Array.from({ length: 7 }, (_, i) => <group key={i} position={[(i - 3) * 2.15, 3.5, 0]}>
      <mesh><boxGeometry args={[1.55, 7, 2.3]} /><meshStandardMaterial color="#101b2b" metalness={0.8} roughness={0.28} /></mesh>
      {Array.from({ length: 9 }, (_, j) => <group key={j} position={[0, -2.8 + j * 0.7, 1.17]}>
        <mesh><boxGeometry args={[1.28, 0.48, 0.06]} /><meshStandardMaterial color="#1c354c" metalness={0.6} /></mesh>
        {Array.from({ length: 5 }, (_, k) => <mesh key={k} position={[-0.48 + k * 0.23, 0, 0.05]}><sphereGeometry args={[0.035, 8, 8]} /><meshBasicMaterial color={k % 2 ? '#48e4c1' : '#4bbfff'} /></mesh>)}
      </group>)}
    </group>)}
    {Array.from({ length: 4 }, (_, i) => <mesh key={i} position={[-5 + i * 3.3, 0.1, 2.2]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.13, 0.025, 8, 32]} /><meshBasicMaterial color="#4bdcff" /></mesh>)}
  </group>;
}

function CommandCentre({ position }: { position: [number, number, number] }) {
  return <group position={position}>
    <mesh position={[0, 0, -2]}><boxGeometry args={[18, 0.25, 10]} /><meshStandardMaterial color="#102239" metalness={0.65} /></mesh>
    {Array.from({ length: 5 }, (_, i) => <group key={i} position={[(i - 2) * 3.25, 3.2, -5]}>
      <mesh><boxGeometry args={[2.9, 2.25, 0.12]} /><meshStandardMaterial color="#172d43" metalness={0.5} /></mesh>
      <mesh position={[0, 0, 0.075]}><planeGeometry args={[2.65, 1.98]} /><meshBasicMaterial color={i % 2 ? '#0b5a7a' : '#12446a'} /></mesh>
      {Array.from({ length: 4 }, (_, j) => <mesh key={j} position={[-0.8 + j * 0.5, -0.45 + (j % 2) * 0.25, 0.09]}><boxGeometry args={[0.28, 0.035, 0.01]} /><meshBasicMaterial color="#69e4ff" /></mesh>)}
    </group>)}
    <pointLight position={[0, 4, 2]} color="#35bfff" intensity={24} distance={25} />
  </group>;
}

function JourneyWorld({ progress, reducedMotion }: SceneProps) {
  const cameraTarget = useRef(new THREE.Vector3());
  const smooth = useRef(0);
  useFrame(({ camera }, delta) => {
    smooth.current = THREE.MathUtils.damp(smooth.current, progress, reducedMotion ? 12 : 2.8, delta);
    const p = smooth.current;
    const z = THREE.MathUtils.lerp(17, -172, p);
    const x = Math.sin(p * Math.PI * 2) * 1.1;
    camera.position.lerp(new THREE.Vector3(x, 3.2 - p * 1.5, z), 1 - Math.exp(-delta * 3));
    cameraTarget.current.set(0, 1.2, z - 13);
    camera.lookAt(cameraTarget.current);
  });
  return <>
    <color attach="background" args={['#050912']} />
    <fog attach="fog" args={['#050912', 24, 62]} />
    <ambientLight intensity={0.5} />
    <directionalLight position={[8, 12, 8]} intensity={2.2} color="#b7dfff" />
    <Stars radius={180} depth={100} count={2400} factor={4} saturation={0.35} fade speed={0.25} />
    <Float speed={0.4} rotationIntensity={0.08} floatIntensity={0.1}><Planet position={[-3, 1, -17]} scale={1.05} /></Float>
    <group position={[0, 0, -38]}><mesh position={[0, 1, 0]}><sphereGeometry args={[13, 32, 32]} /><meshBasicMaterial color="#a9d9ff" wireframe transparent opacity={0.045} /></mesh></group>
    <City position={[0, -1, -60]} />
    <Building position={[0, -1, -91]} />
    <group position={[0, -1, -110]}><mesh position={[0, 4, 0]}><boxGeometry args={[19, 11, 15]} /><meshBasicMaterial color="#06101d" wireframe transparent opacity={0.35} /></mesh></group>
    <ServerRoom position={[0, -1, -132]} />
    <CommandCentre position={[0, -1, -162]} />
  </>;
}

export default function JourneyScene({ progress, reducedMotion }: SceneProps) {
  return <div className="scene-canvas" aria-hidden="true">
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 3, 17], fov: 52 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
      <JourneyWorld progress={progress} reducedMotion={reducedMotion} />
    </Canvas>
  </div>;
}