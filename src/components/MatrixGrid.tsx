import React from 'react';

interface MatrixGridProps {
  words: string[];
  onWordClick: (word: string) => void;
  showHeatmap?: boolean;
  correctWord?: string;
  firstLetterRevealed?: boolean;
}

const MatrixGrid: React.FC<MatrixGridProps> = ({ words, onWordClick, showHeatmap, correctWord, firstLetterRevealed }) => {
  const gridSize = 5;
  let wordIndex = 0;

  // Generate stable "probabilities" for the current set of words
  const probabilities = React.useMemo(() => {
    return words.map(word => {
      if (word === correctWord) return 0.95 + Math.random() * 0.05;
      return 0.1 + Math.random() * 0.6;
    });
  }, [words, correctWord]);

  const getHeatmapColor = (prob: number) => {
    // Green gradient: low prob is dark, high prob is bright neon
    const opacity = 0.1 + prob * 0.8;
    return `rgba(0, 255, 65, ${opacity})`;
  };

  // Highlight cells that match the revealed first letter
  const shouldHighlightFirstLetter = firstLetterRevealed && correctWord;
  const firstLetter = correctWord?.[0]?.toLowerCase() || '';

  return (
    <div className="matrix-container">
      <div className="matrix-grid">
        {Array.from({ length: gridSize }).map((_, rowIndex) => (
          <div key={rowIndex} className="matrix-row">
            {Array.from({ length: gridSize }).map((_, colIndex) => {
              const isWhite = colIndex <= rowIndex;
              const currentIndex = wordIndex;
              const word = isWhite ? words[wordIndex++] : null;
              const prob = isWhite ? probabilities[currentIndex] : 0;
              
              // Check if this word starts with the revealed letter
              const matchesFirstLetter = shouldHighlightFirstLetter && 
                word && 
                firstLetter &&
                word.toLowerCase().startsWith(firstLetter);

              return (
                <div
                  key={colIndex}
                  className={`matrix-cell ${isWhite ? 'white' : 'black'} ${matchesFirstLetter ? 'highlight-letter' : ''}`}
                  style={showHeatmap && isWhite ? { backgroundColor: getHeatmapColor(prob) } : {}}
                  onClick={() => isWhite && word && onWordClick(word)}
                >
                  {isWhite && word && (
                    <>
                      <span className="word-text">{word}</span>
                      {showHeatmap && (
                        <span className="prob-text">{(prob * 100).toFixed(1)}%</span>
                      )}
                    </>
                  )}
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
