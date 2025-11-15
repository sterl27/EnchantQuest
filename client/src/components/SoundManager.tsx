import { useEffect } from "react";
import { useAudio } from "@/lib/stores/useAudio";
import { useExploration } from "@/lib/stores/useExploration";

export function SoundManager() {
  const setBackgroundMusic = useAudio((state) => state.setBackgroundMusic);
  const setHitSound = useAudio((state) => state.setHitSound);
  const setSuccessSound = useAudio((state) => state.setSuccessSound);
  const isMuted = useAudio((state) => state.isMuted);
  const phase = useExploration((state) => state.phase);
  
  useEffect(() => {
    // Initialize audio elements
    const bgMusic = new Audio("/sounds/background.mp3");
    bgMusic.loop = true;
    bgMusic.volume = 0.3;
    
    const hitSnd = new Audio("/sounds/hit.mp3");
    const successSnd = new Audio("/sounds/success.mp3");
    
    setBackgroundMusic(bgMusic);
    setHitSound(hitSnd);
    setSuccessSound(successSnd);
    
    return () => {
      bgMusic.pause();
    };
  }, [setBackgroundMusic, setHitSound, setSuccessSound]);
  
  useEffect(() => {
    const bgMusic = useAudio.getState().backgroundMusic;
    if (!bgMusic) return;
    
    if (phase === "exploring") {
      if (!isMuted) {
        bgMusic.play().catch(err => console.log("Background music prevented:", err));
      } else {
        bgMusic.pause();
      }
    } else {
      bgMusic.pause();
    }
  }, [phase, isMuted]);
  
  return null;
}
