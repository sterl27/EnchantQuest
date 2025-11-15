import { Suspense } from "react";
import { KeyboardControls } from "@react-three/drei";
import { useExploration } from "./lib/stores/useExploration";
import { Game } from "./components/Game";
import { GameUI } from "./components/GameUI";
import { SoundManager } from "./components/SoundManager";
import "@fontsource/inter";

enum Controls {
  forward = "forward",
  back = "back",
  left = "left",
  right = "right",
}

const keyMap = [
  { name: Controls.forward, keys: ["KeyW", "ArrowUp"] },
  { name: Controls.back, keys: ["KeyS", "ArrowDown"] },
  { name: Controls.left, keys: ["KeyA", "ArrowLeft"] },
  { name: Controls.right, keys: ["KeyD", "ArrowRight"] },
];

function App() {
  const phase = useExploration((state) => state.phase);
  
  return (
    <KeyboardControls map={keyMap}>
      <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
        <GameUI />
        
        {phase !== "ready" && (
          <Suspense fallback={null}>
            <Game />
          </Suspense>
        )}
        
        <SoundManager />
      </div>
    </KeyboardControls>
  );
}

export default App;
