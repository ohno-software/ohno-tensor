import React, { useState, useEffect, useCallback } from 'react';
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
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [lives, setLives] = useState(3);
  const [comboMultiplier, setComboMultiplier] = useState(1);
  const [showHint, setShowHint] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; color: string }>>([]);
  const [screenShake, setScreenShake] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const [firstLetterRevealed, setFirstLetterRevealed] = useState(false);

  // Load high score from localStorage
  useEffect(() => {
    const savedHighScore = localStorage.getItem(`ohno-tensor-highscore-${categoryFile}`);
    if (savedHighScore) {
      setHighScore(parseInt(savedHighScore, 10));
    }
  }, [categoryFile]);

  // Save high score when game finishes
  useEffect(() => {
    if (isFinished && score > highScore) {
      setHighScore(score);
      localStorage.setItem(`ohno-tensor-highscore-${categoryFile}`, score.toString());
    }
  }, [isFinished, score, highScore, categoryFile]);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/${categoryFile}`)
      .then((res) => res.json())
      .then((json) => setData(json));
  }, [categoryFile]);

  // Generate particles for correct answer
  const spawnParticles = useCallback(() => {
    const colors = ['#00ff41', '#ff00ff', '#00ffff', '#ffff00', '#ff6600'];
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 1000);
  }, []);

  // Screen shake effect
  const triggerShake = useCallback(() => {
    setScreenShake(true);
    setTimeout(() => setScreenShake(false), 500);
  }, []);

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
      setFirstLetterRevealed(false); // Reset hint state
    }
  }, [data, currentPhraseIndex]);

  const handleWordClick = (word: string) => {
    if (feedback && !feedback.isError) return; // Prevent multiple clicks on success

    const phrase = data!.phrases[currentPhraseIndex];
    if (word === phrase.correct) {
      // Calculate score with combo multiplier
      const baseScore = 1;
      const timeBonus = timerEnabled ? Math.floor(timeLeft / 3) : 0;
      const totalPoints = (baseScore + timeBonus) * comboMultiplier;
      
      setFeedback({ message: `Correct! +${totalPoints} pts`, isError: false });
      setScore(score + totalPoints);
      spawnParticles();
      
      // Update streak and combo
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > maxStreak) setMaxStreak(newStreak);
      setComboMultiplier(1 + Math.floor(newStreak / 3));
      
      setTimeout(() => {
        if (currentPhraseIndex < data!.phrases.length - 1) {
          setCurrentPhraseIndex(currentPhraseIndex + 1);
        } else {
          setIsFinished(true);
        }
      }, 1000);
    } else {
      triggerShake();
      const message = word === '' ? `Time's up! The correct word was "${phrase.correct}"` : `Wrong! The correct word was "${phrase.correct}"`;
      setFeedback({ message, isError: true });
      
      // Reset streak and combo on wrong answer
      setStreak(0);
      setComboMultiplier(1);
      setLives(lives - 1);
      
      // Game over if no lives left
      if (lives <= 1) {
        setIsFinished(true);
        return;
      }
      
      setTimeout(() => {
        if (currentPhraseIndex < data!.phrases.length - 1) {
          setCurrentPhraseIndex(currentPhraseIndex + 1);
        } else {
          setIsFinished(true);
        }
      }, 2000);
    }
  };

  const useHint = () => {
    if (!showHint && hintsUsed < 3) {
      setShowHint(true);
      setHintsUsed(hintsUsed + 1);
      setScore(Math.max(0, score - 2)); // Penalty for using hint
    }
  };

  const revealFirstLetter = () => {
    if (!firstLetterRevealed && hintsUsed < 5) {
      setFirstLetterRevealed(true);
      setHintsUsed(hintsUsed + 1);
      setScore(Math.max(0, score - 1)); // Small penalty
    }
  };

  if (!data) return <div>Loading...</div>;

  if (isFinished) {
    const isNewHighScore = score > highScore;
    return (
      <div className="game-finished">
        <h2>{lives <= 1 && currentPhraseIndex < data.phrases.length - 1 ? 'Game Over!' : 'Category Complete!'}</h2>
        <p className="final-score">Your Score: {score}</p>
        {isNewHighScore && score > 0 && (
          <p className="new-highscore">🏆 New High Score! 🏆</p>
        )}
        <p>High Score: {Math.max(score, highScore)}</p>
        <p>Max Streak: {maxStreak}</p>
        <p>Hints Used: {hintsUsed}</p>
        <button onClick={onBack} className="back-button">Back to Categories</button>
      </div>
    );
  }

  const currentPhrase = data.phrases[currentPhraseIndex];

  return (
    <div className={`game-container ${screenShake ? 'shake' : ''}`}>
      <div className="game-header">
        <h3>{data.category}</h3>
        <div className="stats-bar">
          <span>Phrase {currentPhraseIndex + 1}/{data.phrases.length}</span>
          <span>Score: {score}</span>
          <span className="combo-display">{comboMultiplier > 1 && `x${comboMultiplier} COMBO!`}</span>
        </div>
      </div>
      
      <div className="lives-display">
        {'❤️'.repeat(lives)}{'🤍'.repeat(3 - lives)}
      </div>

      <div className="phrase-display">
        <span className="phrase-text">{currentPhrase.text}</span>
        <span className={`phrase-blank ${firstLetterRevealed ? 'revealed' : ''}`}>
          {firstLetterRevealed ? currentPhrase.correct[0] + '_'.repeat(currentPhrase.correct.length - 1) : '_'.repeat(currentPhrase.correct.length)}
        </span>
      </div>

      {feedback && (
        <div className={`feedback ${feedback.isError ? 'error' : 'success'}`}>
          {feedback.message}
        </div>
      )}

      <div className="hint-controls">
        <button 
          className="hint-button"
          onClick={revealFirstLetter}
          disabled={firstLetterRevealed || hintsUsed >= 5}
        >
          🔤 Reveal First Letter (-1 pt)
        </button>
        <button 
          className="hint-button"
          onClick={useHint}
          disabled={showHint || hintsUsed >= 3}
        >
          💡 Show Hint (-2 pts)
        </button>
      </div>

      {showHint && (
        <div className="hint-display">
          <p>Hint: The answer starts with "{currentPhrase.correct[0]}"</p>
          <p>Length: {currentPhrase.correct.length} letters</p>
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
          {timerEnabled ? <span className="timer-display">⏱️ {timeLeft}s</span> : 'Enable Timer'}
        </button>
      </div>

      <MatrixGrid 
        words={shuffledWords} 
        onWordClick={handleWordClick} 
        showHeatmap={showHeatmap}
        correctWord={currentPhrase.correct}
        firstLetterRevealed={firstLetterRevealed}
      />

      <div className="streak-display">
        🔥 Streak: {streak} | Max: {maxStreak}
      </div>

      <button onClick={onBack} className="back-button quit-button">Quit</button>

      {/* Particle effects */}
      {particles.length > 0 && (
        <div className="particles-container">
          {particles.map(particle => (
            <div 
              key={particle.id}
              className="particle"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                backgroundColor: particle.color,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Game;
