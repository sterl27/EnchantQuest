import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export type GamePhase = "ready" | "exploring" | "paused";

export interface Collectible {
  id: string;
  type: "crystal" | "orb" | "rune";
  position: [number, number, number];
  collected: boolean;
}

export interface Secret {
  id: string;
  name: string;
  description: string;
  discovered: boolean;
}

interface ExplorationState {
  phase: GamePhase;
  collectibles: Collectible[];
  secrets: Secret[];
  
  // Actions
  startExploring: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  collectItem: (id: string) => void;
  discoverSecret: (id: string) => void;
  
  // Getters
  getCollectedCount: () => number;
  getDiscoveredCount: () => number;
}

// Initial collectibles scattered around the world
const initialCollectibles: Collectible[] = [
  { id: "crystal1", type: "crystal", position: [5, 0.5, 5], collected: false },
  { id: "crystal2", type: "crystal", position: [-8, 0.5, 3], collected: false },
  { id: "crystal3", type: "crystal", position: [12, 0.5, -6], collected: false },
  { id: "orb1", type: "orb", position: [3, 0.5, -10], collected: false },
  { id: "orb2", type: "orb", position: [-5, 0.5, -8], collected: false },
  { id: "orb3", type: "orb", position: [15, 0.5, 4], collected: false },
  { id: "rune1", type: "rune", position: [-12, 0.5, -5], collected: false },
  { id: "rune2", type: "rune", position: [8, 0.5, 12], collected: false },
  { id: "rune3", type: "rune", position: [-3, 0.5, 15], collected: false },
];

const initialSecrets: Secret[] = [
  { id: "secret1", name: "The Ancient Grove", description: "You discovered a circle of ancient trees", discovered: false },
  { id: "secret2", name: "Crystal Formation", description: "You found a mystical crystal formation", discovered: false },
  { id: "secret3", name: "Hidden Pool", description: "You uncovered a serene magical pool", discovered: false },
];

export const useExploration = create<ExplorationState>()(
  subscribeWithSelector((set, get) => ({
    phase: "ready",
    collectibles: [...initialCollectibles],
    secrets: [...initialSecrets],
    
    startExploring: () => {
      set({ phase: "exploring" });
      console.log("Started exploring the enchanted world!");
    },
    
    pauseGame: () => {
      set((state) => {
        if (state.phase === "exploring") {
          return { phase: "paused" };
        }
        return {};
      });
    },
    
    resumeGame: () => {
      set((state) => {
        if (state.phase === "paused") {
          return { phase: "exploring" };
        }
        return {};
      });
    },
    
    collectItem: (id: string) => {
      set((state) => ({
        collectibles: state.collectibles.map(item =>
          item.id === id ? { ...item, collected: true } : item
        )
      }));
      console.log(`Collected item: ${id}`);
    },
    
    discoverSecret: (id: string) => {
      set((state) => ({
        secrets: state.secrets.map(secret =>
          secret.id === id ? { ...secret, discovered: true } : secret
        )
      }));
      const secret = get().secrets.find(s => s.id === id);
      if (secret) {
        console.log(`Discovered: ${secret.name}`);
      }
    },
    
    getCollectedCount: () => {
      return get().collectibles.filter(item => item.collected).length;
    },
    
    getDiscoveredCount: () => {
      return get().secrets.filter(secret => secret.discovered).length;
    }
  }))
);
