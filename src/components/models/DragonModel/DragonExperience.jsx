import { Float, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMediaQuery } from "react-responsive";
import { Suspense } from "react";
import { DragonModel } from "./Dragon_glass";
import Particles from "../HeroModel/Particles"; // Ensure the correct path to HeroLights
import HeroLights from "../HeroModel/HeroLight";

const DragonExperience = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 768px)" });
  const isTablet = useMediaQuery({ query: "(max-width: 1024px)" });

  return (
    <Canvas camera={{ position: [0, 0, 60], fov: 45 }}>
      {/* deep blue ambient */}
      <ambientLight intensity={0.2} color="#1a1a40" />
      {/* Configure OrbitControls to disable panning and control zoom based on device type */}
      <OrbitControls
        enablePan={false} // Prevents panning of the scene
        enableZoom={!isTablet} // Disables zoom on tablets
        maxDistance={100} // Maximum distance for zooming out
        minDistance={50} // Minimum distance for zooming in
        minPolarAngle={Math.PI / 5} // Minimum angle for vertical rotation
        maxPolarAngle={Math.PI / 2} // Maximum angle for vertical rotation
      />
      <Suspense fallback={null}>
        {/* <HeroLights/> */}
        <Particles count={100} />
        <Float speed={1} rotationIntensity={1.5} floatIntensity={0.9}>
          <group
            scale={isMobile ? 0.6 : isTablet ? 0.85 : 1}
            position={[0, -3.5, 0]}
            rotation={[0, -Math.PI / 4, 0]}
          >
            <DragonModel />
            {/* <PYModel/> */}
          </group>
        </Float>
      </Suspense>
    </Canvas>
  );
};

export default DragonExperience;
