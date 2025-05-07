import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMediaQuery } from "react-responsive";
import { Suspense } from "react";
import { SolarModel } from "./Solar_system_animation";

const SolarExperience = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });

  return (
    <Canvas camera={{ position: [0, 0, 60], fov: 45 }}>
      {/* Ambient light to give general illumination */}
      <ambientLight intensity={0.3} color="#1a1a40" />
      {/* Directional light for highlighting */}
      <directionalLight intensity={1} position={[10, 10, 5]} />

      {/* Controls */}
      <OrbitControls
        enablePan={false}
        enableZoom={!isTablet} // Zoom disabled for tablets and mobiles
        maxDistance={120}
        minDistance={20}
        minPolarAngle={Math.PI / 5}
        maxPolarAngle={Math.PI / 2}
      />

      {/* Suspense for lazy loading model */}
      <Suspense
        fallback={
          <mesh>
            <boxGeometry />
            <meshBasicMaterial color="white" />
          </mesh>
        }
      >
        <group
          scale={isMobile ? 0.6 : isTablet ? 0.85 : 1}
          position={[0, -3.5, 0]}
          rotation={[0, -Math.PI / 4, 0]}
        >
         <SolarModel/>
        </group>
      </Suspense>
    </Canvas>
  );
};

export default SolarExperience;
