'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function CentralCore() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const ring3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Hover entire core
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.5) * 0.2;
    }

    // Gyroscopic rotation (Multi-axis)
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.4;
      ring1.current.rotation.y = t * 0.2;
    }
    if (ring2.current) {
      ring2.current.rotation.y = -t * 0.3;
      ring2.current.rotation.z = t * 0.1;
    }
    if (ring3.current) {
      ring3.current.rotation.x = Math.sin(t) * 0.5;
      ring3.current.rotation.z = t * 0.5;
    }
  });

  return (
    <group ref={groupRef}>
      {/* The Glowing Energy Ball */}
      <mesh>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      
      {/* Outer Glow Halo */}
      <mesh>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshBasicMaterial 
            color="#a855f7" 
            transparent 
            opacity={0.15} 
            side={THREE.DoubleSide} 
            toneMapped={false}
        />
      </mesh>

      {/* Tech Rings */}
      <mesh ref={ring1}>
        <torusGeometry args={[1.6, 0.02, 16, 100]} />
        <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      
      <mesh ref={ring2}>
        <torusGeometry args={[2.0, 0.02, 16, 100]} />
        <meshStandardMaterial color="#d8b4fe" emissive="#d8b4fe" emissiveIntensity={1} toneMapped={false} />
      </mesh>

      <mesh ref={ring3} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.4, 0.05, 16, 100]} />
        <meshStandardMaterial color="#4c1d95" wireframe toneMapped={false} />
      </mesh>
    </group>
  );
}
