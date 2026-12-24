import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';

type Props = { progress: number; reducedMotion: boolean };

function Earth({reducedMotion}:{reducedMotion:boolean}) {
  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => { if (!reducedMotion && group.current) group.current.rotation.y += delta * .035; });
  return <group ref={group} position={[0, 1.2, -22]}>
    <mesh><sphereGeometry args={[6.8, 48, 48]}/><meshStandardMaterial color="#123c5b" roughness={.78} metalness={.12}/></mesh>
    <mesh scale={1.025}><sphereGeometry args={[6.8, 48, 48]}/><meshBasicMaterial color="#42c8ff" transparent opacity={.12} side={THREE.BackSide}/></mesh>
    <mesh rotation={[Math.PI/2.7,0,0]}><torusGeometry args={[7.4,.025,8,160]}/><meshBasicMaterial color="#69dfff" transparent opacity={.65}/></mesh>
    {Array.from({length:28},(_,i)=><mesh key={i} position={[Math.sin(i*2.4)*6.5,Math.cos(i*1.7)*3.8,Math.sin(i*.9)*3.8]}><sphereGeometry args={[.055,8,8]}/><meshBasicMaterial color="#9cecff"/></mesh>)}
  </group>;
}

function City() {
  const buildings = useMemo(() => Array.from({length:90},(_,i)=>{
    const x=((i*37)%17-8)*1.65, z=-53-((i*19)%9)*1.3, h=2.5+((i*13)%11)*.9;
    return {x,z,h,w:.7+((i*7)%5)*.12,d:.7+((i*11)%4)*.13};
  }),[]);
  return <group position={[0,-1,0]}>
    {buildings.map((b,i)=><group key={i} position={[b.x,b.h/2-1,b.z]}>
      <mesh><boxGeometry args={[b.w,b.h,b.d]}/><meshStandardMaterial color={i%4===0?'#1c5570':'#10283b'} metalness={.45} roughness={.42}/></mesh>
      <mesh position={[0,b.h/2+.012,0]}><boxGeometry args={[b.w*.82,.025,b.d*.82]}/><meshBasicMaterial color={i%5===0?'#65e5ff':'#26789b'}/></mesh>
    </group>)}
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.98,-59]}><planeGeometry args={[38,34]}/><meshStandardMaterial color="#071522" metalness={.25} roughness={.9}/></mesh>
    <gridHelper args={[38,38,'#1a617a','#103047']} position={[0,-.94,-59]}/>
  </group>;
}

function BuildingCutaway() {
  return <group position={[0,0,-88]}>
    <mesh position={[0,5,0]}><boxGeometry args={[14,11,10]}/><meshPhysicalMaterial color="#2e7894" transparent opacity={.13} roughness={.2} metalness={.25} transmission={.25}/></mesh>
    {[0,1,2,3].map(i=><mesh key={i} position={[0,1+i*2.65,0]}><boxGeometry args={[14,.12,10]}/><meshStandardMaterial color="#5ec9e8" metalness={.5} emissive="#0b4861" emissiveIntensity={.6}/></mesh>)}
    {[-5.8,5.8].map(x=><mesh key={x} position={[x,5,0]}><boxGeometry args={[.18,11,10]}/><meshStandardMaterial color="#4e9fbb" metalness:.65 roughness:.25/></mesh>)}
    {Array.from({length:18},(_,i)=><group key={i} position={[-5.2+(i%6)*2.05,.7+Math.floor(i/6)*2.65,5.12]}>
      <mesh><boxGeometry args={[.42,.55,.1]}/><meshBasicMaterial color={i%3===0?'#5dffc8':'#43cfff'}/></mesh>
      <mesh position={[0,-.43,0]}><sphereGeometry args={[.08,8,8]}/><meshBasicMaterial color="#9ff7ff"/></mesh>
    </group>)}
    <mesh position={[0,5,-5.15]}><boxGeometry args={[14,11,.12]}/><meshBasicMaterial color="#5acfff" transparent opacity={.12}/></mesh>
    <mesh position={[0,5,0]}><boxGeometry args={[.08,11,10]}/><meshBasicMaterial color="#79e5ff"/></mesh>
  </group>;
}

