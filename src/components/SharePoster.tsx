import { useState, useEffect, useRef } from 'react';
import { X, Download, Copy, Share2, Check } from 'lucide-react';
import { TagItem } from '../types';
import {
  generatePosterCanvas,
  generateShareText,
  copyToClipboard,
  downloadImage,
} from '../utils/puzzleUtils';

interface SharePosterProps {
  isOpen: boolean;
  onClose: () => void;
  avatarSrc: string;
  nickname: string;
  mainTitle: string;
  mainTitleEmoji: string;
  tags: TagItem[];
  moves: number;
  stars: number;
  difficulty: string;
}

export default function SharePoster({
  isOpen,
  onClose,
  avatarSrc,
  nickname,
  mainTitle,
  mainTitleEmoji,
  tags,
  moves,
  stars,
  difficulty,
}: SharePosterProps) {
  const [posterUrl, setPosterUrl] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState(true);
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (isOpen && avatarSrc) {
      setIsGenerating(true);
      setPosterUrl('');
      
      generatePosterCanvas(
        avatarSrc,
        nickname,
        mainTitle,
        mainTitleEmoji,
        tags,
        moves,
        stars,
        difficulty
      ).then((canvas) => {
        if (canvasRef.current) {
          const ctx = canvasRef.current.getContext('2d');
          if (ctx) {
            canvasRef.current.width = canvas.width;
            canvasRef.current.height = canvas.height;
            ctx.drawImage(canvas, 0, 0);
          }
        }
        setPosterUrl(canvas.toDataURL('image/png'));
        setIsGenerating(false);
      }).catch(() => {
        setIsGenerating(false);
      });
    }
  }, [isOpen, avatarSrc, nickname, mainTitle, mainTitleEmoji, tags, moves, stars, difficulty]);

  const handleDownload = () => {
    if (!posterUrl) return;
    
    const link = document.createElement('a');
    link.download = `${nickname}-人设海报.png`;
    link.href = posterUrl;
    link.click();
  };

  const handleCopyText = async () => {
    const text = generateShareText(nickname, mainTitle);
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl animate-pop-in relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-full flex items-center justify-center text-gray-500 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-4">
          <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-primary-400 to-lavender-400 rounded-2xl flex items-center justify-center shadow-lg">
            <Share2 className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-xl font-bold gradient-text font-display">生成分享海报</h3>
          <p className="text-gray-500 text-sm mt-1">长按保存或一键复制分享文案</p>
        </div>

        <div className="relative mx-auto mb-4" style={{ width: 280 }}>
          {isGenerating ? (
            <div className="aspect-[9/16] bg-gray-100 rounded-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="w-8 h-8 border-3 border-primary-400 border-t-transparent rounded-full animate-spin mx-auto mb-2" />
                <p className="text-gray-400 text-xs">生成中...</p>
              </div>
            </div>
          ) : (
            <canvas
              ref={canvasRef}
              className="w-full rounded-2xl shadow-lg"
              style={{ display: posterUrl ? 'block' : 'none' }}
            />
          )}
        </div>

        <div className="space-y-3">
          <button
            onClick={handleDownload}
            disabled={isGenerating || !posterUrl}
            className={`w-full py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all btn-bounce ${
              isGenerating || !posterUrl
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30'
            }`}
          >
            <Download className="w-4 h-4" />
            <span>保存到本地</span>
          </button>

          <button
            onClick={handleCopyText}
            className="w-full py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2 bg-white border-2 border-primary-200 text-primary-600 hover:bg-primary-50 transition-all btn-bounce"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>已复制</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>复制分享文案</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4 p-3 bg-cream-50 rounded-xl">
          <p className="text-xs text-gray-400 mb-1">分享文案预览：</p>
          <p className="text-sm text-gray-600 leading-relaxed">
            {generateShareText(nickname, mainTitle)}
          </p>
        </div>
      </div>
    </div>
  );
}
