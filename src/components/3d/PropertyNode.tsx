import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { Property } from '../../types';

interface PropertyNodeProps {
  property: Property;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: () => void;
  onHover: (hovered: boolean) => void;
}

// Procedural 3D Architectural Villa fallback component
function ProceduralHouseMesh({ color, isSelected }: { color: string; isSelected: boolean }) {
  return (
    <group>
      {/* Base Foundation */}
      <mesh position={[0, -0.2, 0]}>
        <boxGeometry args={[2.2, 0.4, 1.8]} />
        <meshStandardMaterial color="#1e293b" roughness={0.2} metalness={0.8} />
      </mesh>

      {/* Main Glass/Concrete Structure */}
      <mesh position={[0, 0.6, 0]}>
        <boxGeometry args={[1.8, 1.2, 1.4]} />
        <meshPhysicalMaterial
          color={color}
          transmission={0.6}
          opacity={0.85}
          transparent
          roughness={0.1}
          ior={1.5}
          thickness={0.5}
          reflectivity={0.9}
        />
      </mesh>

      {/* Cantilevered Top Floor */}
      <mesh position={[0.3, 1.4, 0.2]}>
        <boxGeometry args={[1.6, 0.8, 1.3]} />
        <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.9} />
      </mesh>

      {/* Roof Deck */}
      <mesh position={[-0.4, 1.85, -0.1]}>
        <boxGeometry args={[0.8, 0.1, 0.9]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={isSelected ? 0.8 : 0.2} />
      </mesh>

      {/* Glowing Interior Light Core */}
      <pointLight position={[0, 0.6, 0]} intensity={isSelected ? 3 : 1} color={color} distance={4} />

      {/* Modern Windows accents */}
      <mesh position={[0, 0.6, 0.71]}>
        <planeGeometry args={[1.4, 0.8]} />
        <meshBasicMaterial color={isSelected ? '#60a5fa' : '#38bdf8'} transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

// GLTF External 3D Model Loader wrapper with fallback handling
function ExternalGLTFModel({ url, color, isSelected }: { url: string; color: string; isSelected: boolean }) {
  try {
    const { scene } = useGLTF(url);
    return <primitive object={scene.clone()} scale={0.8} />;
  } catch (e) {
    return <ProceduralHouseMesh color={color} isSelected={isSelected} />;
  }
}

export const PropertyNode: React.FC<PropertyNodeProps> = ({
  property,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const nodePosition = property.position3D || [0, 0, 0];
  const nodeColor = property.presetColor || '#6366f1';

  useFrame((state) => {
    if (!groupRef.current) return;
    // Gentle rotation if selected or hovered
    if (isSelected) {
      groupRef.current.rotation.y += 0.008;
    } else if (isHovered) {
      groupRef.current.rotation.y += 0.015;
    } else {
      groupRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group position={nodePosition as [number, number, number]}>
      <Float
        speed={isSelected ? 2 : 1.2}
        rotationIntensity={isSelected ? 0.3 : 0.15}
        floatIntensity={isSelected ? 0.6 : 0.3}
      >
        <group
          ref={groupRef}
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            onHover(true);
          }}
          onPointerOut={(e) => {
            e.stopPropagation();
            onHover(false);
          }}
          scale={isSelected ? 1.25 : isHovered ? 1.1 : 1}
        >
          {/* Active selection glowing aura ring */}
          {isSelected && (
            <mesh position={[0, -0.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[1.5, 1.7, 32]} />
              <meshBasicMaterial color={nodeColor} side={THREE.DoubleSide} transparent opacity={0.6} />
            </mesh>
          )}

          {property.modelUrl ? (
            <ExternalGLTFModel url={property.modelUrl} color={nodeColor} isSelected={isSelected} />
          ) : (
            <ProceduralHouseMesh color={nodeColor} isSelected={isSelected} />
          )}
        </group>

        {/* Floating 3D Spatial Tag Overlay */}
        <Html
          position={[0, 2.2, 0]}
          center
          distanceFactor={12}
          style={{ pointerEvents: 'none', transition: 'all 0.3s ease' }}
        >
          <div
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer backdrop-blur-md border transition-all duration-300 ${
              isSelected
                ? 'bg-indigo-900/80 text-white border-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.5)] scale-110'
                : isHovered
                ? 'bg-slate-900/80 text-cyan-300 border-cyan-500/50'
                : 'bg-slate-950/60 text-slate-300 border-white/10'
            }`}
          >
            <div className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: nodeColor }}
              />
              <span>${(property.price / 1000000).toFixed(2)}M</span>
              <span className="text-[10px] opacity-70">| {property.bedrooms} Bed</span>
            </div>
          </div>
        </Html>
      </Float>
    </group>
  );
};
