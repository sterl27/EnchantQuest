import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useExploration } from "@/lib/stores/useExploration";
import { Text } from "@react-three/drei";

interface Gate {
  id: string;
  position: [number, number, number];
  requiredType: "crystal" | "orb" | "rune";
  requiredCount: number;
  unlocked: boolean;
}

const gates: Gate[] = [
  { id: "gate1", position: [10, 0, 0], requiredType: "crystal", requiredCount: 3, unlocked: false },
  { id: "gate2", position: [0, 0, -15], requiredType: "orb", requiredCount: 3, unlocked: false },
  { id: "gate3", position: [-15, 0, 0], requiredType: "rune", requiredCount: 3, unlocked: false },
];

export function LockedGates({ playerPosition }: { playerPosition: THREE.Vector3 | null }) {
  const [gateStates, setGateStates] = useState(gates);
  const collectibles = useExploration((state) => state.collectibles);
  
  return (
    <>
      {gateStates.map((gate) => {
        const collectedCount = collectibles.filter(
          c => c.type === gate.requiredType && c.collected
        ).length;
        const isUnlocked = collectedCount >= gate.requiredCount;
        
        return (
          <LockedGate
            key={gate.id}
            gate={gate}
            isUnlocked={isUnlocked}
            playerPosition={playerPosition}
            collectedCount={collectedCount}
          />
        );
      })}
    </>
  );
}

function LockedGate({
  gate,
  isUnlocked,
  playerPosition,
  collectedCount
}: {
  gate: Gate;
  isUnlocked: boolean;
  playerPosition: THREE.Vector3 | null;
  collectedCount: number;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const [showMessage, setShowMessage] = useState(false);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Check if player is nearby
    if (playerPosition && !isUnlocked) {
      const distance = new THREE.Vector3(...gate.position).distanceTo(playerPosition);
      setShowMessage(distance < 4);
    } else {
      setShowMessage(false);
    }
    
    // Animate gate when unlocked
    if (isUnlocked) {
      meshRef.current.position.y = -5; // Lower gate into ground
    }
  });
  
  const getColor = () => {
    switch (gate.requiredType) {
      case "crystal": return "#22d3ee";
      case "orb": return "#f59e0b";
      case "rune": return "#a855f7";
    }
  };
  
  return (
    <group ref={meshRef} position={gate.position}>
      {/* Gate structure */}
      {!isUnlocked && (
        <>
          <mesh position={[-2, 2, 0]} castShadow>
            <boxGeometry args={[0.5, 4, 0.5]} />
            <meshStandardMaterial color="#444444" />
          </mesh>
          <mesh position={[2, 2, 0]} castShadow>
            <boxGeometry args={[0.5, 4, 0.5]} />
            <meshStandardMaterial color="#444444" />
          </mesh>
          <mesh position={[0, 4, 0]} castShadow>
            <boxGeometry args={[4.5, 0.5, 0.5]} />
            <meshStandardMaterial color="#444444" />
          </mesh>
          
          {/* Magical barrier */}
          <mesh position={[0, 2, 0]}>
            <boxGeometry args={[4, 4, 0.1]} />
            <meshStandardMaterial
              color={getColor()}
              transparent
              opacity={0.3}
              emissive={getColor()}
              emissiveIntensity={0.5}
            />
          </mesh>
          
          {/* Lock symbol */}
          <mesh position={[0, 2, 0.2]}>
            <boxGeometry args={[0.6, 0.8, 0.2]} />
            <meshStandardMaterial color={getColor()} emissive={getColor()} emissiveIntensity={1} />
          </mesh>
          
          {/* Requirement text */}
          {showMessage && (
            <Text
              position={[0, 5, 0]}
              fontSize={0.5}
              color="white"
              anchorX="center"
              anchorY="middle"
            >
              {`Collect ${gate.requiredCount} ${gate.requiredType}s\n(${collectedCount}/${gate.requiredCount})`}
            </Text>
          )}
        </>
      )}
    </group>
  );
}
