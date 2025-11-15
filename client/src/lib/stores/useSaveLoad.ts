import { useExploration } from "./useExploration";
import { useQuests } from "./useQuests";
import { getLocalStorage, setLocalStorage } from "../utils";

const SAVE_KEY = "enchanted_realm_save";

export interface SaveData {
  timestamp: number;
  exploration: {
    collectibles: Array<{id: string; collected: boolean}>;
    secrets: Array<{id: string; discovered: boolean}>;
  };
  quests: {
    questsState: Array<{
      id: string;
      status: "locked" | "active" | "completed";
      objectives: Array<{id: string; currentCount: number; completed: boolean}>;
    }>;
    activeQuestId: string | null;
  };
}

export function saveGame(): boolean {
  try {
    const explorationState = useExploration.getState();
    const questsState = useQuests.getState();
    
    const saveData: SaveData = {
      timestamp: Date.now(),
      exploration: {
        collectibles: explorationState.collectibles.map(c => ({
          id: c.id,
          collected: c.collected
        })),
        secrets: explorationState.secrets.map(s => ({
          id: s.id,
          discovered: s.discovered
        }))
      },
      quests: {
        questsState: questsState.quests.map(q => ({
          id: q.id,
          status: q.status,
          objectives: q.objectives.map(obj => ({
            id: obj.id,
            currentCount: obj.currentCount,
            completed: obj.completed
          }))
        })),
        activeQuestId: questsState.activeQuestId
      }
    };
    
    setLocalStorage(SAVE_KEY, saveData);
    console.log("Game saved successfully");
    return true;
  } catch (error) {
    console.error("Failed to save game:", error);
    return false;
  }
}

export function loadGame(): boolean {
  try {
    const saveData: SaveData | null = getLocalStorage(SAVE_KEY);
    
    if (!saveData) {
      console.log("No save data found");
      return false;
    }
    
    // Restore exploration state
    const explorationState = useExploration.getState();
    explorationState.collectibles.forEach(collectible => {
      const saved = saveData.exploration.collectibles.find(c => c.id === collectible.id);
      if (saved && saved.collected) {
        explorationState.collectItem(collectible.id);
      }
    });
    
    explorationState.secrets.forEach(secret => {
      const saved = saveData.exploration.secrets.find(s => s.id === secret.id);
      if (saved && saved.discovered) {
        explorationState.discoverSecret(secret.id);
      }
    });
    
    // Restore quest state
    const questsState = useQuests.getState();
    questsState.quests.forEach(quest => {
      const savedQuest = saveData.quests.questsState.find(q => q.id === quest.id);
      if (savedQuest) {
        // Update quest status
        if (savedQuest.status === "active" && quest.status === "locked") {
          questsState.startQuest(quest.id);
        }
        
        // Update objectives
        quest.objectives.forEach(obj => {
          const savedObj = savedQuest.objectives.find(o => o.id === obj.id);
          if (savedObj) {
            // Increment objective to match saved count
            const diff = savedObj.currentCount - obj.currentCount;
            for (let i = 0; i < diff; i++) {
              questsState.incrementObjective(quest.id, obj.id);
            }
          }
        });
      }
    });
    
    console.log("Game loaded successfully");
    return true;
  } catch (error) {
    console.error("Failed to load game:", error);
    return false;
  }
}

export function hasSaveData(): boolean {
  const saveData: SaveData | null = getLocalStorage(SAVE_KEY);
  return saveData !== null;
}

export function deleteSave(): void {
  window.localStorage.removeItem(SAVE_KEY);
  console.log("Save data deleted");
}
