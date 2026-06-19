import { GRID_SIZE, TOTAL_PIECES, FUN_TAGS } from '../types';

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

export function getRandomTags(count: number): typeof FUN_TAGS {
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

export function loadUnlockedTags(): string[] {
  try {
    const saved = localStorage.getItem('puzzle_tags');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveUnlockedTags(tags: string[]): void {
  try {
    localStorage.setItem('puzzle_tags', JSON.stringify(tags));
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
