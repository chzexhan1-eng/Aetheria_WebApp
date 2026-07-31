import React from 'react';
import { LightingPreset } from '../../types';
import { ThemeMode } from '../../lib/store';

interface LightingEnvironmentProps {
  preset: LightingPreset;
  themeMode: ThemeMode;
}

export const LightingEnvironment: React.FC<LightingEnvironmentProps> = ({ preset, themeMode }) => {
  // If in Light Mode, force a bright daylight lighting environment
  if (themeMode === 'light') {
    return (
      <>
        <color attach="background" args={['#e0f2fe']} />
        <ambientLight intensity={1.6} color="#ffffff" />
        <directionalLight position={[15, 25, 20]} intensity={2.2} color="#ffffff" castShadow />
        <directionalLight position={[-15, 12, -15]} intensity={0.8} color="#bae6fd" />
      </>
    );
  }

  // Dark Mode Presets
  if (preset === 'day') {
    return (
      <>
        <color attach="background" args={['#090d16']} />
        <ambientLight intensity={0.9} color="#e0f2fe" />
        <directionalLight position={[10, 20, 15]} intensity={1.8} color="#ffffff" castShadow />
        <directionalLight position={[-10, 10, -10]} intensity={0.5} color="#93c5fd" />
      </>
    );
  }

  if (preset === 'golden') {
    return (
      <>
        <color attach="background" args={['#0d0814']} />
        <ambientLight intensity={0.6} color="#fed7aa" />
        <directionalLight position={[15, 12, 10]} intensity={2.2} color="#f59e0b" castShadow />
        <directionalLight position={[-10, 5, -15]} intensity={0.8} color="#c084fc" />
        <pointLight position={[0, 8, 0]} intensity={1.5} color="#fbbf24" distance={20} />
      </>
    );
  }

  // Night Mode (Obsidian Neon Glow)
  return (
    <>
      <color attach="background" args={['#030712']} />
      <ambientLight intensity={0.3} color="#1e1b4b" />
      <directionalLight position={[10, 15, 10]} intensity={0.6} color="#818cf8" />
      <pointLight position={[-5, 5, -5]} intensity={3} color="#06b6d4" distance={25} />
      <pointLight position={[5, -2, 5]} intensity={2} color="#ec4899" distance={20} />
      <fog attach="fog" args={['#030712', 15, 45]} />
    </>
  );
};
