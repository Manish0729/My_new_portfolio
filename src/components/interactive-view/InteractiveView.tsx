'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense, useState } from 'react';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import { Stars } from '@react-three/drei'; // Removed Environment import
import Scene from './Scene';
import LoadingSpinner from '../ui/LoadingSpinner';
import { Project } from '@/data/types';

interface InteractiveViewProps {
  onProjectClick?: (project: Project) => void;
}

export default function InteractiveView({ onProjectClick }: InteractiveViewProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="w-full h-screen relative overflow-hidden bg-[#030014]">
      <Canvas
        camera={{ position: [0, 0, 16], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          {/* FIX: Removed <Environment preset="city" /> 
             Isi ki wajah se "Load failed" error aa raha tha.
             Neon look ke liye iski ab zaroorat nahi hai.
          */}
          
          <Stars
            radius={100}
            depth={50}
            count={5000} // Same count as before to keep the look exactly same
            factor={4}
            saturation={0}
            fade
            speed={1}
          />
          
          <Scene onProjectClick={onProjectClick} onLoad={() => setIsLoaded(true)} />
          
          <EffectComposer>
            <Bloom 
              intensity={1.5}
              luminanceThreshold={0.2}
              luminanceSmoothing={0.9}
              mipmapBlur
            />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>
        </Suspense>
      </Canvas>
      
      {!isLoaded && <LoadingSpinner />}
      
      <div className="absolute bottom-10 left-10 text-white/50 text-sm font-mono pointer-events-none">
        {`/// SYSTEM READY`} <br/>
        {`/// INTERACTIVE MODE ACTIVE`}
      </div>
    </div>
  );
}