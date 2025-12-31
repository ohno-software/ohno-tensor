import React from 'react';

interface MatrixGridProps {
  words: string[];
  onWordClick: (word: string) => void;
}

const MatrixGrid: React.FC<MatrixGridProps> = ({ words, onWordClick }) => {
  const gridSize = 5;
  let wordIndex = 0;

  return (
    <div className="matrix-container">
      <div className="matrix-grid">
        {Array.from({ length: gridSize }).map((_, rowIndex) => (
          <div key={rowIndex} className="matrix-row">
            {Array.from({ length: gridSize }).map((_, colIndex) => {
              const isWhite = colIndex <= rowIndex;
              const word = isWhite ? words[wordIndex++] : null;

              return (
                <div
                  key={colIndex}
                  className={`matrix-cell ${isWhite ? 'white' : 'black'}`}
                  onClick={() => isWhite && word && onWordClick(word)}
                >
                  {isWhite && word && <span className="word-text">{word}</span>}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MatrixGrid;
