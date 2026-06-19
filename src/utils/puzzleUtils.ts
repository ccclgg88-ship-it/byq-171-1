import { GRID_SIZE, TOTAL_PIECES, FUN_TAGS, TagItem, MAIN_TITLES, FORTUNES, DIFFICULTIES } from '../types';

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function isSolvable(indices: number[]): boolean {
  let inversions = 0;
  for (let i = 0; i < indices.length; i++) {
    for (let j = i + 1; j < indices.length; j++) {
      if (indices[i] > indices[j]) {
        inversions++;
      }
    }
  }
  return inversions % 2 === 0;
}

export function generateShuffledIndices(): number[] {
  let indices = Array.from({ length: TOTAL_PIECES }, (_, i) => i);
  
  do {
    indices = shuffleArray(indices);
  } while (!isSolvable(indices) || isCompleted(indices));
  
  return indices;
}

export function isCompleted(indices: number[]): boolean {
  return indices.every((val, idx) => val === idx);
}

export function getCorrectCount(pieces: { id: number; currentIndex: number }[]): number {
  return pieces.filter(p => p.id === p.currentIndex).length;
}

export function getRandomTags(count: number): TagItem[] {
  const shuffled = shuffleArray(FUN_TAGS);
  return shuffled.slice(0, count);
}

export async function cutImageIntoPieces(
  imageSrc: string,
  pieceSize: number
): Promise<string[]> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const pieces: string[] = [];
      const totalSize = pieceSize * GRID_SIZE;
      
      const canvas = document.createElement('canvas');
      canvas.width = totalSize;
      canvas.height = totalSize;
      const ctx = canvas.getContext('2d')!;
      
      const scale = Math.max(totalSize / img.width, totalSize / img.height);
      const scaledWidth = img.width * scale;
      const scaledHeight = img.height * scale;
      const offsetX = (totalSize - scaledWidth) / 2;
      const offsetY = (totalSize - scaledHeight) / 2;
      
      ctx.drawImage(img, offsetX, offsetY, scaledWidth, scaledHeight);
      
      for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
          const pieceCanvas = document.createElement('canvas');
          pieceCanvas.width = pieceSize;
          pieceCanvas.height = pieceSize;
          const pieceCtx = pieceCanvas.getContext('2d')!;
          
          pieceCtx.drawImage(
            canvas,
            col * pieceSize,
            row * pieceSize,
            pieceSize,
            pieceSize,
            0,
            0,
            pieceSize,
            pieceSize
          );
          
          pieces.push(pieceCanvas.toDataURL());
        }
      }
      
      resolve(pieces);
    };
    img.onerror = reject;
    img.src = imageSrc;
  });
}

export function getPositionFromIndex(index: number, pieceSize: number, gap: number = 4): { x: number; y: number } {
  const col = index % GRID_SIZE;
  const row = Math.floor(index / GRID_SIZE);
  return {
    x: col * (pieceSize + gap),
    y: row * (pieceSize + gap),
  };
}

export function loadBestScore(): number {
  try {
    const saved = localStorage.getItem('puzzle_best_score');
    return saved ? parseInt(saved, 10) : 0;
  } catch {
    return 0;
  }
}

export function saveBestScore(score: number): void {
  try {
    const current = loadBestScore();
    if (current === 0 || score < current) {
      localStorage.setItem('puzzle_best_score', score.toString());
    }
  } catch {
  }
}

export function loadAvatarImage(): string | null {
  try {
    return localStorage.getItem('puzzle_avatar');
  } catch {
    return null;
  }
}

export function saveAvatarImage(src: string): void {
  try {
    localStorage.setItem('puzzle_avatar', src);
  } catch {
  }
}

export function loadNickname(): string {
  try {
    return localStorage.getItem('puzzle_nickname') || '';
  } catch {
    return '';
  }
}

export function saveNickname(nickname: string): void {
  try {
    localStorage.setItem('puzzle_nickname', nickname);
  } catch {
  }
}

export function loadUnlockedTags(): TagItem[] {
  try {
    const saved = localStorage.getItem('puzzle_tags');
    if (saved) {
      const tagStrs: string[] = JSON.parse(saved);
      return tagStrs.map(str => {
        const match = str.match(/^(.*?)([\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}])$/u);
        if (match) {
          return { text: match[1], emoji: match[2] };
        }
        return { text: str, emoji: '✨' };
      });
    }
    return [];
  } catch {
    return [];
  }
}

export function saveUnlockedTags(tags: TagItem[]): void {
  try {
    const tagStrs = tags.map(t => t.text + t.emoji);
    localStorage.setItem('puzzle_tags', JSON.stringify(tagStrs));
  } catch {
  }
}

export function loadPuzzleCompleted(): boolean {
  try {
    return localStorage.getItem('puzzle_completed') === 'true';
  } catch {
    return false;
  }
}

export function savePuzzleCompleted(completed: boolean): void {
  try {
    localStorage.setItem('puzzle_completed', completed.toString());
  } catch {
  }
}

