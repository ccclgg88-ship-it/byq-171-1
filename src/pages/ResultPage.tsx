import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Star,
  Clock,
  Footprints,
  Zap,
  Share2,
  RotateCcw,
  Sparkles,
  Quote,
} from 'lucide-react';
import SharePoster from '../components/SharePoster';
import { useGameStore } from '../store/gameStore';
import {
  loadAvatarImage,
  loadUnlockedTags,
  loadPuzzleCompleted,
  loadBestScore,
  loadNickname,
  formatTime,
} from '../utils/puzzleUtils';

export default function ResultPage() {
  const navigate = useNavigate();
  const {
    avatarImage,
    assessmentResult,
    moves,
    elapsedTime,
    difficulty,
    nickname,
    unlockedTags,
    bestScore,
    generateAssessmentResult,
    clearPuzzleProgress,
  } = useGameStore();

  const [localAvatar, setLocalAvatar] = useState<string | null>(null);
  const [localNickname, setLocalNickname] = useState('');
  const [localTags, setLocalTags] = useState(unlockedTags);
  const [showPoster, setShowPoster] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedAvatar = loadAvatarImage();
    const savedTags = loadUnlockedTags();
    const savedCompleted = loadPuzzleCompleted();
    const savedNickname = loadNickname();
    const savedBest = loadBestScore();

    if (!savedCompleted && !assessmentResult) {
      navigate('/puzzle');
      return;
    }

    setLocalAvatar(savedAvatar || avatarImage);
    setLocalNickname(savedNickname || nickname);
    if (savedTags.length > 0 && unlockedTags.length === 0) {
      setLocalTags(savedTags);
    }

    if (!assessmentResult && savedCompleted) {
      generateAssessmentResult();
    }

    setTimeout(() => setIsLoaded(true), 100);
  }, [navigate, avatarImage, assessmentResult, unlockedTags, nickname, generateAssessmentResult]);

  const handleRetry = () => {
    clearPuzzleProgress();
    navigate('/');
  };

  const result = assessmentResult;
  const displayTags = result ? result.descriptions.map(d => d.tag) : localTags;
  const stars = result?.puzzleSummary.stars || 3;
  const displayMoves = result?.puzzleSummary.moves || moves;
  const displayTime = result?.puzzleSummary.timeSeconds || elapsedTime;
  const displayDifficulty = result?.puzzleSummary.difficulty || difficulty;

  if (!result && !isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen py-6 px-4">
      <div className="max-w-md mx-auto">
        <Link
          to="/puzzle"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-500 transition-colors mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">返回</span>
        </Link>

        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary-100 to-lavender-100 rounded-full text-primary-600 text-sm font-medium mb-4">
            <Sparkles className="w-4 h-4" />
            <span>AI 人设报告生成完毕</span>
          </div>
        </div>

        <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 shadow-xl mb-5">
          <div className="text-center mb-6">
            {localAvatar && (
              <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden shadow-lg ring-4 ring-white glow-effect">
                <img
                  src={localAvatar}
                  alt="头像"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <p className="text-gray-600 font-medium mb-2">{localNickname || '神秘玩家'}</p>
            {result && (
              <h1 className="text-3xl font-bold gradient-text font-display">
                {result.mainTitleEmoji} {result.mainTitle}
              </h1>
            )}
          </div>

          <div className="grid grid-cols-4 gap-2 mb-6">
            <div className="text-center p-3 bg-cream-50 rounded-2xl">
              <Footprints className="w-4 h-4 text-primary-500 mx-auto mb-1" />
              <p className="text-lg font-bold text-gray-800">{displayMoves}</p>
              <p className="text-xs text-gray-500">步数</p>
            </div>
            <div className="text-center p-3 bg-cream-50 rounded-2xl">
              <Clock className="w-4 h-4 text-mint-500 mx-auto mb-1" />
              <p className="text-lg font-bold text-gray-800">{formatTime(displayTime)}</p>
              <p className="text-xs text-gray-500">用时</p>
            </div>
            <div className="text-center p-3 bg-cream-50 rounded-2xl">
              <Star className="w-4 h-4 text-amber-500 mx-auto mb-1" />
              <p className="text-lg font-bold text-gray-800">
                <span className="text-amber-400">{'★'.repeat(stars)}</span>
                <span className="text-gray-300">{'★'.repeat(5 - stars)}</span>
              </p>
              <p className="text-xs text-gray-500">评分</p>
            </div>
            <div className="text-center p-3 bg-cream-50 rounded-2xl">
              <Zap className="w-4 h-4 text-lavender-500 mx-auto mb-1" />
              <p className="text-lg font-bold text-gray-800">{displayDifficulty}</p>
              <p className="text-xs text-gray-500">难度</p>
            </div>
          </div>

          {bestScore > 0 && (
            <p className="text-center text-sm text-gray-500 mb-4">
              历史最佳：<span className="font-bold text-primary-500">{bestScore} 步</span>
            </p>
          )}
        </div>

        {result && (
          <div className="bg-white/60 backdrop-blur-sm rounded-3xl p-6 shadow-xl mb-5">
            <h2 className="text-lg font-bold text-gray-800 font-display mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary-500" />
              <span>人设标签解读</span>
            </h2>

            <div className="space-y-4">
              {result.descriptions.map((desc, i) => (
                <div
                  key={i}
                  className="p-4 bg-gradient-to-r from-cream-50 to-white rounded-2xl border border-cream-100"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{desc.tag.emoji}</span>
                    <span className="font-bold text-primary-600">{desc.tag.text}</span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed pl-7">
                    {desc.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {result && (
          <div className="bg-gradient-to-br from-primary-500 to-lavender-500 rounded-3xl p-6 shadow-xl mb-5 text-white">
            <div className="flex items-start gap-3">
              <Quote className="w-6 h-6 opacity-50 flex-shrink-0" />
              <div>
                <p className="text-sm opacity-80 mb-1">今日运势</p>
                <p className="text-lg font-medium leading-relaxed">
                  {result.fortuneEmoji} {result.fortune}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <button
            onClick={() => setShowPoster(true)}
            className="w-full py-4 px-6 bg-gradient-to-r from-lavender-400 to-lavender-500 text-white rounded-2xl font-bold text-lg shadow-lg shadow-lavender-400/30 btn-bounce flex items-center justify-center gap-2"
          >
            <Share2 className="w-5 h-5" />
            <span>生成分享海报</span>
          </button>

          <button
            onClick={handleRetry}
            className="w-full py-4 px-6 bg-white text-gray-700 rounded-2xl font-bold text-lg shadow-md border-2 border-gray-100 btn-bounce flex items-center justify-center gap-2 hover:border-primary-200"
          >
            <RotateCcw className="w-5 h-5" />
            <span>再挑战一次</span>
          </button>
        </div>

        <p className="text-center text-gray-400 text-xs mt-6">
          再挑战将清空当前拼图进度，但会保留你的昵称和历史纪录
        </p>
      </div>

      {result && localAvatar && (
        <SharePoster
          isOpen={showPoster}
          onClose={() => setShowPoster(false)}
          avatarSrc={localAvatar}
          nickname={localNickname || '神秘玩家'}
          mainTitle={result.mainTitle}
          mainTitleEmoji={result.mainTitleEmoji}
          tags={displayTags}
          moves={displayMoves}
          stars={stars}
          difficulty={displayDifficulty}
        />
      )}
    </div>
  );
}
