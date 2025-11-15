import { useExploration } from "@/lib/stores/useExploration";
import { useAudio } from "@/lib/stores/useAudio";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Volume2, VolumeX, Play, Sparkles, Save, Upload } from "lucide-react";
import { QuestUI } from "./QuestUI";
import { saveGame, loadGame, hasSaveData } from "@/lib/stores/useSaveLoad";
import { useState } from "react";

export function GameUI() {
  const phase = useExploration((state) => state.phase);
  const startExploring = useExploration((state) => state.startExploring);
  const collectibles = useExploration((state) => state.collectibles);
  const secrets = useExploration((state) => state.secrets);
  const isMuted = useAudio((state) => state.isMuted);
  const toggleMute = useAudio((state) => state.toggleMute);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  
  const collectedCount = collectibles.filter(c => c.collected).length;
  const totalCollectibles = collectibles.length;
  const discoveredSecrets = secrets.filter(s => s.discovered);
  
  const handleSave = () => {
    const success = saveGame();
    setSaveMessage(success ? "Game saved!" : "Save failed");
    setTimeout(() => setSaveMessage(null), 2000);
  };
  
  const handleLoad = () => {
    const success = loadGame();
    setSaveMessage(success ? "Game loaded!" : "No save found");
    setTimeout(() => setSaveMessage(null), 2000);
  };
  
  if (phase === "ready") {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-b from-purple-900/90 to-blue-900/90 z-10">
        <Card className="p-8 max-w-md bg-black/60 border-purple-500/50 backdrop-blur-sm">
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <Sparkles className="w-16 h-16 text-purple-400" />
            </div>
            <h1 className="text-4xl font-bold text-white">
              Enchanted Realm
            </h1>
            <p className="text-gray-300 text-lg">
              Explore a magical world filled with hidden secrets and ancient collectibles
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <p>🎮 Use WASD or Arrow Keys to move</p>
              <p>✨ Walk near items to collect them</p>
              <p>🔍 Discover {secrets.length} hidden secrets</p>
            </div>
            <div className="space-y-2">
              <Button
                onClick={startExploring}
                size="lg"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white"
              >
                <Play className="w-5 h-5 mr-2" />
                Start New Game
              </Button>
              
              {hasSaveData() && (
                <Button
                  onClick={() => {
                    loadGame();
                    startExploring();
                  }}
                  size="lg"
                  variant="outline"
                  className="w-full border-purple-500 text-purple-300 hover:bg-purple-900/50"
                >
                  <Upload className="w-5 h-5 mr-2" />
                  Continue
                </Button>
              )}
            </div>
          </div>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {/* Quest UI */}
      <QuestUI />
      
      {/* Top bar with stats */}
      <div className="absolute top-4 right-4 flex justify-end items-start">
        <div className="flex gap-2">
          <Card className="p-4 bg-black/70 border-purple-500/30 backdrop-blur-sm pointer-events-auto">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                <span className="font-bold">Collectibles:</span>
                <span className="text-cyan-400">{collectedCount} / {totalCollectibles}</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span className="font-bold">Secrets:</span>
                <span className="text-purple-400">{discoveredSecrets.length} / {secrets.length}</span>
              </div>
            </div>
          </Card>
          
          <Button
            onClick={handleSave}
            variant="outline"
            size="icon"
            className="bg-black/70 border-purple-500/30 backdrop-blur-sm pointer-events-auto hover:bg-black/80"
            title="Save Game"
          >
            <Save className="w-5 h-5 text-white" />
          </Button>
          
          <Button
            onClick={toggleMute}
            variant="outline"
            size="icon"
            className="bg-black/70 border-purple-500/30 backdrop-blur-sm pointer-events-auto hover:bg-black/80"
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5 text-white" />
            ) : (
              <Volume2 className="w-5 h-5 text-white" />
            )}
          </Button>
        </div>
      </div>
      
      {/* Discovered secrets notifications */}
      {discoveredSecrets.length > 0 && (
        <div className="absolute bottom-4 left-4 space-y-2 max-w-md">
          {discoveredSecrets.slice(-3).map((secret) => (
            <Card
              key={secret.id}
              className="p-3 bg-purple-900/80 border-purple-400/50 backdrop-blur-sm pointer-events-auto"
            >
              <div className="text-white">
                <div className="font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  {secret.name}
                </div>
                <div className="text-sm text-purple-200">{secret.description}</div>
              </div>
            </Card>
          ))}
        </div>
      )}
      
      {/* Save message */}
      {saveMessage && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <Card className="p-4 bg-green-900/90 border-green-400/50 backdrop-blur-sm">
            <div className="text-white font-bold">{saveMessage}</div>
          </Card>
        </div>
      )}
      
      {/* Controls hint */}
      <div className="absolute bottom-4 right-4">
        <Card className="p-3 bg-black/60 border-purple-500/30 backdrop-blur-sm text-sm text-gray-300">
          <div>WASD / Arrows: Move</div>
        </Card>
      </div>
    </div>
  );
}