export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function calculateStars(moves: number, timeSeconds: number): number {
  const baseMoves = 20;
  const baseTime = 60;
  
  const moveScore = Math.max(0, 1 - (moves - baseMoves) / 80);
  const timeScore = Math.max(0, 1 - (timeSeconds - baseTime) / 240);
  const totalScore = (moveScore * 0.6 + timeScore * 0.4);
  
  if (totalScore >= 0.8) return 5;
  if (totalScore >= 0.6) return 4;
  if (totalScore >= 0.4) return 3;
  if (totalScore >= 0.2) return 2;
  return 1;
}

export function getRandomDifficulty(): string {
  return DIFFICULTIES[Math.floor(Math.random() * DIFFICULTIES.length)];
}

const DESCRIPTION_TEMPLATES: Record<string, string[]> = {
  '灵魂画手潜质': [
    '你的艺术细胞正在偷偷觉醒，随手一画都可能惊艳四座。',
    '脑海里有个小画家，总能把平凡的日子画出彩。',
    '别隐藏你的画笔天赋，世界等着看你的大作呢！',
  ],
  '隐藏社牛属性': [
    '表面安静内心戏精，熟人面前秒变脱口秀选手。',
    '慢热是真的，热起来停不下来也是真的。',
    '你的社交能量储备充足，只是在等一个懂的人释放。',
  ],
  '脑洞星系居民': [
    '你的思维来自外太空，常人跟不上你的星际跳脱。',
    '一个问题能想到十个答案，还个个画风清奇。',
    '在你的世界里，没有不可能只有「还没想到」。',
  ],
  '甜酷平衡大师': [
    '甜和酷在你身上达成了奇妙的和解，甜而不腻酷而不冷。',
    '可盐可甜说的就是你，切换自如毫无违和感。',
    '温柔中带点锋芒，这才是你的专属魅力配方。',
  ],
  '氛围组担当': [
    '有你在的场子从不冷场，你就是行走的快乐源泉。',
    '天生自带 BGM，走到哪儿都是焦点中心。',
    '你的笑容有感染力，能让整个房间都亮起来。',
  ],
  '治愈系输出机': [
    '跟你聊天就像做心灵马杀鸡，舒服又治愈。',
    '你身上有种温柔的力量，能让人静下心来。',
    '世界需要更多你这样的小太阳，温暖又不刺眼。',
  ],
  '脑洞王者': [
    '你的脑回路比迷宫还复杂，但总能走出惊喜的结局。',
    '别人想一步你想十步，还步步都在意料之外。',
    '脑洞大到能装下整个宇宙，而且还在扩张中。',
  ],
  '反套路达人': [
    '你走的路都不是寻常路，常规操作在你这儿不存在。',
    '别人按剧本走，你直接改剧本，还改得特别精彩。',
    '反套路是你的默认设置，出其不意是你的日常。',
  ],
  '人间清醒剂': [
    '众人皆醉你独醒，关键时刻总能一针见血。',
    '你的逻辑思维是外挂级别的，清醒又通透。',
    '在混乱中找规律是你的强项，稳得一批。',
  ],
  '浪漫收藏家': [
    '你善于发现生活中的小确幸，把日子过成诗。',
    '心里住着一个浪漫诗人，总能看见别人忽略的美。',
    '你的浪漫不是轰轰烈烈，而是藏在细节里的温柔。',
  ],
};

export function generateAssessment(
  tags: TagItem[],
  moves: number,
  timeSeconds: number,
  difficulty: string
) {
  const shuffledTitles = shuffleArray(MAIN_TITLES);
  const mainTitle = shuffledTitles[0];
  
  const descriptions = tags.map(tag => {
    const templates = DESCRIPTION_TEMPLATES[tag.text] || [
      '你的独特气质让你在人群中闪闪发光。',
      '这是属于你的专属标签，独一无二。',
      '保持这份特质，你就是最特别的存在。',
    ];
    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
    return {
      tag,
      content: randomTemplate,
    };
  });
  
  const stars = calculateStars(moves, timeSeconds);
  
  const shuffledFortunes = shuffleArray(FORTUNES);
  const fortune = shuffledFortunes[0];
  
  return {
    mainTitle: mainTitle.title,
    mainTitleEmoji: mainTitle.emoji,
    descriptions,
    puzzleSummary: {
      moves,
      timeSeconds,
      stars,
      difficulty,
    },
    fortune: fortune.text,
    fortuneEmoji: fortune.emoji,
  };
}

