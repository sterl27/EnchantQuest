import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Lighting() {
  const sunRef = useRef<THREE.DirectionalLight>(null);
  
  useFrame((state) => {
    if (sunRef.current) {
      // Gentle sun movement for dynamic lighting
      const time = state.clock.elapsedTime * 0.1;
      sunRef.current.position.x = Math.sin(time) * 20;
      sunRef.current.position.z = Math.cos(time) * 20;
    }
  });
  
  return (
    <>
      {/* Ambient light for general illumination */}
      <ambientLight intensity={0.4} color="#b8c5ff" />
      
      {/* Main sun light */}
      <directionalLight
        ref={sunRef}
        position={[20, 20, 20]}
        intensity={1}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={100}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
        color="#fff5e1"
      />
      
      {/* Magical ambient glow */}
      <hemisphereLight
        intensity={0.3}
        color="#9333ea"
        groundColor="#1e1b4b"
      />
      
      {/* Atmospheric fog */}
      <fog attach="fog" args={["#4c1d95", 30, 60]} />
    </>
  );
}
