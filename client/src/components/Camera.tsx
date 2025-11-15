import { useRef, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export function Camera({ target }: { target: THREE.Vector3 | null }) {
  const { camera } = useThree();
  const offsetRef = useRef(new THREE.Vector3(0, 8, 12));
  const currentPosRef = useRef(new THREE.Vector3(0, 8, 12));
  
  useEffect(() => {
    camera.position.set(0, 8, 12);
    camera.lookAt(0, 0, 0);
  }, [camera]);
  
  useFrame(() => {
    if (target) {
      // Calculate desired camera position
      const desiredPosition = new THREE.Vector3(
        target.x + offsetRef.current.x,
        target.y + offsetRef.current.y,
        target.z + offsetRef.current.z
      );
      
      // Smooth camera follow
      currentPosRef.current.lerp(desiredPosition, 0.1);
      camera.position.copy(currentPosRef.current);
      
      // Look at target with slight offset upward
      const lookAtTarget = new THREE.Vector3(target.x, target.y + 1, target.z);
      camera.lookAt(lookAtTarget);
    }
  });
  
  return null;
}