export async function generatePosterCanvas(
  avatarSrc: string,
  nickname: string,
  mainTitle: string,
  mainTitleEmoji: string,
  tags: TagItem[],
  moves: number,
  stars: number,
  difficulty: string
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  
  const width = 375;
  const height = 667;
  canvas.width = width;
  canvas.height = height;
  
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#FFF7ED');
  gradient.addColorStop(0.5, '#FEF3C7');
  gradient.addColorStop(1, '#FCE7F3');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
  roundRect(ctx, 20, 20, width - 40, height - 40, 24);
  ctx.fill();
  
  const avatarSize = 100;
  const avatarX = (width - avatarSize) / 2;
  const avatarY = 60;
  
  ctx.save();
  ctx.beginPath();
  ctx.arc(width / 2, avatarY + avatarSize / 2, avatarSize / 2 + 4, 0, Math.PI * 2);
  ctx.fillStyle = '#FF8C42';
  ctx.globalAlpha = 0.3;
  ctx.fill();
  ctx.restore();
  
  ctx.save();
  ctx.beginPath();
  ctx.arc(width / 2, avatarY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
  ctx.clip();
  
  const img = await loadImage(avatarSrc);
  const scale = Math.max(avatarSize / img.width, avatarSize / img.height);
  const scaledW = img.width * scale;
  const scaledH = img.height * scale;
  const imgX = (width - scaledW) / 2;
  const imgY = avatarY + (avatarSize - scaledH) / 2;
  ctx.drawImage(img, imgX, imgY, scaledW, scaledH);
  ctx.restore();
  
  ctx.fillStyle = '#1F2937';
  ctx.font = 'bold 22px Nunito, PingFang SC, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(nickname, width / 2, avatarY + avatarSize + 35);
  
  ctx.fillStyle = '#FF8C42';
  ctx.font = 'bold 26px Nunito, PingFang SC, sans-serif';
  ctx.fillText(`${mainTitleEmoji} ${mainTitle}`, width / 2, avatarY + avatarSize + 70);
  
  const tagStartY = avatarY + avatarSize + 110;
  ctx.fillStyle = '#6B7280';
  ctx.font = '14px Nunito, PingFang SC, sans-serif';
  ctx.fillText('我的人设标签', width / 2, tagStartY);
  
  let tagY = tagStartY + 30;
  tags.forEach((tag) => {
    const tagText = `${tag.emoji} ${tag.text}`;
    const tagWidth = ctx.measureText(tagText).width + 24;
    const tagX = (width - tagWidth) / 2;
    
    ctx.fillStyle = 'rgba(255, 140, 66, 0.15)';
    roundRect(ctx, tagX, tagY, tagWidth, 28, 14);
    ctx.fill();
    
    ctx.fillStyle = '#FF8C42';
    ctx.font = '13px Nunito, PingFang SC, sans-serif';
    ctx.fillText(tagText, width / 2, tagY + 19);
    
    tagY += 38;
  });
  
  const summaryY = tagY + 20;
  ctx.strokeStyle = 'rgba(107, 114, 128, 0.2)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(40, summaryY);
  ctx.lineTo(width - 40, summaryY);
  ctx.stroke();
  
  const statY = summaryY + 25;
  const statWidth = (width - 80) / 3;
  
  ctx.fillStyle = '#1F2937';
  ctx.font = 'bold 18px Nunito, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${moves}`, 40 + statWidth / 2, statY + 20);
  ctx.fillStyle = '#6B7280';
  ctx.font = '12px Nunito, PingFang SC, sans-serif';
  ctx.fillText('步数', 40 + statWidth / 2, statY + 40);
  
  const starsText = '⭐'.repeat(stars);
  ctx.fillStyle = '#FBBF24';
  ctx.font = '14px sans-serif';
  ctx.fillText(starsText, 40 + statWidth + statWidth / 2, statY + 20);
  ctx.fillStyle = '#6B7280';
  ctx.font = '12px Nunito, PingFang SC, sans-serif';
  ctx.fillText('评分', 40 + statWidth + statWidth / 2, statY + 40);
  
  ctx.fillStyle = '#9B88E8';
  ctx.font = 'bold 14px Nunito, PingFang SC, sans-serif';
  ctx.fillText(difficulty, 40 + statWidth * 2 + statWidth / 2, statY + 20);
  ctx.fillStyle = '#6B7280';
  ctx.font = '12px Nunito, PingFang SC, sans-serif';
  ctx.fillText('难度', 40 + statWidth * 2 + statWidth / 2, statY + 40);
  
  ctx.fillStyle = '#FF8C42';
  ctx.font = 'bold 16px Nunito, PingFang SC, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🧩 头像拼图解锁游戏', width / 2, height - 50);
  
  ctx.fillStyle = '#9CA3AF';
  ctx.font = '11px Nunito, PingFang SC, sans-serif';
  ctx.fillText('AI 人设测评 · 拼出你的真实人设', width / 2, height - 32);
  
  return canvas;
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export function generateShareText(nickname: string, mainTitle: string): string {
  return `我是「${nickname}」，AI 说我是「${mainTitle}」！🧩\n来头像拼图解锁游戏，测测你的真实人设吧～`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      return true;
    } catch {
      return false;
    } finally {
      document.body.removeChild(textarea);
    }
  }
}

export function downloadImage(canvas: HTMLCanvasElement, filename: string): void {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
