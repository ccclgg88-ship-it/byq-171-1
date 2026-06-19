export interface PuzzlePiece {
  id: number;
  currentIndex: number;
  imageSrc: string;
  isCorrect: boolean;
}

export interface GameState {
  avatarImage: string | null;
  puzzlePieces: PuzzlePiece[];
  selectedPiece: number | null;
  moves: number;
  bestScore: number;
  unlockedTags: string[];
  totalTags: number;
  correctCount: number;
  isCompleted: boolean;
  canPeek: boolean;
  hasPeeked: boolean;
  isPeeking: boolean;
  isAnimating: boolean;
}

export interface TagItem {
  id: number;
  text: string;
  emoji: string;
  unlocked: boolean;
}

export const FUN_TAGS = [
  { text: '灵魂画手潜质', emoji: '🎨' },
  { text: '隐藏社牛属性', emoji: '🎭' },
  { text: '脑洞星系居民', emoji: '🌌' },
  { text: '甜酷平衡大师', emoji: '⚖️' },
  { text: '氛围组担当', emoji: '✨' },
  { text: '治愈系输出机', emoji: '🌸' },
  { text: '脑洞王者', emoji: '👑' },
  { text: '反套路达人', emoji: '🌀' },
  { text: '人间清醒剂', emoji: '☕' },
  { text: '浪漫收藏家', emoji: '💫' },
];

export const GRID_SIZE = 3;
export const TOTAL_PIECES = 9;
export const TOTAL_TAGS = 5;
export const PEEK_THRESHOLD = 50;
