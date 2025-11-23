'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface NeuronProps {
  position: [number, number, number];
  skillName: string;
}

export function Neuron({ position, skillName }: NeuronProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);
  
  const [initialPhase] = useState(() => Math.random() * Math.PI * 2);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(time + initialPhase) * 0.1;
      
      // Scale slightly up
      const targetScale = hovered ? 1.4 : 1.1; 
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
      
      meshRef.current.rotation.x = time * 0.2;
      meshRef.current.rotation.z = time * 0.1;
    }
  });

  return (
    <group position={[position[0], position[1], position[2]]}>
      <mesh 
        ref={meshRef}
        onPointerOver={() => { document.body.style.cursor = 'pointer'; setHovered(true); }}
        onPointerOut={() => { document.body.style.cursor = 'auto'; setHovered(false); }}
      >
        <sphereGeometry args={[0.55, 64, 64]} />
        
        {/* NEON MATERIAL SETTINGS - NO MORE DARK GLASS */}
        <meshPhysicalMaterial
          color={hovered ? "#00ffff" : "#8b5cf6"} // Bright Violet by default
          emissive={hovered ? "#00ffff" : "#7c3aed"} // Strong purple glow
          emissiveIntensity={hovered ? 2 : 1.2}      // High intensity even when idle
          roughness={0.2}
          metalness={0.1}
          transmission={0.2} // Mostly Solid (Not transparent anymore)
          thickness={2}
          clearcoat={1}
        />
      </mesh>
      
      <Html 
        distanceFactor={12} 
        position={[0, 0.9, 0]} 
        center 
        style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}
      >
        <div className={`px-3 py-1.5 rounded-lg text-sm font-bold tracking-wide transition-all duration-300 ${
          hovered 
            ? 'bg-cyan-900/90 text-cyan-100 border border-cyan-400 scale-110 shadow-[0_0_20px_rgba(34,211,238,0.8)]' 
            : 'text-white bg-violet-900/60 backdrop-blur-md border border-violet-500/30'
        }`}>
          {skillName}
        </div>
      </Html>
    </group>
  );
}