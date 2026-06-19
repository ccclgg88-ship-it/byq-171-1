import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Zap } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { loadAvatarImage, loadUnlockedTags, loadPuzzleCompleted, loadBestScore } from '../utils/puzzleUtils';
import { FUN_TAGS } from '../types';

export default function ResultPage() {
  const navigate = useNavigate();
  const { avatarImage, unlockedTags, bestScore } = useGameStore();
  const [localAvatar, setLocalAvatar] = useState<string | null>(null);
  const [localTags, setLocalTags] = useState<string[]>([]);
  const [localBest, setLocalBest] = useState(0);

  useEffect(() => {
    const savedAvatar = loadAvatarImage();
    const savedTags = loadUnlockedTags();
    const savedCompleted = loadPuzzleCompleted();
    const savedBest = loadBestScore();

    if (!savedCompleted) {
      navigate('/puzzle');
      return;
    }

    setLocalAvatar(savedAvatar || avatarImage);
    setLocalTags(savedTags.length > 0 ? savedTags : unlockedTags.map(t => t.text + t.emoji));
    setLocalBest(savedBest || bestScore);
  }, [navigate, avatarImage, unlockedTags, bestScore]);

  const handleStartAssessment = () => {
    alert('🎉 即将进入 AI 人设测评页面！\n\n（这是一个占位功能，实际项目中会跳转到测评页面）');
  };

  const parsedTags = localTags.map(tagStr => {
    const match = tagStr.match(/^(.*?)([\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}])$/u);
    if (match) {
      return { text: match[1], emoji: match[2] };
    }
    const fallback = FUN_TAGS.find(t => tagStr.includes(t.text));
    return fallback || { text: tagStr, emoji: '✨' };
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Link
          to="/puzzle"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-500 transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">返回拼图</span>
        </Link>

        <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 shadow-xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-100 to-lavender-100 rounded-full text-primary-600 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>拼图挑战完成</span>
          </div>

          <h1 className="text-3xl font-bold gradient-text font-display mb-6">
            恭喜解锁全部标签！
          </h1>

          {localAvatar && (
            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden shadow-xl ring-4 ring-white glow-effect">
              <img
                src={localAvatar}
                alt="你的头像"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="mb-6">
            <p className="text-gray-500 text-sm mb-3">你的人设标签预告</p>
            <div className="flex flex-wrap justify-center gap-2">
              {parsedTags.map((tag, i) => (
                <span
                  key={i}
                  className="px-4 py-2 bg-gradient-to-r from-primary-400 to-lavender-400 text-white rounded-full font-medium text-sm shadow-md tag-unlock"
                  style={{ animationDelay: `${i * 0.15}s` }}
                >
                  {tag.emoji} {tag.text}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-cream-50 rounded-2xl p-4 mb-6">
            <p className="text-gray-500 text-sm">
              最佳成绩：
              <span className="font-bold text-primary-600 text-lg ml-1">
                {localBest} 步
              </span>
            </p>
          </div>

          <button
            onClick={handleStartAssessment}
            className="w-full py-4 px-6 bg-gradient-to-r from-primary-500 to-lavender-500 text-white rounded-2xl font-bold text-lg shadow-lg shadow-primary-500/30 btn-bounce flex items-center justify-center gap-2 animate-pulse-glow"
          >
            <Zap className="w-5 h-5" />
            <span>开始 AI 人设测评</span>
          </button>

          <p className="mt-4 text-xs text-gray-400">
            拼图结果已保存，随时可以返回重新挑战 💪
          </p>
        </div>
      </div>
    </div>
  );
}
