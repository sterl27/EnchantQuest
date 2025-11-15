import { useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { Player } from "./Player";
import { EnchantedWorld } from "./EnchantedWorld";
import { Collectibles } from "./Collectibles";
import { SecretZones } from "./SecretZones";
import { LockedGates } from "./LockedGates";
import { NPCs } from "./NPCs";
import { Camera } from "./Camera";
import { Lighting } from "./Lighting";

export function Game() {
  const [playerPosition, setPlayerPosition] = useState<THREE.Vector3 | null>(null);
  
  return (
    <Canvas
      shadows
      camera={{
        position: [0, 8, 12],
        fov: 60,
        near: 0.1,
        far: 1000
      }}
      gl={{
        antialias: true,
        powerPreference: "default"
      }}
    >
      <color attach="background" args={["#1a0b2e"]} />
      
      <Lighting />
      
      <EnchantedWorld />
      
      <Player onPositionChange={setPlayerPosition} />
      
      <Collectibles playerPosition={playerPosition} />
      
      <SecretZones playerPosition={playerPosition} />
      
      <LockedGates playerPosition={playerPosition} />
      
      <NPCs playerPosition={playerPosition} />
      
      <Camera target={playerPosition} />
    </Canvas>
  );
}
