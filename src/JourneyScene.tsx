import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, useTexture } from '@react-three/drei';
import * as THREE from 'three';

type SceneProps = { progress: number; reducedMotion: boolean };
const cyan = '#5de2ff';

function Earth() {
  return <group position={[0, 0, -19]}>
    <mesh><sphereGeometry args={[8.4, 48, 32]} /><meshStandardMaterial color="#164b78" roughness={0.82} metalness={0.12} /></mesh>
    <mesh><sphereGeometry args={[8.56, 32, 24]} /><meshBasicMaterial color="#42b9ef" wireframe transparent opacity={0.13} /></mesh>
    <mesh><sphereGeometry args={[9.05, 32, 24]} /><meshBasicMaterial color="#48c9ff" side={THREE.BackSide} transparent opacity={0.12} /></mesh>
    <mesh rotation={[Math.PI / 2.7, 0.2, 0.15]}><torusGeometry args={[11.4, 0.025, 6, 120]} /><meshBasicMaterial color={cyan} transparent opacity={0.48} /></mesh>
    <mesh rotation={[Math.PI / 2.2, -0.4, 0.5]}><torusGeometry args={[12.2, 0.018, 6, 120]} /><meshBasicMaterial color="#b0eaff" transparent opacity={0.22} /></mesh>
    <pointLight position={[4, 5, 8]} color="#5fcaff" intensity={34} distance={30} />
  </group>;
}

function City() {
  const towers = useMemo(() => Array.from({ length: 24 }, (_, i) => ({
    x: ((i * 17) % 11 - 5) * 3.3, z: -58 - ((i * 13) % 7) * 2.1,
    w: 1.1 + (i % 3) * 0.5, h: 4 + ((i * 7) % 8) * 1.25, d: 1.4 + (i % 2) * 0.55,
  })), []);
  return <group position={[0, -2, 0]}>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.15, -64]}><planeGeometry args={[95, 72]} /><meshStandardMaterial color="#071523" roughness={0.92} metalness={0.15} /></mesh>
    {towers.map((t, i) => <group key={i} position={[t.x, t.h / 2 - 0.1, t.z]}>
      <mesh><boxGeometry args={[t.w, t.h, t.d]} /><meshStandardMaterial color={i % 4 === 0 ? '#24516d' : '#102b43'} metalness={0.55} roughness={0.32} /></mesh>
      {Array.from({ length: Math.max(2, Math.floor(t.h / 1.5)) }, (_, row) => <mesh key={row} position={[0, -t.h / 2 + 0.8 + row * 1.35, t.d / 2 + 0.012]}>
        <planeGeometry args={[t.w * 0.66, 0.12]} /><meshBasicMaterial color={row % 3 === 0 ? '#6be8ff' : '#3a8bb2'} transparent opacity={0.72} />
      </mesh>)}
    </group>)}
    <mesh position={[0, 0.02, -60]}><boxGeometry args={[0.08, 0.08, 48]} /><meshBasicMaterial color={cyan} /></mesh>
  </group>;
}

