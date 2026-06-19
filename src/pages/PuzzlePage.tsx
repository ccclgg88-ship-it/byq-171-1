import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Trophy, PartyPopper } from 'lucide-react';
import PuzzleBoard from '../components/PuzzleBoard';
import TagUnlockPanel from '../components/TagUnlockPanel';
import GameStatsPanel from '../components/GameStatsPanel';
import { useGameStore } from '../store/gameStore';
import { loadAvatarImage, loadPuzzleCompleted } from '../utils/puzzleUtils';

export default function PuzzlePage() {
  const navigate = useNavigate();
  const { avatarImage, initPuzzle, isCompleted, moves, bestScore, unlockedTags } = useGameStore();
  const [showSuccess, setShowSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedAvatar = loadAvatarImage();
    const savedCompleted = loadPuzzleCompleted();

    if (savedAvatar) {
      initPuzzle(savedAvatar).then(() => {
        setIsLoading(false);
        if (savedCompleted) {
          navigate('/result');
        }
      });
    } else {
      navigate('/');
    }
  }, [navigate, initPuzzle]);

  useEffect(() => {
    if (isCompleted) {
      setTimeout(() => setShowSuccess(true), 500);
    }
  }, [isCompleted]);

  if (isLoading || !avatarImage) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-lg">
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/"
            className="flex items-center gap-2 text-gray-600 hover:text-primary-500 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">返回</span>
          </Link>
          <h1 className="text-xl font-bold gradient-text font-display">拼图挑战</h1>
          <div className="w-16" />
        </div>

        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start justify-center">
          <div className="flex-shrink-0">
            <PuzzleBoard size={280} />
          </div>

          <div className="w-full md:w-64 space-y-4">
            <GameStatsPanel />
            <TagUnlockPanel />
          </div>
        </div>

        {!isCompleted && (
          <p className="text-center text-gray-500 text-sm mt-6">
            👆 点击选中拼图块，再点击另一块进行交换
          </p>
        )}
      </div>

      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl animate-pop-in text-center">
            <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-yellow-300 to-amber-500 rounded-full flex items-center justify-center shadow-lg">
              <Trophy className="w-10 h-10 text-white" />
            </div>

            <h2 className="text-2xl font-bold gradient-text font-display mb-2">
              拼图完成！
            </h2>
            <p className="text-gray-500 mb-6">
              太棒了！你用了 <span className="font-bold text-primary-500">{moves}</span> 步完成拼图
              {bestScore === moves && (
                <span className="block text-amber-500 text-sm mt-1">
                  🎉 新纪录！
                </span>
              )}
            </p>

            <div className="flex flex-wrap justify-center gap-2 mb-6">
              {unlockedTags.map((tag, i) => (
                <span
                  key={i}
                  className="px-3 py-1.5 bg-gradient-to-r from-primary-400 to-lavender-400 text-white text-sm rounded-full font-medium tag-unlock"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  {tag.emoji} {tag.text}
                </span>
              ))}
            </div>

            <button
              onClick={() => navigate('/result')}
              className="w-full py-4 px-6 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary-500/30 btn-bounce flex items-center justify-center gap-2"
            >
              <PartyPopper className="w-5 h-5" />
              <span>进入测评</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
