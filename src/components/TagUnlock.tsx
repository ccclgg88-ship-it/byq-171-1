import { useGameStore } from '../store/gameStore';
import { Lock, Sparkles } from 'lucide-react';

export function TagUnlock() {
  const { allTags, unlockedTags, correctCount } = useGameStore();

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex items-center justify-center gap-2 mb-4">
        <Sparkles className="text-primary-500" size={20} />
        <h3 className="text-lg font-bold text-gray-700 font-display">
          人设标签预告
        </h3>
        <Sparkles className="text-primary-500" size={20} />
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {allTags.map((tag, index) => {
          const isUnlocked = index < unlockedTags.length;

          return (
            <div
              key={index}
              className={`
                px-4 py-2 rounded-full text-sm font-medium
                transition-all duration-500
                ${isUnlocked
                  ? 'bg-gradient-to-r from-primary-400 to-primary-500 text-white shadow-lg tag-unlock'
                  : 'bg-gray-200 text-gray-400'
                }
              `}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {isUnlocked ? (
                <span className="flex items-center gap-1.5">
                  <span className="text-lg">{tag.emoji}</span>
                  <span>{tag.text}</span>
                </span>
              ) : (
                <span className="flex items-center gap-1.5">
                  <Lock size={14} />
                  <span>???</span>
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 text-center text-sm text-gray-500">
        已拼对 <span className="font-bold text-primary-500">{correctCount}</span> / 9 块
        <span className="mx-2">·</span>
        已解锁 <span className="font-bold text-mint-500">{unlockedTags.length}</span> / {allTags.length} 个标签
      </div>

      <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden max-w-xs mx-auto">
        <div
          className="h-full bg-gradient-to-r from-primary-400 to-mint-400 rounded-full transition-all duration-500"
          style={{ width: `${(unlockedTags.length / allTags.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
