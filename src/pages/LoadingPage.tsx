import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Sparkles, Zap } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { loadPuzzleCompleted } from '../utils/puzzleUtils';

const loadingTexts = [
  'AI 正在解析你的人格密码…',
  '正在分析你的拼图行为模式…',
  '正在生成专属人设标签…',
  '正在计算你的隐藏属性…',
  '马上就好，正在润色文案中…',
];

export default function LoadingPage() {
  const navigate = useNavigate();
  const { generateAssessmentResult, isCompleted } = useGameStore();
  const [textIndex, setTextIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isCompleted && !loadPuzzleCompleted()) {
      navigate('/');
      return;
    }

    const textTimer = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingTexts.length);
    }, 800);

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        const increment = Math.random() * 8 + 2;
        return Math.min(prev + increment, 95);
      });
    }, 200);

    const totalDuration = 3500 + Math.random() * 1500;
    const completeTimer = setTimeout(() => {
      generateAssessmentResult();
      setProgress(100);
      setTimeout(() => {
        navigate('/result');
      }, 500);
    }, totalDuration);

    return () => {
      clearInterval(textTimer);
      clearInterval(progressTimer);
      clearTimeout(completeTimer);
    };
  }, [navigate, generateAssessmentResult, isCompleted]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="text-center max-w-sm w-full">
        <div className="relative w-32 h-32 mx-auto mb-8">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-lavender-400 rounded-full animate-pulse opacity-30 blur-xl" />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 bg-white rounded-full shadow-xl flex items-center justify-center animate-float">
              <Brain className="w-12 h-12 text-primary-500" />
            </div>
          </div>

          <div className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-br from-yellow-300 to-amber-400 rounded-full flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '0.2s' }}>
            <Sparkles className="w-5 h-5 text-white" />
          </div>

          <div className="absolute -bottom-1 -left-3 w-8 h-8 bg-gradient-to-br from-mint-400 to-mint-500 rounded-full flex items-center justify-center shadow-lg animate-bounce" style={{ animationDelay: '0.5s' }}>
            <Zap className="w-4 h-4 text-white" />
          </div>
        </div>

        <h2 className="text-2xl font-bold gradient-text font-display mb-3">
          AI 人设解析中
        </h2>
        <p className="text-gray-500 mb-8 h-6 transition-all duration-300">
          {loadingTexts[textIndex]}
        </p>

        <div className="w-full max-w-xs mx-auto">
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary-400 to-lavender-400 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-gray-400 mt-2 text-right">
            {Math.round(progress)}%
          </p>
        </div>

        <div className="mt-12 flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 bg-primary-400 rounded-full animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>

        <p className="mt-6 text-xs text-gray-400">
          基于你的拼图表现生成专属人设报告
        </p>
      </div>
    </div>
  );
}