function IntelligentBuilding() {
  return <group position={[0, 0, -105]}>
    <mesh><boxGeometry args={[18, 16, 13]} /><meshBasicMaterial color="#163e5b" transparent opacity={0.12} side={THREE.DoubleSide} /></mesh>
    {[-6, -2, 2, 6].map(y => <mesh key={y} position={[0, y, 0]}><boxGeometry args={[18.2, 0.16, 13.2]} /><meshStandardMaterial color="#6b9cb6" metalness={0.75} roughness={0.28} emissive="#123a53" emissiveIntensity={0.6} /></mesh>)}
    {[-8.8, -4.4, 0, 4.4, 8.8].map(x => <mesh key={x} position={[x, 0, 6.4]}><boxGeometry args={[0.12, 16, 0.12]} /><meshBasicMaterial color={cyan} transparent opacity={0.7} /></mesh>)}
    {[-5, 0, 5].map(x => <mesh key={x} position={[x, 0, -6.3]}><boxGeometry args={[0.1, 16, 0.1]} /><meshBasicMaterial color="#5aa9d4" /></mesh>)}
    {[-4, 0, 4].map(x => <group key={x} position={[x, 0, 7.1]}>
      <mesh><boxGeometry args={[1.15, 0.7, 0.16]} /><meshStandardMaterial color="#0a1c2b" metalness={0.6} roughness={0.3} /></mesh>
      <mesh position={[0, 0, 0.1]}><circleGeometry args={[0.19, 20]} /><meshBasicMaterial color={cyan} /></mesh>
    </group>)}
    {[-1, 1].map(x => <group key={x} position={[x * 7.8, -1.7, 7]}>
      <mesh rotation={[0, 0, -0.28]} position={[0, 0.65, 0]}><cylinderGeometry args={[0.06, 0.06, 1.4, 8]} /><meshStandardMaterial color="#a5cde0" metalness={0.7} /></mesh>
      <mesh rotation={[0, 0, -0.28]} position={[0, 1.35, 0.38]}><coneGeometry args={[0.28, 0.48, 16]} /><meshStandardMaterial color="#9bdcff" emissive="#2b8eb8" emissiveIntensity={0.5} /></mesh>
    </group>)}
    <mesh position={[0, -8.2, 0]}><boxGeometry args={[21, 0.35, 16]} /><meshStandardMaterial color="#1c4967" metalness={0.7} roughness={0.35} /></mesh>
    <pointLight position={[0, 3, 9]} color={cyan} intensity={20} distance={25} />
  </group>;
}

function ServerRoom() {
  return <group position={[0, 0, -137]}>
    <mesh position={[0, -1, 0]}><boxGeometry args={[28, 0.25, 18]} /><meshStandardMaterial color="#102a40" metalness={0.65} roughness={0.4} /></mesh>
    {[-9, -4.5, 0, 4.5, 9].map((x, i) => <group key={x} position={[x, 3.1, -1]}>
      <mesh><boxGeometry args={[3.1, 8.2, 2.6]} /><meshStandardMaterial color="#101e2d" metalness={0.82} roughness={0.27} /></mesh>
      <mesh position={[0, 0, 1.34]}><boxGeometry args={[2.72, 7.8, 0.06]} /><meshStandardMaterial color="#173b55" metalness={0.5} roughness={0.35} /></mesh>
      {Array.from({ length: 8 }, (_, row) => <group key={row} position={[0, -3.35 + row * 0.94, 1.39]}>
        <mesh><boxGeometry args={[2.25, 0.68, 0.08]} /><meshStandardMaterial color="#07121e" metalness={0.4} roughness={0.5} /></mesh>
        <mesh position={[-0.82, 0, 0.06]}><circleGeometry args={[0.055, 10]} /><meshBasicMaterial color={row % 2 === 0 ? '#5bf2c4' : cyan} /></mesh>
        <mesh position={[0.45, 0, 0.06]}><boxGeometry args={[0.42, 0.045, 0.03]} /><meshBasicMaterial color="#4289b5" /></mesh>
      </group>)}
      <mesh position={[0, 4.22, 1.42]}><boxGeometry args={[2.7, 0.08, 0.08]} /><meshBasicMaterial color={i % 2 ? cyan : '#50e6bd'} /></mesh>
    </group>)}
    <pointLight position={[0, 7, 7]} color="#3ca8dc" intensity={24} distance={32} />
  </group>;
}

