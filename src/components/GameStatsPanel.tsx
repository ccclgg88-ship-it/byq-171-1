import { useGameStore } from '../store/gameStore';
import { Footprints, Crown, Eye, RotateCcw } from 'lucide-react';

export default function GameStatsPanel() {
  const { moves, bestScore, canPeek, hasPeeked, isPeeking, usePeek, resetGame, isCompleted } =
    useGameStore();

  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-5 shadow-lg">
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl p-4 text-center">
          <div className="flex items-center justify-center gap-1.5 text-primary-600 mb-1">
            <Footprints className="w-4 h-4" />
            <span className="text-sm font-medium">当前步数</span>
          </div>
          <p className="text-3xl font-bold text-primary-700 font-display">{moves}</p>
        </div>

        <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-4 text-center">
          <div className="flex items-center justify-center gap-1.5 text-amber-600 mb-1">
            <Crown className="w-4 h-4" />
            <span className="text-sm font-medium">最佳纪录</span>
          </div>
          <p className="text-3xl font-bold text-amber-700 font-display">
            {bestScore > 0 ? bestScore : '-'}
          </p>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={usePeek}
          disabled={!canPeek || isPeeking || isCompleted}
          className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium transition-all btn-bounce ${
            canPeek && !hasPeeked && !isCompleted
              ? 'bg-gradient-to-r from-lavender-400 to-lavender-500 text-white shadow-lg shadow-lavender-400/30 hover:shadow-lavender-400/50 animate-pulse-glow'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          <Eye className="w-4 h-4" />
          <span className="text-sm">
            {isPeeking
              ? '偷看中...'
              : hasPeeked
              ? '已使用'
              : canPeek
              ? '偷看原图'
              : `还差 ${50 - (moves > 50 ? 0 : 50 - moves)} 步`}
          </span>
        </button>

        <button
          onClick={resetGame}
          disabled={isCompleted}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-medium bg-white border-2 border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all btn-bounce"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="text-sm">重置</span>
        </button>
      </div>

      {moves >= 40 && moves < 50 && !hasPeeked && (
        <p className="mt-3 text-xs text-center text-lavender-500 font-medium">
          💡 再走 {50 - moves} 步即可解锁「偷看原图」道具
        </p>
      )}

      {canPeek && !hasPeeked && !isCompleted && (
        <p className="mt-3 text-xs text-center text-primary-500 font-medium animate-pulse">
          🎁 道具已解锁！点击可短暂查看原图
        </p>
      )}
    </div>
  );
}
