import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/gameStore';
import { getPositionFromIndex } from '../utils/puzzleUtils';

interface PuzzleBoardProps {
  size?: number;
}

export default function PuzzleBoard({ size = 300 }: PuzzleBoardProps) {
  const {
    puzzlePieces,
    selectedPiece,
    selectPiece,
    isCompleted,
    isPeeking,
    avatarImage,
    pieceSize,
    setPieceSize,
  } = useGameStore();

  const boardRef = useRef<HTMLDivElement>(null);
  const gap = 4;

  useEffect(() => {
    const calculatedSize = Math.floor((size - gap * 2) / 3);
    setPieceSize(calculatedSize);
  }, [size, setPieceSize]);

  const boardSize = pieceSize * 3 + gap * 2;

  return (
    <div className="relative">
      <div
        ref={boardRef}
        className="relative rounded-2xl bg-white/50 backdrop-blur-sm p-3 shadow-xl"
        style={{ width: boardSize + 24, height: boardSize + 24 }}
      >
        <div
          className="relative bg-cream-100 rounded-xl overflow-hidden"
          style={{ width: boardSize, height: boardSize }}
        >
          {puzzlePieces.map((piece) => {
            const pos = getPositionFromIndex(piece.currentIndex, pieceSize, gap);
            const isSelected = selectedPiece === piece.currentIndex;

            return (
              <div
                key={piece.id}
                className={`puzzle-piece absolute rounded-lg overflow-hidden shadow-md ${
                  isSelected ? 'selected ring-4 ring-primary-500' : ''
                } ${piece.isCorrect && !isCompleted ? 'ring-2 ring-mint-400' : ''}
                ${isCompleted ? 'animate-pulse-glow' : ''}`}
                style={{
                  width: pieceSize,
                  height: pieceSize,
                  transform: `translate(${pos.x}px, ${pos.y}px)`,
                  transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s ease',
                }}
                onClick={() => selectPiece(piece.currentIndex)}
              >
                <img
                  src={piece.imageSrc}
                  alt={`拼图块 ${piece.id + 1}`}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
              </div>
            );
          })}

          {isPeeking && (
            <div className="absolute inset-0 z-30 peek-overlay">
              {avatarImage && (
                <img
                  src={avatarImage}
                  alt="原图预览"
                  className="w-full h-full object-cover rounded-xl"
                  style={{
                    objectFit: 'cover',
                    transform: 'scale(0.95)',
                    borderRadius: '8px',
                  }}
                />
              )}
            </div>
          )}
        </div>
      </div>

      {isCompleted && <Confetti />}
    </div>
  );
}

function Confetti() {
  const colors = ['#FF8C42', '#4ECDC4', '#9B88E8', '#F472B6', '#FBBF24'];
  const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: Math.random() * 8 + 6,
    duration: Math.random() * 2 + 2,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
      {confettiPieces.map((piece) => (
        <div
          key={piece.id}
          className="confetti-piece rounded-sm"
          style={{
            left: `${piece.left}%`,
            top: '-20px',
            width: piece.size,
            height: piece.size,
            backgroundColor: piece.color,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