function CommandCentre() {
  return <group position={[0, 0, -170]}>
    <mesh position={[0, -2.4, -1]}><cylinderGeometry args={[10, 11, 0.45, 48]} /><meshStandardMaterial color="#102a40" metalness={0.75} roughness={0.32} /></mesh>
    {[-7.5, -2.5, 2.5, 7.5].map((x, i) => <group key={x} position={[x, 2.4, -3]}>
      <mesh><boxGeometry args={[4.2, 3, 0.22]} /><meshStandardMaterial color="#071522" metalness={0.5} roughness={0.3} /></mesh>
      <mesh position={[0, 0, 0.13]}><planeGeometry args={[3.8, 2.55]} /><meshBasicMaterial color={i % 2 ? '#0d4764' : '#123b59'} /></mesh>
      <mesh position={[0, 0, 0.15]}><torusGeometry args={[0.72, 0.025, 6, 48]} /><meshBasicMaterial color={cyan} transparent opacity={0.8} /></mesh>
      <mesh position={[0, -0.8, 0.2]}><boxGeometry args={[2.5, 0.035, 0.02]} /><meshBasicMaterial color="#7ce9ff" /></mesh>
    </group>)}
    <mesh position={[0, -0.2, 4]}><boxGeometry args={[19, 1.2, 2.2]} /><meshStandardMaterial color="#152f43" metalness={0.78} roughness={0.28} /></mesh>
    <mesh position={[0, 0.45, 4]}><boxGeometry args={[17, 0.035, 1.5]} /><meshBasicMaterial color={cyan} /></mesh>
    <pointLight position={[0, 6, 7]} color={cyan} intensity={26} distance={32} />
  </group>;
}

function PhotoBackdrop({ url, z }: { url: string; z: number }) {
  const texture = useTexture(url);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return <mesh position={[0, 2, z]}>
    <planeGeometry args={[68, 38]} />
    <meshBasicMaterial map={texture} transparent opacity={0.34} depthWrite={false} toneMapped={false} />
  </mesh>;
}

function JourneyWorld({ progress, reducedMotion }: SceneProps) {
  const smooth = useRef(0);
  const lookAt = useRef(new THREE.Vector3());
  useFrame(({ camera }, delta) => {
    smooth.current = THREE.MathUtils.damp(smooth.current, progress, reducedMotion ? 10 : 2.25, delta);
    const p = smooth.current;
    const z = 17 - p * 225;
    const x = Math.sin(p * Math.PI * 2.1) * (reducedMotion ? 0.15 : 1.25);
    const y = 2.8 - p * 1.4 + Math.sin(p * Math.PI * 3) * (reducedMotion ? 0.05 : 0.35);
    camera.position.lerp(new THREE.Vector3(x, y, z), 1 - Math.exp(-delta * (reducedMotion ? 10 : 2.8)));
    lookAt.current.set(Math.sin(p * Math.PI * 2) * 0.35, 0.3 - p * 0.7, z - 15);
    camera.lookAt(lookAt.current);
  });
  return <>
    <color attach="background" args={['#030914']} />
    <fog attach="fog" args={['#030914', 28, 92]} />
    <ambientLight intensity={0.85} />
    <directionalLight position={[10, 14, 12]} intensity={1.5} color="#b9e6ff" />
    <Stars radius={190} depth={130} count={reducedMotion ? 650 : 1450} factor={3.2} saturation={0.25} fade speed={reducedMotion ? 0 : 0.12} />
    <Suspense fallback={null}>
      <PhotoBackdrop url="https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1400&q=55" z={-83} />
      <PhotoBackdrop url="https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=55" z={-124} />
      <PhotoBackdrop url="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=55" z={-157} />
      <PhotoBackdrop url="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1400&q=55" z={-190} />
    </Suspense>
    <Earth /><City /><IntelligentBuilding /><ServerRoom /><CommandCentre />
  </>;
}

export default function JourneyScene({ progress, reducedMotion }: SceneProps) {
  return <div className="scene-canvas" aria-hidden="true">
    <Canvas dpr={[1, 1.25]} camera={{ position: [0, 2.8, 17], fov: 55, near: 0.1, far: 280 }} gl={{ antialias: false, powerPreference: 'high-performance', alpha: false }}>
      <JourneyWorld progress={progress} reducedMotion={reducedMotion} />
    </Canvas>
  </div>;
}
