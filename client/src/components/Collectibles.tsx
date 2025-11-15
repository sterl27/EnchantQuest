import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useExploration } from "@/lib/stores/useExploration";
import { useAudio } from "@/lib/stores/useAudio";
import { useQuests } from "@/lib/stores/useQuests";

interface CollectibleProps {
  id: string;
  type: "crystal" | "orb" | "rune";
  position: [number, number, number];
  playerPosition: THREE.Vector3 | null;
}

export function Collectibles({ playerPosition }: { playerPosition: THREE.Vector3 | null }) {
  const collectibles = useExploration((state) => state.collectibles);
  
  return (
    <>
      {collectibles.filter(c => !c.collected).map((collectible) => (
        <Collectible
          key={collectible.id}
          id={collectible.id}
          type={collectible.type}
          position={collectible.position}
          playerPosition={playerPosition}
        />
      ))}
    </>
  );
}

function Collectible({ id, type, position, playerPosition }: CollectibleProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const collectItem = useExploration((state) => state.collectItem);
  const playSuccess = useAudio((state) => state.playSuccess);
  const quests = useQuests((state) => state.quests);
  const incrementObjective = useQuests((state) => state.incrementObjective);
  const collectedRef = useRef(false);
  const hasPlayerMovedRef = useRef(false);
  
  useFrame((state) => {
    if (!groupRef.current || !meshRef.current || collectedRef.current) return;
    
    // Rotate collectible
    meshRef.current.rotation.y = state.clock.elapsedTime * 2;
    
    // Bob up and down
    meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 3) * 0.2;
    
    // Check for collection only after player has moved
    if (playerPosition) {
      // Mark that player has moved away from origin
      if (!hasPlayerMovedRef.current) {
        const distFromOrigin = playerPosition.length();
        if (distFromOrigin > 0.5) {
          hasPlayerMovedRef.current = true;
        }
      }
      
      // Only check for collection after player has moved
      if (hasPlayerMovedRef.current) {
        // Get world position of the collectible group
        const worldPos = new THREE.Vector3();
        groupRef.current.getWorldPosition(worldPos);
        const distance = worldPos.distanceTo(playerPosition);
        
        if (distance < 1.2) {
          collectedRef.current = true;
          collectItem(id);
          playSuccess();
          
          // Update quest objectives
          quests.forEach(quest => {
            if (quest.status === "active") {
              quest.objectives.forEach(obj => {
                if (obj.type === "collect" && obj.targetId === type && !obj.completed) {
                  incrementObjective(quest.id, obj.id);
                }
              });
            }
          });
        }
      }
    }
  });
  
  const getGeometry = () => {
    switch (type) {
      case "crystal":
        return <octahedronGeometry args={[0.4, 0]} />;
      case "orb":
        return <sphereGeometry args={[0.4, 16, 16]} />;
      case "rune":
        return <torusGeometry args={[0.4, 0.15, 8, 16]} />;
    }
  };
  
  const getColor = () => {
    switch (type) {
      case "crystal":
        return "#22d3ee";
      case "orb":
        return "#f59e0b";
      case "rune":
        return "#a855f7";
    }
  };
  
  return (
    <group ref={groupRef} position={position}>
      <mesh ref={meshRef} castShadow>
        {getGeometry()}
        <meshStandardMaterial
          color={getColor()}
          emissive={getColor()}
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      <pointLight color={getColor()} intensity={0.8} distance={5} />
    </group>
  );
}
