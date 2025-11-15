import { useExploration } from "@/lib/stores/useExploration";
import { useAudio } from "@/lib/stores/useAudio";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Volume2, VolumeX, Play, Sparkles } from "lucide-react";

export function GameUI() {
  const phase = useExploration((state) => state.phase);
  const startExploring = useExploration((state) => state.startExploring);
  const collectibles = useExploration((state) => state.collectibles);
  const secrets = useExploration((state) => state.secrets);
  const isMuted = useAudio((state) => state.isMuted);
  const toggleMute = useAudio((state) => state.toggleMute);
  
  const collectedCount = collectibles.filter(c => c.collected).length;
  const totalCollectibles = collectibles.length;
  const discoveredSecrets = secrets.filter(s => s.discovered);
  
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
            <Button
              onClick={startExploring}
              size="lg"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Exploring
            </Button>
          </div>
        </Card>
      </div>
    );
  }
  
  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      {/* Top bar with stats */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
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
      
      {/* Controls hint */}
      <div className="absolute bottom-4 right-4">
        <Card className="p-3 bg-black/60 border-purple-500/30 backdrop-blur-sm text-sm text-gray-300">
          <div>WASD / Arrows: Move</div>
        </Card>
      </div>
    </div>
  );
}
