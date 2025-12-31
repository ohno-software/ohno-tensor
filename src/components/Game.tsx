import React, { useState, useEffect } from 'react';
import type { CategoryData } from '../types';
import MatrixGrid from './MatrixGrid';

interface GameProps {
  categoryFile: string;
  onBack: () => void;
}

const Game: React.FC<GameProps> = ({ categoryFile, onBack }) => {
  const [data, setData] = useState<CategoryData | null>(null);
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [shuffledWords, setShuffledWords] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ message: string; isError: boolean } | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/${categoryFile}`)
      .then((res) => res.json())
      .then((json) => setData(json));
  }, [categoryFile]);

  useEffect(() => {
    let timer: number;
    if (timerEnabled && !isFinished && !feedback) {
      if (timeLeft > 0) {
        timer = window.setInterval(() => {
          setTimeLeft((prev) => prev - 1);
        }, 1000);
      } else {
        handleWordClick(''); // Trigger "wrong" on timeout
      }
    }
    return () => clearInterval(timer);
  }, [timerEnabled, timeLeft, isFinished, feedback]);

  useEffect(() => {
    if (data && data.phrases[currentPhraseIndex]) {
      const phrase = data.phrases[currentPhraseIndex];
      const words = [phrase.correct, ...phrase.distractors.slice(0, 14)];
      // Shuffle words
      for (let i = words.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [words[i], words[j]] = [words[j], words[i]];
      }
      setShuffledWords(words);
      setFeedback(null);
      setTimeLeft(10); // Reset timer for new phrase
    }
  }, [data, currentPhraseIndex]);

  const handleWordClick = (word: string) => {
    if (feedback && !feedback.isError) return; // Prevent multiple clicks on success

    const phrase = data!.phrases[currentPhraseIndex];
    if (word === phrase.correct) {
      setFeedback({ message: 'Correct!', isError: false });
      setScore(score + 1);
      setTimeout(() => {
        if (currentPhraseIndex < data!.phrases.length - 1) {
          setCurrentPhraseIndex(currentPhraseIndex + 1);
        } else {
          setIsFinished(true);
        }
      }, 1000);
    } else {
      const message = word === '' ? `Time's up! The correct word was "${phrase.correct}"` : `Wrong! The correct word was "${phrase.correct}"`;
      setFeedback({ message, isError: true });
      setTimeout(() => {
        if (currentPhraseIndex < data!.phrases.length - 1) {
          setCurrentPhraseIndex(currentPhraseIndex + 1);
        } else {
          setIsFinished(true);
        }
      }, 2000);
    }
  };

  if (!data) return <div>Loading...</div>;

  if (isFinished) {
    return (
      <div className="game-finished">
        <h2>Category Complete!</h2>
        <p>Your Score: {score} / {data.phrases.length}</p>
        <button onClick={onBack} className="back-button">Back to Categories</button>
      </div>
    );
  }

  const currentPhrase = data.phrases[currentPhraseIndex];

  return (
    <div className="game-container">
      <div className="game-header">
        <h3>{data.category}</h3>
        <p>Phrase {currentPhraseIndex + 1} of {data.phrases.length}</p>
      </div>
      
      <div className="phrase-display">
        <span className="phrase-text">{currentPhrase.text}</span>
        <span className="phrase-blank">____</span>
      </div>

      {feedback && (
        <div className={`feedback ${feedback.isError ? 'error' : 'success'}`}>
          {feedback.message}
        </div>
      )}

      <div className="game-controls">
        <button 
          className={`heatmap-toggle ${showHeatmap ? 'active' : ''}`}
          onClick={() => setShowHeatmap(!showHeatmap)}
        >
          {showHeatmap ? 'Hide Heatmap' : 'Show Heatmap'}
        </button>
        <button 
          className={`timer-toggle ${timerEnabled ? 'active' : ''}`}
          onClick={() => setTimerEnabled(!timerEnabled)}
        >
          {timerEnabled ? `Timer: ${timeLeft}s` : 'Enable Timer'}
        </button>
      </div>

      <MatrixGrid 
        words={shuffledWords} 
        onWordClick={handleWordClick} 
        showHeatmap={showHeatmap}
        correctWord={currentPhrase.correct}
      />

      <button onClick={onBack} className="back-button">Quit</button>
    </div>
  );
};

export default Game;
