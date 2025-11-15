import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";

enum Controls {
  forward = "forward",
  back = "back",
  left = "left",
  right = "right",
}

export function Player({ onPositionChange }: { onPositionChange?: (pos: THREE.Vector3) => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const velocityRef = useRef(new THREE.Vector3());
  const [, getKeys] = useKeyboardControls<Controls>();
  
  useEffect(() => {
    console.log("Player controls initialized");
  }, []);
  
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    const controls = getKeys();
    const speed = 5;
    const direction = new THREE.Vector3();
    
    // Movement based on controls (corrected for camera perspective)
    if (controls.forward) {
      direction.z += 1;
    }
    if (controls.back) {
      direction.z -= 1;
    }
    if (controls.left) {
      direction.x -= 1;
    }
    if (controls.right) {
      direction.x += 1;
    }
    
    // Normalize and apply speed
    if (direction.length() > 0) {
      direction.normalize();
      velocityRef.current.x = direction.x * speed;
      velocityRef.current.z = direction.z * speed;
    } else {
      // Apply friction when no input
      velocityRef.current.multiplyScalar(0.9);
    }
    
    // Update position
    meshRef.current.position.x += velocityRef.current.x * delta;
    meshRef.current.position.z += velocityRef.current.z * delta;
    
    // Keep player on ground
    meshRef.current.position.y = 0.5;
    
    // Notify parent of position change with cloned vector
    if (onPositionChange) {
      onPositionChange(meshRef.current.position.clone());
    }
  });
  
  return (
    <mesh ref={meshRef} position={[0, 0.5, 0]} castShadow>
      <capsuleGeometry args={[0.4, 0.8, 8, 16]} />
      <meshStandardMaterial color="#60a5fa" emissive="#3b82f6" emissiveIntensity={0.3} />
    </mesh>
  );
}
