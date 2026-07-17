import { motion } from 'motion/react';

interface WordDisplayProps {
  word: string;
  guessedLetters: string[];
  revealAll: boolean;
}

export default function WordDisplay({ word, guessedLetters, revealAll }: WordDisplayProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 md:gap-3 py-6" id="word-display-container">
      {word.split('').map((char, index) => {
        const isGuessed = guessedLetters.includes(char);
        const shouldReveal = isGuessed || revealAll;

        return (
          <div
            key={`${char}-${index}`}
            className={`relative flex flex-col items-center justify-center w-10 h-14 md:w-12 md:h-16 rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
              shouldReveal
                ? isGuessed
                  ? 'bg-emerald-50 border-emerald-400 shadow-[0_4px_12px_rgba(34,197,94,0.15)]'
                  : 'bg-rose-50 border-rose-400 shadow-[0_4px_12px_rgba(244,63,94,0.12)] animate-pulse'
                : 'bg-stone-50 border-stone-200 hover:border-lime-400/80 hover:bg-white shadow-sm'
            }`}
            id={`word-char-${index}`}
          >
            {shouldReveal ? (
              <motion.span
                initial={{ y: 25, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                className={`text-xl md:text-2xl font-bold font-mono tracking-tight ${
                  isGuessed 
                    ? 'text-emerald-600' 
                    : 'text-rose-500 font-extrabold'
                }`}
              >
                {char}
              </motion.span>
            ) : (
              <motion.span 
                animate={{ opacity: [0.4, 0.9, 0.4] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="text-sm font-bold text-stone-300 font-mono select-none"
              >
                ●
              </motion.span>
            )}
            
            {/* Visual Underline Accent with Color Coding */}
            <div
              className={`absolute bottom-0 left-0 w-full h-1.5 transition-all duration-300 ${
                shouldReveal 
                  ? isGuessed 
                    ? 'bg-emerald-500' 
                    : 'bg-rose-500' 
                  : 'bg-stone-200'
              }`}
            />
          </div>
        );
      })}
    </div>
  );
}
