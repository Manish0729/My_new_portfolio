'use client';

import React, { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { Project } from '@/data/types';

interface HoverablePathwayProps {
  points: [THREE.Vector3, THREE.Vector3];
  project: Project;
  onProjectClick?: (project: Project) => void;
}

export function HoverablePathway({ points, project, onProjectClick }: HoverablePathwayProps) {
  const [isHovered, setIsHovered] = useState(false);
  const lineRef = useRef<any>(null);

  useFrame((state) => {
    // Safe check to ensure material exists before animating
    if (lineRef.current && lineRef.current.material) {
      // Continuous flow animation
      // Hover hone par tez bhagega, nahi to dheere
      lineRef.current.material.dashOffset -= isHovered ? 0.05 : 0.01;
    }
  });

  return (
    <Line
      ref={lineRef}
      points={points}
      color={isHovered ? "#00ffff" : "#6d28d9"} // Cyan on hover, Purple normally
      lineWidth={isHovered ? 3 : 1}
      dashed={true}
      dashScale={10}
      dashSize={isHovered ? 0.5 : 0.2}
      gapSize={0.2}
      onClick={() => onProjectClick?.(project)}
      onPointerOver={() => { 
        document.body.style.cursor = 'pointer'; 
        setIsHovered(true); 
      }}
      onPointerOut={() => { 
        document.body.style.cursor = 'auto'; 
        setIsHovered(false); 
      }}
      transparent
      opacity={isHovered ? 1 : 0.5}
    />
  );
}

