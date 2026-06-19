import { useGameStore } from '../store/gameStore';
import { Lock, Sparkles } from 'lucide-react';

export default function TagUnlockPanel() {
  const { unlockedTags, allTags, isCompleted } = useGameStore();

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-primary-500" />
        <h3 className="font-bold text-gray-800 font-display text-lg">人设标签预告</h3>
        <span className="ml-auto text-sm text-gray-500 font-medium">
          {unlockedTags.length} / {allTags.length}
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {allTags.map((_tag, index) => {
          const isUnlocked = index < unlockedTags.length;
          const unlockedTag = unlockedTags[index];

          return (
            <div
              key={index}
              className={`relative px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${
                isUnlocked
                  ? 'bg-gradient-to-r from-primary-400 to-lavender-400 text-white shadow-md tag-unlock'
                  : 'bg-gray-200 text-gray-400'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {isUnlocked ? (
                <span className="flex items-center gap-1">
                  <span>{unlockedTag.emoji}</span>
                  <span>{unlockedTag.text}</span>
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  <span>待解锁</span>
                </span>
              )}

              {isUnlocked && isCompleted && index === allTags.length - 1 && (
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-mint-400 rounded-full animate-pulse" />
              )}
            </div>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-gray-500 text-center">
        每拼对 2 块拼图，解锁一个神秘标签 ✨
      </p>
    </div>
  );
}
