import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Text } from "@react-three/drei";
import { Card } from "@/components/ui/card";
import { createPortal } from "react-dom";

interface NPC {
  id: string;
  name: string;
  position: [number, number, number];
  dialogue: string[];
  color: string;
}

const npcs: NPC[] = [
  {
    id: "wizard",
    name: "Ancient Wizard",
    position: [-10, 0, -10],
    dialogue: [
      "Welcome, traveler! This realm holds many secrets.",
      "Collect the mystical items to unlock ancient gates.",
      "The crystals glow with ancient power..."
    ],
    color: "#9333ea"
  },
  {
    id: "fairy",
    name: "Forest Fairy",
    position: [15, 0, 10],
    dialogue: [
      "Hello! I protect the magical orbs.",
      "Each orb contains a fragment of starlight.",
      "Find them all to complete your quest!"
    ],
    color: "#f59e0b"
  },
  {
    id: "guardian",
    name: "Stone Guardian",
    position: [-12, 0, 12],
    dialogue: [
      "I guard the ancient runes.",
      "These runes hold the wisdom of ages past.",
      "Collect them to unlock new paths."
    ],
    color: "#a855f7"
  }
];

export function NPCs({ playerPosition }: { playerPosition: THREE.Vector3 | null }) {
  const [activeNPC, setActiveNPC] = useState<NPC | null>(null);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  
  return (
    <>
      {npcs.map((npc) => (
        <NPC
          key={npc.id}
          npc={npc}
          playerPosition={playerPosition}
          onInteract={() => {
            setActiveNPC(npc);
            setDialogueIndex(0);
          }}
        />
      ))}
      
      {activeNPC && typeof document !== 'undefined' && createPortal(
        <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-20 pointer-events-auto">
          <Card className="p-4 max-w-md bg-black/90 border-purple-500/50 backdrop-blur-sm">
            <div className="space-y-2">
              <div className="font-bold text-purple-300">{activeNPC.name}</div>
              <div className="text-white">{activeNPC.dialogue[dialogueIndex]}</div>
              <div className="flex gap-2 justify-end">
                {dialogueIndex < activeNPC.dialogue.length - 1 ? (
                  <button
                    onClick={() => setDialogueIndex(dialogueIndex + 1)}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white text-sm"
                  >
                    Next
                  </button>
                ) : null}
                <button
                  onClick={() => setActiveNPC(null)}
                  className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded text-white text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </Card>
        </div>,
        document.body
      )}
    </>
  );
}

function NPC({
  npc,
  playerPosition,
  onInteract
}: {
  npc: NPC;
  playerPosition: THREE.Vector3 | null;
  onInteract: () => void;
}) {
  const meshRef = useRef<THREE.Group>(null);
  const [isNearby, setIsNearby] = useState(false);
  const interactionCooldownRef = useRef(0);
  
  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    // Bob animation
    meshRef.current.position.y = npc.position[1] + 0.5 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    
    // Rotation animation
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    
    // Check player proximity
    if (playerPosition) {
      const distance = new THREE.Vector3(...npc.position).distanceTo(playerPosition);
      setIsNearby(distance < 3);
      
      // Auto-interact when very close
      if (distance < 2 && interactionCooldownRef.current <= 0) {
        onInteract();
        interactionCooldownRef.current = 2;
      }
    }
    
    // Cooldown timer
    if (interactionCooldownRef.current > 0) {
      interactionCooldownRef.current -= delta;
    }
  });
  
  return (
    <group ref={meshRef} position={npc.position}>
      {/* NPC body */}
      <mesh position={[0, 0, 0]} castShadow>
        <capsuleGeometry args={[0.4, 0.8, 8, 16]} />
        <meshStandardMaterial
          color={npc.color}
          emissive={npc.color}
          emissiveIntensity={0.3}
        />
      </mesh>
      
      {/* Glow effect */}
      <pointLight color={npc.color} intensity={1} distance={5} />
      
      {/* Name label */}
      {isNearby && (
        <Text
          position={[0, 2, 0]}
          fontSize={0.3}
          color="white"
          anchorX="center"
          anchorY="middle"
        >
          {npc.name}
          {'\n'}
          <Text fontSize={0.2} color="#aaaaaa">
            (Come closer to talk)
          </Text>
        </Text>
      )}
    </group>
  );
}
