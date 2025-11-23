'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Vector3 } from 'three';
import { skills, projects } from '@/data';
import { Project } from '@/data/types';
import { Neuron } from './Neuron';
import { CosmicDust } from './CosmicNebula';
import { CentralCore } from './CentralCore';
import { HoverablePathway } from './HoverablePathway';

interface SceneProps {
  onProjectClick?: (project: Project) => void;
  onLoad?: () => void;
}

export default function Scene({ onProjectClick, onLoad }: SceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const mouseLightRef = useRef<THREE.PointLight>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const getSkillPosition = (name: string): Vector3 => {
    const skill = skills.find((s) => s.name === name);
    return skill ? new Vector3(...skill.position) : new Vector3(0, 0, 0);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Convert 2D mouse to 3D position (Approximate range for the scene)
      setMousePos({
        x: (e.clientX / window.innerWidth) * 20 - 10,
        y: -(e.clientY / window.innerHeight) * 20 + 10,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame(() => {
    if (groupRef.current) {
      // Gentle, infinite rotation of the galaxy
      groupRef.current.rotation.y += 0.0005;
    }

    // Light follows mouse smoothly with a slight delay (Lerp)
    if (mouseLightRef.current) {
      mouseLightRef.current.position.x = THREE.MathUtils.lerp(
        mouseLightRef.current.position.x,
        mousePos.x,
        0.1,
      );
      mouseLightRef.current.position.y = THREE.MathUtils.lerp(
        mouseLightRef.current.position.y,
        mousePos.y,
        0.1,
      );
    }
  });

  React.useEffect(() => {
    if (onLoad) setTimeout(onLoad, 500);
  }, [onLoad]);

  return (
    <>
      {/* 1. AMBIENT LIGHTING: Low intensity to keep the dark sci-fi vibe */}
      <ambientLight intensity={0.2} color="#1a0b2e" />

      {/* 2. MOUSE INTERACTION LIGHT: A soft bulb, not a flashlight cone */}
      <pointLight
        ref={mouseLightRef}
        position={[0, 0, 12]}
        intensity={3}
        distance={20}
        decay={2}
        color="#a78bfa"
      />

      {/* 3. FILL LIGHTS: To catch the edges of the glass nodes */}
      <pointLight position={[15, 15, -5]} intensity={0.5} color="#2dd4bf" />
      <pointLight position={[-15, -15, -5]} intensity={0.5} color="#c084fc" />

      {/* 4. MAIN CONTENT GROUP */}
      <group ref={groupRef}>
        <CentralCore />
        <CosmicDust />

        {skills.map((skill) => (
          <Neuron key={skill.name} position={skill.position} skillName={skill.name} />
        ))}

        {projects.map((project) => {
          const connections: JSX.Element[] = [];
          for (let i = 0; i < project.tech.length - 1; i++) {
            connections.push(
              <HoverablePathway
                key={`${project.id}-${i}`}
                points={[
                  getSkillPosition(project.tech[i]),
                  getSkillPosition(project.tech[i + 1]),
                ]}
                project={project}
                onProjectClick={onProjectClick}
              />,
            );
          }
          return connections;
        })}
      </group>

      <OrbitControls
        enablePan={false}
        minDistance={10}
        maxDistance={35}
        enableZoom
      />
    </>
  );
}