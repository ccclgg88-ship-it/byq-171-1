import { create } from 'zustand';
import { PuzzlePiece, TOTAL_TAGS, PEEK_THRESHOLD } from '../types';
import {
  generateShuffledIndices,
  cutImageIntoPieces,
  getCorrectCount,
  getRandomTags,
  loadBestScore,
  saveBestScore,
  saveAvatarImage,
  saveUnlockedTags,
  savePuzzleCompleted,
} from '../utils/puzzleUtils';

interface GameStore {
  avatarImage: string | null;
  puzzlePieces: PuzzlePiece[];
  selectedPiece: number | null;
  moves: number;
  bestScore: number;
  unlockedTags: { text: string; emoji: string }[];
  allTags: { text: string; emoji: string }[];
  correctCount: number;
  isCompleted: boolean;
  canPeek: boolean;
  hasPeeked: boolean;
  isPeeking: boolean;
  isAnimating: boolean;
  pieceSize: number;
  boardSize: number;

  setAvatar: (src: string) => void;
  initPuzzle: (avatarSrc: string) => Promise<void>;
  selectPiece: (index: number) => void;
  swapPieces: (index1: number, index2: number) => void;
  checkCompletion: () => void;
  usePeek: () => void;
  setPeeking: (isPeeking: boolean) => void;
  setPieceSize: (size: number) => void;
  resetGame: () => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
  avatarImage: null,
  puzzlePieces: [],
  selectedPiece: null,
  moves: 0,
  bestScore: loadBestScore(),
  unlockedTags: [],
  allTags: [],
  correctCount: 0,
  isCompleted: false,
  canPeek: false,
  hasPeeked: false,
  isPeeking: false,
  isAnimating: false,
  pieceSize: 100,
  boardSize: 312,

  setAvatar: (src: string) => {
    set({ avatarImage: src });
    saveAvatarImage(src);
  },

  setPieceSize: (size: number) => {
    const gap = 4;
    const boardSize = size * 3 + gap * 2;
    set({ pieceSize: size, boardSize });
  },

  initPuzzle: async (avatarSrc: string) => {
    const pieceSize = get().pieceSize;
    const pieceImages = await cutImageIntoPieces(avatarSrc, pieceSize);
    const shuffledIndices = generateShuffledIndices();
    const allTags = getRandomTags(TOTAL_TAGS);

    const pieces: PuzzlePiece[] = shuffledIndices.map((originalId, currentIdx) => ({
      id: originalId,
      currentIndex: currentIdx,
      imageSrc: pieceImages[originalId],
      isCorrect: originalId === currentIdx,
    }));

    const correctCount = getCorrectCount(pieces);

    set({
      avatarImage: avatarSrc,
      puzzlePieces: pieces,
      selectedPiece: null,
      moves: 0,
      allTags,
      unlockedTags: [],
      correctCount,
      isCompleted: false,
      canPeek: false,
      hasPeeked: false,
      isPeeking: false,
      isAnimating: false,
    });

    saveAvatarImage(avatarSrc);
    savePuzzleCompleted(false);
    saveUnlockedTags([]);
  },

  selectPiece: (index: number) => {
    const { selectedPiece, isAnimating, isCompleted } = get();
    if (isAnimating || isCompleted) return;

    if (selectedPiece === null) {
      set({ selectedPiece: index });
    } else if (selectedPiece === index) {
      set({ selectedPiece: null });
    } else {
      get().swapPieces(selectedPiece, index);
    }
  },

  swapPieces: (index1: number, index2: number) => {
    set({ isAnimating: true, selectedPiece: null });

    set((state) => {
      const newPieces = [...state.puzzlePieces];
      const piece1 = newPieces.find((p) => p.currentIndex === index1)!;
      const piece2 = newPieces.find((p) => p.currentIndex === index2)!;

      piece1.currentIndex = index2;
      piece2.currentIndex = index1;
      piece1.isCorrect = piece1.id === piece1.currentIndex;
      piece2.isCorrect = piece2.id === piece2.currentIndex;

      const newMoves = state.moves + 1;
      const correctCount = getCorrectCount(newPieces);
      const tagsToUnlock = Math.floor(correctCount / 2);
      const unlockedTags = state.allTags.slice(0, tagsToUnlock);
      const canPeek = newMoves >= PEEK_THRESHOLD && !state.hasPeeked;

      return {
        puzzlePieces: newPieces,
        moves: newMoves,
        correctCount,
        unlockedTags,
        canPeek,
      };
    });

    setTimeout(() => {
      set({ isAnimating: false });
      get().checkCompletion();
    }, 300);
  },

  checkCompletion: () => {
    const { puzzlePieces, moves, bestScore, unlockedTags } = get();
    const allCorrect = puzzlePieces.every((p) => p.isCorrect);

    if (allCorrect) {
      set({ isCompleted: true });
      saveBestScore(moves);
      savePuzzleCompleted(true);
      saveUnlockedTags(unlockedTags.map(t => t.text + t.emoji));

      if (bestScore === 0 || moves < bestScore) {
        set({ bestScore: moves });
      }
    }
  },

  usePeek: () => {
    const { canPeek, hasPeeked } = get();
    if (!canPeek || hasPeeked) return;

    set({ hasPeeked: true, canPeek: false, isPeeking: true });

    setTimeout(() => {
      set({ isPeeking: false });
    }, 2000);
  },

  setPeeking: (isPeeking: boolean) => {
    set({ isPeeking });
  },

  resetGame: () => {
    const { avatarImage } = get();
    if (avatarImage) {
      get().initPuzzle(avatarImage);
    }
  },
}));
