import { useQuests } from "@/lib/stores/useQuests";
import { Card } from "@/components/ui/card";
import { CheckCircle2, Circle, Star } from "lucide-react";

export function QuestUI() {
  const activeQuest = useQuests((state) => state.getActiveQuest());
  const completedCount = useQuests((state) => state.getCompletedQuestsCount());
  
  if (!activeQuest) return null;
  
  const allObjectivesComplete = activeQuest.objectives.every(obj => obj.completed);
  
  return (
    <div className="absolute top-20 left-4 max-w-sm">
      <Card className="p-4 bg-gradient-to-br from-purple-900/90 to-blue-900/90 border-purple-400/50 backdrop-blur-sm">
        <div className="space-y-3">
          {/* Quest header */}
          <div className="flex items-start gap-2">
            <Star className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-bold text-white text-lg">{activeQuest.title}</h3>
              <p className="text-sm text-purple-200">{activeQuest.description}</p>
            </div>
          </div>
          
          {/* Objectives */}
          <div className="space-y-2 pl-7">
            {activeQuest.objectives.map((objective) => (
              <div
                key={objective.id}
                className="flex items-start gap-2 text-sm"
              >
                {objective.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-4 h-4 text-gray-400 flex-shrink-0 mt-0.5" />
                )}
                <span className={objective.completed ? "text-green-300 line-through" : "text-white"}>
                  {objective.description}
                  {objective.targetCount && (
                    <span className="ml-2 text-purple-300">
                      ({objective.currentCount}/{objective.targetCount})
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
          
          {/* Rewards */}
          {allObjectivesComplete && activeQuest.rewards && (
            <div className="pt-2 border-t border-purple-400/30">
              <p className="text-sm text-yellow-300">
                ✨ Reward: {activeQuest.rewards}
              </p>
            </div>
          )}
          
          {/* Quests completed counter */}
          {completedCount > 0 && (
            <div className="text-xs text-purple-300 pt-1">
              Quests Completed: {completedCount}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
