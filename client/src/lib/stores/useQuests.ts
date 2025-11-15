import { create } from "zustand";
import { subscribeWithSelector } from "zustand/middleware";

export interface Quest {
  id: string;
  title: string;
  description: string;
  objectives: QuestObjective[];
  status: "locked" | "active" | "completed";
  rewards?: string;
}

export interface QuestObjective {
  id: string;
  description: string;
  type: "collect" | "discover" | "visit";
  targetId?: string;
  targetCount?: number;
  currentCount: number;
  completed: boolean;
}

interface QuestsState {
  quests: Quest[];
  activeQuestId: string | null;
  
  // Actions
  startQuest: (questId: string) => void;
  completeObjective: (questId: string, objectiveId: string) => void;
  incrementObjective: (questId: string, objectiveId: string) => void;
  checkQuestCompletion: (questId: string) => void;
  
  // Getters
  getActiveQuest: () => Quest | null;
  getCompletedQuestsCount: () => number;
}

const initialQuests: Quest[] = [
  {
    id: "quest1",
    title: "Welcome to the Enchanted Realm",
    description: "Begin your journey by collecting magical crystals",
    status: "active",
    objectives: [
      {
        id: "obj1",
        description: "Collect 3 Crystals",
        type: "collect",
        targetId: "crystal",
        targetCount: 3,
        currentCount: 0,
        completed: false
      }
    ],
    rewards: "Unlock the Forest Path"
  },
  {
    id: "quest2",
    title: "The Ancient Mystery",
    description: "Discover the hidden secrets of the ancient world",
    status: "locked",
    objectives: [
      {
        id: "obj2",
        description: "Discover 2 Hidden Secrets",
        type: "discover",
        targetCount: 2,
        currentCount: 0,
        completed: false
      }
    ],
    rewards: "Unlock Crystal Caves"
  },
  {
    id: "quest3",
    title: "Master Collector",
    description: "Gather all the magical orbs and runes",
    status: "locked",
    objectives: [
      {
        id: "obj3a",
        description: "Collect 3 Orbs",
        type: "collect",
        targetId: "orb",
        targetCount: 3,
        currentCount: 0,
        completed: false
      },
      {
        id: "obj3b",
        description: "Collect 3 Runes",
        type: "collect",
        targetId: "rune",
        targetCount: 3,
        currentCount: 0,
        completed: false
      }
    ],
    rewards: "Complete the Ancient Ritual"
  }
];

export const useQuests = create<QuestsState>()(
  subscribeWithSelector((set, get) => ({
    quests: [...initialQuests],
    activeQuestId: "quest1",
    
    startQuest: (questId: string) => {
      set((state) => ({
        quests: state.quests.map(q =>
          q.id === questId ? { ...q, status: "active" as const } : q
        ),
        activeQuestId: questId
      }));
    },
    
    completeObjective: (questId: string, objectiveId: string) => {
      set((state) => ({
        quests: state.quests.map(q =>
          q.id === questId
            ? {
                ...q,
                objectives: q.objectives.map(obj =>
                  obj.id === objectiveId
                    ? { ...obj, completed: true }
                    : obj
                )
              }
            : q
        )
      }));
      get().checkQuestCompletion(questId);
    },
    
    incrementObjective: (questId: string, objectiveId: string) => {
      set((state) => ({
        quests: state.quests.map(q =>
          q.id === questId
            ? {
                ...q,
                objectives: q.objectives.map(obj => {
                  if (obj.id === objectiveId) {
                    const newCount = obj.currentCount + 1;
                    const completed = obj.targetCount ? newCount >= obj.targetCount : false;
                    return { ...obj, currentCount: newCount, completed };
                  }
                  return obj;
                })
              }
            : q
        )
      }));
      get().checkQuestCompletion(questId);
    },
    
    checkQuestCompletion: (questId: string) => {
      const quest = get().quests.find(q => q.id === questId);
      if (!quest) return;
      
      const allObjectivesComplete = quest.objectives.every(obj => obj.completed);
      
      if (allObjectivesComplete && quest.status === "active") {
        set((state) => ({
          quests: state.quests.map((q, idx) => {
            if (q.id === questId) {
              return { ...q, status: "completed" as const };
            }
            // Unlock next quest
            if (state.quests[idx - 1]?.id === questId && q.status === "locked") {
              return { ...q, status: "active" as const };
            }
            return q;
          })
        }));
        console.log(`Quest completed: ${quest.title}`);
      }
    },
    
    getActiveQuest: () => {
      const state = get();
      return state.quests.find(q => q.id === state.activeQuestId) || null;
    },
    
    getCompletedQuestsCount: () => {
      return get().quests.filter(q => q.status === "completed").length;
    }
  }))
);
