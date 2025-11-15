import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export function EnchantedWorld() {
  const grassTexture = useTexture("/textures/grass.png");
  const sandTexture = useTexture("/textures/sand.jpg");
  
  // Configure textures
  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(10, 10);
  sandTexture.wrapS = sandTexture.wrapT = THREE.RepeatWrapping;
  sandTexture.repeat.set(5, 5);
  
  return (
    <group>
      {/* Main ground plane - grass */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial map={grassTexture} color="#4a7c59" />
      </mesh>
      
      {/* Crystal caves area - sandy ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[20, -0.05, -15]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial map={sandTexture} color="#d4a574" />
      </mesh>
      
      {/* Ancient ruins area - darker ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-20, -0.05, 15]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color="#2a2a2a" />
      </mesh>
      
      {/* Mystical trees */}
      <MysticalTrees />
      
      {/* Floating rocks */}
      <FloatingRocks />
      
      {/* Magical pillars */}
      <MagicalPillars />
      
      {/* Crystal caves biome */}
      <CrystalCaves />
      
      {/* Ancient ruins biome */}
      <AncientRuins />
    </group>
  );
}

function MysticalTrees() {
  const treePositions = useMemo(() => [
    [-8, 0, -8], [10, 0, -12], [-15, 0, 5],
    [12, 0, 8], [-5, 0, 15], [18, 0, -5],
    [-12, 0, -15], [8, 0, 18], [-18, 0, -8]
  ], []);
  
  return (
    <>
      {treePositions.map((pos, i) => (
        <group key={`tree-${i}`} position={pos as [number, number, number]}>
          {/* Trunk */}
          <mesh position={[0, 1.5, 0]} castShadow>
            <cylinderGeometry args={[0.3, 0.4, 3, 8]} />
            <meshStandardMaterial color="#4a3728" />
          </mesh>
          {/* Canopy */}
          <mesh position={[0, 3.5, 0]} castShadow>
            <sphereGeometry args={[1.5, 8, 8]} />
            <meshStandardMaterial color="#2d5016" />
          </mesh>
        </group>
      ))}
    </>
  );
}

function FloatingRocks() {
  const rockPositions = useMemo(() => [
    [5, 2, -5], [-7, 2.5, -3], [10, 1.5, 10],
    [-10, 2, 8], [15, 2.2, -8]
  ], []);
  
  return (
    <>
      {rockPositions.map((pos, i) => (
        <FloatingRock key={`rock-${i}`} position={pos as [number, number, number]} index={i} />
      ))}
    </>
  );
}

function FloatingRock({ position, index }: { position: [number, number, number]; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + offset) * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });
  
  return (
    <mesh ref={meshRef} position={position} castShadow>
      <dodecahedronGeometry args={[0.8, 0]} />
      <meshStandardMaterial color="#6b7280" roughness={0.8} />
    </mesh>
  );
}

function MagicalPillars() {
  const pillarPositions = useMemo(() => [
    [3, 0, -15], [-6, 0, -12], [14, 0, 6],
    [-14, 0, -2], [6, 0, 14]
  ], []);
  
  return (
    <>
      {pillarPositions.map((pos, i) => (
        <MagicalPillar key={`pillar-${i}`} position={pos as [number, number, number]} index={i} />
      ))}
    </>
  );
}

function MagicalPillar({ position, index }: { position: [number, number, number]; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.PointLight>(null);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);
  
  useFrame((state) => {
    if (glowRef.current) {
      const intensity = 1 + Math.sin(state.clock.elapsedTime * 2 + offset) * 0.5;
      glowRef.current.intensity = intensity;
    }
  });
  
  return (
    <group position={position}>
      <mesh ref={meshRef} position={[0, 2, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 4, 6]} />
        <meshStandardMaterial color="#8b7355" />
      </mesh>
      <mesh position={[0, 4.3, 0]}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial color="#7c3aed" emissive="#7c3aed" emissiveIntensity={0.5} />
      </mesh>
      <pointLight ref={glowRef} position={[0, 4.3, 0]} color="#7c3aed" intensity={1} distance={8} />
    </group>
  );
}

function CrystalCaves() {
  const positions = useMemo(() => [
    [18, 0, -12], [22, 0, -18], [25, 0, -14],
    [20, 0, -20], [24, 0, -16]
  ], []);
  
  return (
    <>
      {positions.map((pos, i) => (
        <Crystal key={`cave-crystal-${i}`} position={pos as [number, number, number]} index={i} />
      ))}
    </>
  );
}

function Crystal({ position, index }: { position: [number, number, number]; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const offset = useMemo(() => Math.random() * Math.PI * 2, []);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });
  
  return (
    <group position={position}>
      <mesh ref={meshRef} position={[0, 1.5, 0]} castShadow>
        <coneGeometry args={[0.5, 3, 6]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.4}
          transparent
          opacity={0.8}
        />
      </mesh>
      <pointLight color="#22d3ee" intensity={0.8} distance={6} />
    </group>
  );
}

function AncientRuins() {
  const positions = useMemo(() => [
    [-18, 0, 12], [-22, 0, 18], [-16, 0, 16],
    [-24, 0, 14], [-20, 0, 20]
  ], []);
  
  return (
    <>
      {positions.map((pos, i) => (
        <RuinColumn key={`ruin-${i}`} position={pos as [number, number, number]} index={i} />
      ))}
    </>
  );
}

function RuinColumn({ position, index }: { position: [number, number, number]; index: number }) {
  const height = useMemo(() => 2 + Math.random() * 3, []);
  const isBroken = useMemo(() => Math.random() > 0.5, []);
  
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.5, height, 8]} />
        <meshStandardMaterial color="#555555" roughness={0.9} />
      </mesh>
      {isBroken && (
        <mesh position={[0, height + 0.3, 0]} rotation={[0.3, 0, 0.2]} castShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.8, 8]} />
          <meshStandardMaterial color="#555555" roughness={0.9} />
        </mesh>
      )}
    </group>
  );
}
