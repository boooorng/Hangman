import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  HelpCircle, 
  Heart, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles
} from 'lucide-react';
import { WordItem, GameStatus } from './types';
import { INITIAL_WORDS } from './data/words';
import HangmanDrawing from './components/HangmanDrawing';
import WordDisplay from './components/WordDisplay';
import Keyboard from './components/Keyboard';

export default function App() {
  // Game states
  const [currentWordItem, setCurrentWordItem] = useState<WordItem | null>(null);
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [remainingAttempts, setRemainingAttempts] = useState<number>(7);
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');
  const [message, setMessage] = useState<string>('알파벳을 선택해 단어를 맞혀보세요.');
  const [messageType, setMessageType] = useState<'info' | 'success' | 'error'>('info');
  const [isHintRevealed, setIsHintRevealed] = useState<boolean>(false);

  // Select a new word and reset game states
  const startNewGame = useCallback(() => {
    if (INITIAL_WORDS.length === 0) {
      setMessage('출제할 단어 데이터가 없습니다.');
      setMessageType('error');
      return;
    }
    
    // Choose a random word
    const randomIndex = Math.floor(Math.random() * INITIAL_WORDS.length);
    const selected = INITIAL_WORDS[randomIndex];
    
    // Normalize word to uppercase
    const normalizedWord = selected.word.toUpperCase();
    
    setCurrentWordItem({
      word: normalizedWord,
      hint: selected.hint,
    });
    
    // Reset all game state variables
    setGuessedLetters([]);
    setRemainingAttempts(7);
    setGameStatus('playing');
    setMessage('알파벳을 선택해 단어를 맞혀보세요.');
    setMessageType('info');
    setIsHintRevealed(false);
  }, []);

  // Initialize on mount
  useEffect(() => {
    startNewGame();
  }, [startNewGame]);

  // Handle key guesses
  const handleSelectLetter = useCallback((letter: string) => {
    if (!currentWordItem || gameStatus !== 'playing' || guessedLetters.includes(letter)) {
      return;
    }

    const upperLetter = letter.toUpperCase();
    const newGuessed = [...guessedLetters, upperLetter];
    setGuessedLetters(newGuessed);

    const isCorrect = currentWordItem.word.includes(upperLetter);

    if (isCorrect) {
      // Correct letter guessed
      setMessage('정답에 포함된 알파벳입니다.');
      setMessageType('success');

      // Check for overall success (all letters of currentWord are in newGuessed)
      const allGuessed = currentWordItem.word
        .split('')
        .every((char) => newGuessed.includes(char));

      if (allGuessed) {
        setGameStatus('success');
        setMessage('정답입니다!');
        setMessageType('success');
      }
    } else {
      // Incorrect letter guessed
      const nextRemaining = remainingAttempts - 1;
      setRemainingAttempts(nextRemaining);
      setMessage('정답에 없는 알파벳입니다.');
      setMessageType('error');

      if (nextRemaining <= 0) {
        setGameStatus('fail');
        setMessage(`게임 오버! 정답은 ${currentWordItem.word}입니다.`);
        setMessageType('error');
      }
    }
  }, [currentWordItem, guessedLetters, remainingAttempts, gameStatus]);

  // Handle physical keyboard inputs
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (gameStatus !== 'playing') return;
      
      const key = event.key.toUpperCase();
      // Check if it's a single English alphabet character
      if (/^[A-Z]$/.test(key)) {
        handleSelectLetter(key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleSelectLetter, gameStatus]);

  // Guard for empty state
  if (!currentWordItem) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50 p-4">
        <div className="text-center bg-white p-8 rounded-2xl border border-slate-100 shadow-md">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4 animate-bounce" />
          <h2 className="text-xl font-bold text-slate-800">문제가 준비되지 않았습니다.</h2>
          <p className="text-slate-500 mt-2">단어 데이터를 확인하고 페이지를 새로고침 해주세요.</p>
        </div>
      </div>
    );
  }

  // Get status icon and background color for the message banner
  const getMessageBannerStyles = () => {
    switch (messageType) {
      case 'success':
        return {
          bg: 'bg-emerald-50 border-emerald-200/60 text-emerald-800 shadow-[0_4px_12px_rgba(16,185,129,0.06)]',
          icon: <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />,
        };
      case 'error':
        return {
          bg: 'bg-rose-50 border-rose-200/60 text-rose-800 shadow-[0_4px_12px_rgba(244,63,94,0.06)]',
          icon: <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />,
        };
      default:
        return {
          bg: 'bg-lime-50/60 border-lime-100 text-slate-700 shadow-[0_4px_12px_rgba(132,204,22,0.04)]',
          icon: <HelpCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />,
        };
    }
  };

  const bannerStyle = getMessageBannerStyles();

  return (
    <div className="min-h-screen bg-[#f5faf3] py-6 px-4 flex flex-col justify-between items-center relative overflow-hidden" id="app-root">
      {/* Top Custom App Bar styled after the Lime App Screenshot */}
      <div className="w-full max-w-2xl flex items-center justify-between mb-5 z-10" id="top-nav-bar">
        <div className="flex items-center gap-1.5" id="nav-logo">
          <span className="text-3xl font-black text-[#5ccf52] tracking-tight font-sans">lime</span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-0.5 scale-90">
            <Sparkles className="w-3 h-3 text-emerald-600 fill-emerald-600/30" />
            마인드
          </span>
        </div>
        <div className="flex items-center gap-3" id="nav-actions">
          <div className="flex items-center gap-1.5 bg-white border border-emerald-100/40 py-1 px-2.5 rounded-full" id="profile-container">
            {/* Cute Limey profile preview */}
            <div className="w-5 h-5 rounded-full bg-[#7cec6c] border border-[#43b833] flex items-center justify-center relative overflow-hidden shrink-0">
              <div className="absolute top-0.5 w-1 h-1.5 bg-[#22c55e] rounded-full" />
              <div className="w-3.5 h-3.5 rounded-full bg-[#7cec6c] flex items-center justify-center gap-0.5 mt-1">
                <div className="w-0.5 h-0.5 bg-slate-900 rounded-full" />
                <div className="w-0.5 h-0.5 bg-slate-900 rounded-full" />
              </div>
            </div>
            <span className="text-[11px] font-bold text-slate-700 hidden sm:inline">라임한입b</span>
          </div>
        </div>
      </div>

      {/* Header Area */}
      <header className="text-center max-w-xl w-full mb-5 relative z-10" id="app-header">
        <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight font-sans" id="main-title">
          라임이와 함께하는 영어 행맨 🍃
        </h1>
        <p className="text-xs md:text-sm text-slate-500 mt-2 font-medium" id="main-subtitle">
          말동무 라임이가 그네를 탈 수 있도록 숨겨진 단어 알파벳을 맞혀보세요.
        </p>
      </header>

      {/* Main Game Board Card */}
      <main className="max-w-2xl w-full bg-white rounded-[2rem] border border-emerald-100/50 shadow-[0_15px_40px_-5px_rgba(92,207,82,0.06)] p-5 md:p-8 flex-grow flex flex-col justify-between mb-6 relative z-10" id="game-card">
        
        {/* Status Indicators (Hint & Hearts) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-100 pb-5 mb-5" id="status-panel">
          {/* Hint */}
          <div className="flex items-center gap-3 bg-emerald-50/50 border border-emerald-100/40 px-4 py-2.5 rounded-2xl min-w-[220px]" id="hint-box">
            <HelpCircle className="w-5 h-5 text-emerald-500 shrink-0" />
            <div className="flex-grow">
              <div className="text-[9px] font-bold text-emerald-700/80 uppercase tracking-wider">단어 힌트 카테고리</div>
              {isHintRevealed ? (
                <div className="flex items-center gap-3 mt-0.5" id="hint-content-box">
                  <span className="text-sm font-bold text-slate-700" id="hint-text">
                    {currentWordItem.hint}
                  </span>
                  <button
                    onClick={() => setIsHintRevealed(false)}
                    className="text-[10px] text-emerald-700 hover:text-emerald-900 font-semibold flex items-center gap-0.5 bg-emerald-100/40 hover:bg-emerald-100 px-1.5 py-0.5 rounded cursor-pointer transition-all border border-emerald-200/40"
                    id="hide-hint-btn"
                    title="힌트 숨기기"
                  >
                    <EyeOff className="w-3 h-3" />
                    숨기기
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsHintRevealed(true)}
                  className="mt-0.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100/40 px-2.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1 shadow-sm border border-emerald-200/30"
                  id="reveal-hint-btn"
                  title="힌트 보기"
                >
                  <Eye className="w-3.5 h-3.5" />
                  힌트 보기
                </button>
              )}
            </div>
          </div>

          {/* Life attempts remaining */}
          <div className="flex items-center gap-3 bg-stone-50 border border-stone-100 px-4 py-2.5 rounded-2xl self-start sm:self-auto" id="attempts-box">
            <div className="text-right">
              <div className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">남은 기회</div>
              <div className="text-xs font-extrabold text-slate-700" id="attempts-text">
                {remainingAttempts} / 7회
              </div>
            </div>
            
            {/* Cute hearts row */}
            <div className="flex gap-1" id="hearts-container">
              {Array.from({ length: 7 }).map((_, index) => {
                const isActive = index < remainingAttempts;
                return (
                  <Heart
                    key={index}
                    id={`heart-icon-${index}`}
                    className={`w-4 h-4 transition-all duration-300 ${
                      isActive 
                        ? 'text-rose-500 fill-rose-500/80 drop-shadow-[0_2px_4px_rgba(244,63,94,0.3)] scale-100' 
                        : 'text-stone-200 fill-transparent scale-90'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Drawing & Output Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-4" id="visual-section">
          {/* Hangman SVG Drawing */}
          <div className="md:col-span-5 flex justify-center">
            <HangmanDrawing remainingAttempts={remainingAttempts} />
          </div>

          {/* Word Reveal Display & Status Info */}
          <div className="md:col-span-7 flex flex-col justify-center">
            <WordDisplay 
              word={currentWordItem.word} 
              guessedLetters={guessedLetters} 
              revealAll={gameStatus !== 'playing'}
            />

            {/* Cozy speech dialogue bubble from Mascot */}
            <AnimatePresence mode="wait">
              <motion.div
                key={message}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="flex items-start gap-3.5 p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100/50 mt-4 shadow-sm"
                id="message-banner"
              >
                {/* Cute tiny round Mascot logo inside dialog */}
                <div className="w-9 h-9 rounded-full bg-[#7cec6c] border border-[#43b833] flex items-center justify-center relative overflow-hidden shrink-0 shadow-sm">
                  <div className="absolute top-0.5 w-1 h-2 bg-[#22c55e] rounded-full" />
                  <div className="w-5 h-5 rounded-full bg-[#7cec6c] flex items-center justify-center gap-1 mt-1.5 relative">
                    <div className="w-0.5 h-0.5 bg-slate-900 rounded-full" />
                    <div className="w-0.5 h-0.5 bg-slate-900 rounded-full" />
                    <div className="absolute bottom-0 w-1.5 h-1 bg-pink-400 rounded-full" />
                  </div>
                </div>

                <div className="flex-grow flex flex-col">
                  <span className="text-[10px] font-bold text-emerald-700/80 uppercase tracking-wider mb-0.5">라임이 💬</span>
                  <span className="text-sm font-semibold text-slate-700 leading-normal">{message}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Alphabet keyboard picker */}
        <div className="border-t border-stone-100 pt-5 mt-5" id="keyboard-section">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 text-center sm:text-left">
            알파벳 추측 (A-Z)
          </div>
          <Keyboard 
            word={currentWordItem.word}
            guessedLetters={guessedLetters}
            disabled={gameStatus !== 'playing'}
            onSelectLetter={handleSelectLetter}
          />
        </div>

        {/* Footer info: used letters & quick start button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-5 pt-4 border-t border-stone-100" id="footer-section">
          <div className="flex flex-col" id="used-letters-box">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
              사용한 알파벳
            </div>
            <div className="flex flex-wrap gap-1.5 min-h-[24px]">
              {guessedLetters.length === 0 ? (
                <span className="text-xs text-stone-400 italic">아직 선택된 알파벳이 없습니다.</span>
              ) : (
                guessedLetters.map((letter) => {
                  const isCorrect = currentWordItem.word.includes(letter);
                  return (
                    <span
                      key={letter}
                      className={`inline-flex items-center justify-center px-2 py-0.5 rounded text-xs font-mono font-bold border transition-colors ${
                        isCorrect
                          ? 'bg-emerald-50 text-emerald-600 border-emerald-200/50'
                          : 'bg-rose-50 text-rose-500 border-rose-200/40'
                      }`}
                    >
                      {letter}
                    </span>
                  );
                })
              )}
            </div>
          </div>

          {/* New Game Trigger Button styled like the solid Lime consultation apply button */}
          <motion.button
            id="new-game-btn"
            onClick={startNewGame}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex items-center justify-center gap-2 bg-[#6bd35f] hover:bg-[#59c34d] text-white font-bold py-3 px-6 rounded-2xl shadow-[0_4px_14px_rgba(107,211,95,0.3)] hover:shadow-[0_6px_20px_rgba(107,211,95,0.4)] border border-[#52bd47]/40 transition-all text-sm self-stretch sm:self-auto cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            새 게임
          </motion.button>
        </div>

      </main>

      {/* External Info Footer */}
      <footer className="text-center text-xs text-slate-400 relative z-10" id="external-footer">
        © 2026 영어 단어 행맨. 모든 권리 보유.
      </footer>
    </div>
  );
}
