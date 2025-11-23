'use client';

import createGlobe from 'cobe';
import { useEffect, useRef } from 'react';

export default function GlobeScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let phi = 0;
    let width = 0;
    const onResize = () => canvasRef.current && (width = canvasRef.current.offsetWidth);
    window.addEventListener('resize', onResize);
    onResize();

    if (!canvasRef.current) return;

    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: 800 * 2, // Increased Resolution
      height: 800 * 2,
      phi: 0,
      theta: 0.3,
      dark: 1,
      diffuse: 3,             // Much Brighter
      mapSamples: 16000,
      mapBrightness: 12,      // High Contrast Map
      baseColor: [0.1, 0.1, 0.1],
      markerColor: [0.6, 0.2, 1], // Neon Purple Markers
      glowColor: [0.5, 0, 0.8],   // Deep Purple Glow
      opacity: 1,             // 100% Visible (No transparency)
      markers: [
        { location: [28.6139, 77.2090], size: 0.15 }
      ],
      onRender: (state) => {
        state.phi = phi;
        phi += 0.005;
        state.width = width * 2;
        state.height = width * 2;
      },
    });

    return () => {
      globe.destroy();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center">
       <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', maxWidth: '800px', aspectRatio: '1' }}
      />
    </div>
  );
}
