import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, useTexture } from '@react-three/drei';
import * as THREE from 'three';

type SceneProps = { progress: number; reducedMotion: boolean };

const journeyPhotos = [
  {
    title: 'Deep space',
    url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&fm=jpg&q=55&w=1800',
    z: -4,
  },
  {
    title: 'Earth from orbit',
    url: 'https://assets.science.nasa.gov/content/dam/science/cds/svs/a000000/a002600/a002632/blue_clouds-0001.jpg',
    z: -34,
  },
  {
    title: 'City at dusk',
    url: 'https://images.unsplash.com/photo-1771450092348-5f33e2cc2963?auto=format&fit=crop&fm=jpg&q=55&w=1800',
    z: -67,
  },
  {
    title: 'Modern architecture',
    url: 'https://images.unsplash.com/photo-1745015446589-7ee6f702d8c1?auto=format&fit=crop&fm=jpg&q=55&w=1800',
    z: -99,
  },
  {
    title: 'Building security systems',
    url: 'https://images.unsplash.com/photo-1677863760717-eec0ac3b911a?auto=format&fit=crop&fm=jpg&q=55&w=1800',
    z: -131,
  },
  {
    title: 'Server infrastructure',
    url: 'https://images.unsplash.com/photo-1564457461758-8ff96e439e83?auto=format&fit=crop&fm=jpg&q=55&w=1800',
    z: -163,
  },
  {
    title: 'Integrated command centre',
    url: 'https://images.unsplash.com/photo-1782945217386-300f33f22069?auto=format&fit=crop&fm=jpg&q=55&w=1800',
    z: -195,
  },
];

function PhotoPanel({ url, z }: { url: string; z: number }) {
  const texture = useTexture(url);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  return (
    <mesh position={[0, 2.2, z]}>
      <planeGeometry args={[54, 30.4]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

function JourneyWorld({ progress, reducedMotion }: SceneProps) {
  const cameraTarget = useRef(new THREE.Vector3());
  const smooth = useRef(0);
  const activePhoto = Math.min(6, Math.floor(progress * 7));
  const visiblePhotos = useMemo(
    () => journeyPhotos.filter((_, index) => Math.abs(index - activePhoto) <= 1),
    [activePhoto],
  );

  useFrame(({ camera }, delta) => {
    smooth.current = THREE.MathUtils.damp(smooth.current, progress, reducedMotion ? 12 : 2.8, delta);
    const p = smooth.current;
    const z = THREE.MathUtils.lerp(17, -172, p);
    const x = Math.sin(p * Math.PI * 2) * 1.1;
    camera.position.lerp(new THREE.Vector3(x, 3.2 - p * 1.5, z), 1 - Math.exp(-delta * 3));
    cameraTarget.current.set(0, 1.2, z - 13);
    camera.lookAt(cameraTarget.current);
  });

  return (
    <>
      <color attach="background" args={['#050912']} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[8, 12, 8]} intensity={0.8} color="#b7dfff" />
      <Stars radius={180} depth={100} count={1500} factor={3} saturation={0.25} fade speed={0.12} />
      {visiblePhotos.map((photo) => (
        <Suspense fallback={null} key={photo.title}>
          <PhotoPanel url={photo.url} z={photo.z} />
        </Suspense>
      ))}
    </>
  );
}

export default function JourneyScene({ progress, reducedMotion }: SceneProps) {
  return (
    <div className="scene-canvas" aria-hidden="true">
      <Canvas
        dpr={[1, 1.35]}
        camera={{ position: [0, 3, 17], fov: 52 }}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
      >
        <JourneyWorld progress={progress} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
