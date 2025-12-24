import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';

const BACKUP_PHRASES = [
  "Entropy increases.",
  "Nothing matters, but nice job.",
  "Sisyphus is happy for you.",
  "Enjoy your dopamine hit.",
  "One step closer to the heat death of the universe.",
  "We live in a society.",
  "Bottom text.",
  "Ok.",
  "Time is a flat circle.",
];

export const CelebrationOverlay = ({ gifUrl, onClose }) => {
  const [text, setText] = useState('');
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  // Следим за размером окна
  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // 1. Загрузка текста
  useEffect(() => {
    if (gifUrl) {
      setText(''); // Сброс
      
      fetch('https://v2.jokeapi.dev/joke/Dark,Misc?blacklistFlags=nsfw,racist,sexist&type=single')
        .then(res => res.json())
        .then(data => {
          setText(data.joke || BACKUP_PHRASES[Math.floor(Math.random() * BACKUP_PHRASES.length)]);
        })
        .catch(() => {
          setText(BACKUP_PHRASES[Math.floor(Math.random() * BACKUP_PHRASES.length)]);
        });
    }
  }, [gifUrl]);

  // 2. Умный таймер
  useEffect(() => {
    if (gifUrl && text) {
      // 2 сек база + 80мс за символ. Минимум 3с, максимум 12с.
      const readingTime = Math.max(3000, Math.min(12000, 2000 + (text.length * 80)));
      
      const timer = setTimeout(() => {
        onClose();
      }, readingTime);

      return () => clearTimeout(timer);
    }
  }, [text, gifUrl, onClose]);

  return (
    <AnimatePresence>
      {gifUrl && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          // cursor-pointer дает понять, что можно кликнуть
          // onClick={onClose} срабатывает при клике ВЕЗДЕ
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm cursor-pointer"
          onClick={onClose} 
        >
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <Confetti
              width={windowSize.width}
              height={windowSize.height}
              numberOfPieces={200}
              recycle={false}
              gravity={0.2}
            />
          </div>

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 20 }}
            className="relative w-full max-w-md p-6 flex flex-col items-center z-10"
            // Мы убрали stopPropagation, так что клик сюда тоже закроет окно
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl pointer-events-none">
                <img 
                  src={gifUrl} 
                  alt="Vibe" 
                  className="w-full max-h-[50vh] object-cover" 
                />
            </div>

            <div className="mt-8 text-center px-4 pointer-events-none">
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="text-xl md:text-2xl font-medium text-white tracking-wide leading-relaxed font-sans"
              >
                {text}
              </motion.p>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};