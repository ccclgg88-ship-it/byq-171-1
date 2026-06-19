import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, User } from 'lucide-react';
import AvatarUpload from '../components/AvatarUpload';
import { useGameStore } from '../store/gameStore';

export default function UploadPage() {
  const navigate = useNavigate();
  const { setAvatar, avatarImage, nickname, setNickname, clearPuzzleProgress } = useGameStore();
  const [image, setImage] = useState<string | null>(avatarImage);
  const [nameInput, setNameInput] = useState(nickname);
  const [nameError, setNameError] = useState('');

  useEffect(() => {
    clearPuzzleProgress();
  }, [clearPuzzleProgress]);

  const handleUpload = (src: string) => {
    setImage(src);
    setAvatar(src);
  };

  const validateName = (name: string): boolean => {
    if (name.length < 2) {
      setNameError('昵称至少需要 2 个字符');
      return false;
    }
    if (name.length > 12) {
      setNameError('昵称不能超过 12 个字符');
      return false;
    }
    setNameError('');
    return true;
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNameInput(value);
    if (value) {
      validateName(value);
    } else {
      setNameError('');
    }
  };

  const canStart = image && nameInput.length >= 2 && nameInput.length <= 12;

  const handleStart = () => {
    if (!canStart) return;
    
    setNickname(nameInput);
    navigate('/puzzle');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-primary-600 text-sm font-medium mb-4 shadow-sm">
            <Sparkles className="w-4 h-4" />
            <span>AI 人设测评前置挑战</span>
          </div>
          <h1 className="text-4xl font-bold gradient-text font-display mb-3">
            头像拼图解锁
          </h1>
          <p className="text-gray-600 leading-relaxed">
            上传你的头像，拼回原图解锁趣味人设标签，
            <br />
            全部完成即可进入 AI 测评 ✨
          </p>
        </div>

        <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-6 shadow-xl">
          <AvatarUpload onUpload={handleUpload} currentImage={image} />

          <div className="mt-5">
            <label className="flex items-center gap-2 text-gray-700 font-medium text-sm mb-2">
              <User className="w-4 h-4 text-primary-500" />
              <span>你的昵称</span>
              <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={nameInput}
                onChange={handleNameChange}
                placeholder="请输入 2-12 个字符的昵称"
                maxLength={12}
                className={`w-full px-4 py-3 rounded-xl border-2 bg-white/80 backdrop-blur-sm text-gray-800 placeholder-gray-400 focus:outline-none transition-all ${
                  nameError
                    ? 'border-red-300 focus:border-red-400'
                    : 'border-gray-200 focus:border-primary-400'
                }`}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                {nameInput.length}/12
              </span>
            </div>
            {nameError && (
              <p className="mt-1.5 text-xs text-red-500">{nameError}</p>
            )}
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex items-start gap-3 p-3 bg-cream-50 rounded-xl">
              <span className="text-xl">🎯</span>
              <div>
                <p className="font-medium text-gray-800 text-sm">玩法说明</p>
                <p className="text-gray-500 text-xs mt-0.5">
                  点击两块拼图交换位置，每拼对 2 块解锁一个人设标签
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-cream-50 rounded-xl">
              <span className="text-xl">💡</span>
              <div>
                <p className="font-medium text-gray-800 text-sm">小提示</p>
                <p className="text-gray-500 text-xs mt-0.5">
                  超过 50 步可使用「偷看原图」道具，每局仅限一次
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={handleStart}
            disabled={!canStart}
            className={`w-full mt-5 py-4 px-6 rounded-2xl font-bold text-lg transition-all btn-bounce flex items-center justify-center gap-2 ${
              canStart
                ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <span>开始拼图挑战</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <p className="text-center text-gray-400 text-xs mt-6">
          你的头像仅用于本地拼图游戏，不会上传到服务器
        </p>
      </div>
    </div>
  );
}