function ServerRoom() {
  return <group position={[0,0,-123]}>
    <mesh position={[0,5,-1]}><boxGeometry args={[19,11,13]}/><meshStandardMaterial color="#0a1b2a" metalness={.35} roughness={.5}/></mesh>
    {Array.from({length:7},(_,i)=><group key={i} position={[-7.5+i*2.5,4.7,5.7]}>
      <mesh><boxGeometry args={[1.65,8.9,.75]}/><meshStandardMaterial color="#1d3547" metalness={.75} roughness={.28}/></mesh>
      {Array.from({length:9},(_,j)=><group key={j} position={[0,3.75-j*.88,.4]}>
        <mesh><boxGeometry args={[1.36,.58,.09]}/><meshStandardMaterial color="#07111b" metalness={.4}/></mesh>
        {[-.48,-.34,.34,.48].map((x,k)=><mesh key={k} position={[x,0,.06]}><sphereGeometry args={[.035,6,6]}/><meshBasicMaterial color={(i+j+k)%3===0?'#60ffd0':'#45c9ff'}/></mesh>)}
      </group>)}
    </group>)}
    <mesh rotation={[-Math.PI/2,0,0]} position={[0,.1,-1]}><planeGeometry args={[22,18]}/><meshStandardMaterial color="#0b1b29" metalness:.6 roughness:.3/></mesh>
    <gridHelper args={[22,22,'#24617a','#102d43']} position={[0,.14,-1]}/>
  </group>;
}

function CommandCentre() {
  return <group position={[0,0,-158]}>
    <mesh position={[0,4,0]}><boxGeometry args={[15,8,.5]}/><meshStandardMaterial color="#152f42" metalness:.8 roughness:.2/></mesh>
    {Array.from({length:5},(_,i)=><group key={i} position={[-5.8+i*2.9,4,.3]}>
      <mesh><planeGeometry args={[2.55,5.5]}/><meshBasicMaterial color="#061b2a"/></mesh>
      <mesh position={[0,0,.025]}><planeGeometry args={[2.35,5.25]}/><meshBasicMaterial color="#0a3b54"/></mesh>
      {Array.from({length:4},(_,j)=><mesh key={j} position={[0,1.5-j*.85,.05]}><planeGeometry args={[1.8,.035]}/><meshBasicMaterial color={j===0?'#71edff':'#2b8dab'}/></mesh>)}
      <mesh position={[0,-.4,.06]}><ringGeometry args={[.5,.54,40]}/><meshBasicMaterial color="#54e6c3" side={THREE.DoubleSide}/></mesh>
    </group>)}
    <mesh position={[0,.3,3]}><boxGeometry args={[18,.4,5]}/><meshStandardMaterial color="#142c3c" metalness:.7 roughness:.25/></mesh>
    {[-5,0,5].map((x,i)=><mesh key={i} position={[x,1.5,2]}><boxGeometry args={[2.2,2,.08]}/><meshStandardMaterial color="#2d5369" metalness:.8/></mesh>)}
  </group>;
}

export default function PrototypeWorld({progress,reducedMotion}:Props) {
  const cameraTarget = useRef(new THREE.Vector3());
  const cameraPosition = useRef(new THREE.Vector3());
  const smooth = useRef(0);
  useFrame(({camera},delta)=>{
    smooth.current=THREE.MathUtils.damp(smooth.current,progress,reducedMotion?12:2.4,delta);
    const p=smooth.current;
    const z=THREE.MathUtils.lerp(14,-176,p);
    const x=Math.sin(p*Math.PI*2)*1.2;
    cameraPosition.current.set(x,2.6-p*1.2,z);
    camera.position.lerp(cameraPosition.current,1-Math.exp(-delta*3.2));
    cameraTarget.current.set(0,1.6,z-13);
    camera.lookAt(cameraTarget.current);
  });
  return <>
    <color attach="background" args={['#030914']}/>
    <fog attach="fog" args={['#030914',38,210]}/>
    <ambientLight intensity={.55}/>
    <directionalLight position={[8,12,8]} intensity={1.2} color="#a9e5ff"/>
    <pointLight position={[0,5,-90]} intensity={22} color="#28bde9" distance={34}/>
    <pointLight position={[0,6,-125]} intensity={18} color="#2aa9d8" distance={32}/>
    <Stars radius={190} depth={140} count={1800} factor={3} saturation={.35} fade speed={reducedMotion?0:.12}/>
    <Earth reducedMotion={reducedMotion}/><City/><BuildingCutaway/><ServerRoom/><CommandCentre/>
  </>;
}