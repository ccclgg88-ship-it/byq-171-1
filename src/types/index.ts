export interface PuzzlePiece {
  id: number;
  currentIndex: number;
  imageSrc: string;
  isCorrect: boolean;
}

export interface TagItem {
  text: string;
  emoji: string;
}

export interface AssessmentResult {
  mainTitle: string;
  mainTitleEmoji: string;
  descriptions: AssessmentDescription[];
  puzzleSummary: PuzzleSummary;
  fortune: string;
  fortuneEmoji: string;
}

export interface AssessmentDescription {
  tag: TagItem;
  content: string;
}

export interface PuzzleSummary {
  moves: number;
  timeSeconds: number;
  stars: number;
  difficulty: string;
}

export interface GameState {
  nickname: string;
  avatarImage: string | null;
  puzzlePieces: PuzzlePiece[];
  selectedPiece: number | null;
  moves: number;
  bestScore: number;
  unlockedTags: TagItem[];
  allTags: TagItem[];
  correctCount: number;
  isCompleted: boolean;
  canPeek: boolean;
  hasPeeked: boolean;
  isPeeking: boolean;
  isAnimating: boolean;
  startTime: number | null;
  endTime: number | null;
  elapsedTime: number;
  assessmentResult: AssessmentResult | null;
  difficulty: string;
}

export const FUN_TAGS: TagItem[] = [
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

export const MAIN_TITLES = [
  { title: '治愈系脑洞玩家', emoji: '🌈' },
  { title: '甜酷反差萌主', emoji: '🦋' },
  { title: '元气氛围制造机', emoji: '🎪' },
  { title: '清醒派浪漫家', emoji: '🌙' },
  { title: '古灵精怪探险家', emoji: '🎠' },
  { title: '温柔力量派', emoji: '🌊' },
  { title: '脑洞星系漫游者', emoji: '🪐' },
  { title: '人间小太阳', emoji: '☀️' },
  { title: '神秘反差体质', emoji: '🎭' },
  { title: '治愈系小太阳', emoji: '🌻' },
];

export const FORTUNES = [
  { text: '今日宜大胆开麦，你的脑洞会惊艳全场', emoji: '🎤' },
  { text: '今日好运值爆表，想做的事都能成', emoji: '🍀' },
  { text: '适合放空发呆，灵感会自动找上门', emoji: '💭' },
  { text: '你的笑容今天有治愈一切的魔力', emoji: '😊' },
  { text: '今日宜尝试新事物，会有意外惊喜', emoji: '🎁' },
  { text: '今天的你自带光环，走到哪儿都是焦点', emoji: '✨' },
  { text: '适合和朋友唠唠嗑，欢乐值拉满', emoji: '🎉' },
  { text: '今日宜慢下来，感受生活的小确幸', emoji: '🌸' },
];

export const DIFFICULTIES = ['简单', '普通', '困难'];

export const GRID_SIZE = 3;
export const TOTAL_PIECES = 9;
export const TOTAL_TAGS = 5;
export const PEEK_THRESHOLD = 50;
