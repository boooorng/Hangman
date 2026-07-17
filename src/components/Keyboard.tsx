import { motion } from 'motion/react';

interface KeyboardProps {
  word: string;
  guessedLetters: string[];
  disabled: boolean;
  onSelectLetter: (letter: string) => void;
}

const ALPHABETS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function Keyboard({ word, guessedLetters, disabled, onSelectLetter }: KeyboardProps) {
  return (
    <div className="grid grid-cols-6 sm:grid-cols-7 md:grid-cols-9 gap-1.5 md:gap-2.5 max-w-2xl mx-auto py-4" id="keyboard-grid">
      {ALPHABETS.map((letter) => {
        const isGuessed = guessedLetters.includes(letter);
        const isCorrect = isGuessed && word.includes(letter);
        const isIncorrect = isGuessed && !word.includes(letter);

        let btnClasses = "flex items-center justify-center h-11 md:h-12 text-sm md:text-base font-bold font-mono rounded-xl border-2 transition-all duration-150 select-none ";
        
        if (isCorrect) {
          btnClasses += "bg-emerald-50 text-emerald-600 border-emerald-300 shadow-[0_3px_10px_rgba(34,197,94,0.12)] cursor-not-allowed";
        } else if (isIncorrect) {
          btnClasses += "bg-rose-50/60 text-rose-300 border-rose-100/80 line-through cursor-not-allowed opacity-60";
        } else if (disabled) {
          btnClasses += "bg-stone-100/50 text-stone-300 border-stone-100 cursor-not-allowed opacity-50";
        } else {
          btnClasses += "bg-white hover:bg-lime-50/50 border-stone-200 text-slate-700 hover:text-emerald-600 active:scale-95 hover:border-emerald-300 cursor-pointer shadow-sm hover:shadow";
        }

        return (
          <motion.button
            key={letter}
            id={`keyboard-btn-${letter}`}
            disabled={isGuessed || disabled}
            onClick={() => onSelectLetter(letter)}
            whileHover={!isGuessed && !disabled ? { scale: 1.05, y: -2 } : {}}
            whileTap={!isGuessed && !disabled ? { scale: 0.95 } : {}}
            className={btnClasses}
            title={isGuessed ? `${letter} (이미 사용함)` : letter}
          >
            {letter}
          </motion.button>
        );
      })}
    </div>
  );
}
