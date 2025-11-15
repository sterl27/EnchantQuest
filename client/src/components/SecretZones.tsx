import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useExploration } from "@/lib/stores/useExploration";
import { useQuests } from "@/lib/stores/useQuests";

interface SecretZone {
  id: string;
  position: [number, number, number];
  radius: number;
}

const secretZones: SecretZone[] = [
  { id: "secret1", position: [-12, 0, -12], radius: 3 },
  { id: "secret2", position: [12, 0, -10], radius: 3 },
  { id: "secret3", position: [-8, 0, 15], radius: 3 },
];

export function SecretZones({ playerPosition }: { playerPosition: THREE.Vector3 | null }) {
  const discoveredRef = useRef(new Set<string>());
  const discoverSecret = useExploration((state) => state.discoverSecret);
  const quests = useQuests((state) => state.quests);
  const incrementObjective = useQuests((state) => state.incrementObjective);
  
  useFrame(() => {
    if (!playerPosition) return;
    
    secretZones.forEach((zone) => {
      if (discoveredRef.current.has(zone.id)) return;
      
      const zonePos = new THREE.Vector3(...zone.position);
      const distance = playerPosition.distanceTo(zonePos);
      
      if (distance < zone.radius) {
        discoveredRef.current.add(zone.id);
        discoverSecret(zone.id);
        
        // Update quest objectives
        quests.forEach(quest => {
          if (quest.status === "active") {
            quest.objectives.forEach(obj => {
              if (obj.type === "discover" && !obj.completed) {
                incrementObjective(quest.id, obj.id);
              }
            });
          }
        });
      }
    });
  });
  
  return (
    <>
      {secretZones.map((zone, i) => (
        <SecretZoneMarker key={zone.id} position={zone.position} discovered={discoveredRef.current.has(zone.id)} />
      ))}
    </>
  );
}

function SecretZoneMarker({ position, discovered }: { position: [number, number, number]; discovered: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current || discovered) return;
    
    meshRef.current.rotation.y = state.clock.elapsedTime;
    meshRef.current.position.y = position[1] + 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.2;
  });
  
  if (discovered) return null;
  
  return (
    <group position={position}>
      <mesh ref={meshRef} position={[0, 0.5, 0]}>
        <torusGeometry args={[1.5, 0.1, 8, 32]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#fbbf24"
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
        />
      </mesh>
      <pointLight color="#fbbf24" intensity={0.5} distance={8} />
    </group>
  );
}
