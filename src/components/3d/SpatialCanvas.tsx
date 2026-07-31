import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, ContactShadows } from '@react-three/drei';
import { PropertyNode } from './PropertyNode';
import { LightingEnvironment } from './LightingEnvironment';
import { useAetheriaStore } from '../../lib/store';

export const SpatialCanvas: React.FC = () => {
  const {
    properties,
    selectedPropertyId,
    setSelectedPropertyId,
    hoveredPropertyId,
    setHoveredPropertyId,
    lightingPreset,
    themeMode,
  } = useAetheriaStore();

  return (
    <div className="w-full h-full relative">
      <Canvas
        camera={{ position: [0, 4, 14], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
        onPointerDown={(e) => {
          if (e.target === e.currentTarget) {
            setSelectedPropertyId(null);
          }
        }}
      >
        <LightingEnvironment preset={lightingPreset} themeMode={themeMode} />
        
        {themeMode === 'dark' && lightingPreset === 'night' && (
          <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        )}

        <Suspense fallback={null}>
          <group position={[0, -0.5, 0]}>
            {properties.map((property) => (
              <PropertyNode
                key={property.id}
                property={property}
                isSelected={selectedPropertyId === property.id}
                isHovered={hoveredPropertyId === property.id}
                onSelect={() => setSelectedPropertyId(property.id)}
                onHover={(hovered) => setHoveredPropertyId(hovered ? property.id : null)}
              />
            ))}
          </group>

          <ContactShadows
            position={[0, -2.5, 0]}
            opacity={themeMode === 'light' ? 0.6 : 0.4}
            scale={40}
            blur={2.5}
            far={10}
          />
        </Suspense>

        <OrbitControls
          makeDefault
          enablePan={true}
          enableZoom={true}
          maxPolarAngle={Math.PI / 2 - 0.05}
          minDistance={5}
          maxDistance={30}
          dampingFactor={0.05}
        />
      </Canvas>
    </div>
  );
};
