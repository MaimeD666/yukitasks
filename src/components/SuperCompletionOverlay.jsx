import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';

// --- МАГИЯ VITE ---
// import.meta.env.BASE_URL сама подставит "/yukitasks/", если нужно.
const s = (path) => `${import.meta.env.BASE_URL}sounds/${path}`;

// ССЫЛКИ НА ФАЙЛЫ (Используем функцию s)
const AIRHORN_URL = s("airhorn.mp3");

const MUSIC_TRACKS = [
  s("aaaaaaaaaaaaaargh.mp3"),
  s("arab-funny.mp3"),
  s("doom-eternal-the-only-thing-they-fear-is-you.mp3"),
  s("drop-bass.mp3"),
  s("dubstep_-_one_two-o-mp3cut.mp3"),
  s("dubstep-levumba.mp3"),
  s("dubstep-meow.mp3"),
  s("dubstep-that-was-totally-made-by-me.mp3"),
  s("jojos-bizarre-adventure-ay-ay-ay-ay-_-sound-effect.mp3"),
  s("the-warmind.mp3")
];

export const SuperCompletionOverlay = ({ isOpen, onClose }) => {
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  const musicRef = useRef(null);
  const hornRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isOpen) {
      // --- 1. ГУДОК ---
      const horn = new Audio(AIRHORN_URL);
      horn.volume = 0.5;
      
      const playPromise = horn.play();
      if (playPromise !== undefined) {
        playPromise.catch(e => console.warn("Horn blocked (click needed):", e));
      }
      hornRef.current = horn;

      // --- 2. МУЗЫКА ---
      const randomTrack = MUSIC_TRACKS[Math.floor(Math.random() * MUSIC_TRACKS.length)];
      
      setTimeout(() => {
        const music = new Audio(randomTrack);
        music.volume = 0.6;
        music.loop = true;
        
        const musicPromise = music.play();
        if (musicPromise !== undefined) {
          musicPromise
            .then(() => {
              musicRef.current = music;
            })
            .catch(e => console.warn("Music blocked (click needed):", e));
        }
      }, 500);

    } else {
      // --- ОЧИСТКА ---
      if (musicRef.current) {
        musicRef.current.pause();
        musicRef.current = null;
      }
      if (hornRef.current) {
        hornRef.current.pause();
        hornRef.current = null;
      }
    }

    return () => {
      if (musicRef.current) musicRef.current.pause();
      if (hornRef.current) hornRef.current.pause();
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black cursor-pointer overflow-hidden touch-none"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
        >
          {/* Фон */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-red-900 opacity-60"
            animate={{ 
              backgroundPosition: ['0% 0%', '100% 100%'],
              scale: [1, 1.3, 1],
              filter: ['hue-rotate(0deg)', 'hue-rotate(360deg)']
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          />

          {/* Конфетти */}
          <div className="absolute inset-0 pointer-events-none">
            <Confetti
              width={windowSize.width}
              height={windowSize.height}
              numberOfPieces={1500} 
              gravity={0.4}
              initialVelocityY={30}
              colors={['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF']}
            />
          </div>

          {/* Вспышка */}
          <motion.div
            className="absolute inset-0 bg-white z-20 pointer-events-none"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />

          {/* Контент */}
          <motion.div
            className="z-30 relative flex flex-col items-center justify-center"
            initial={{ scale: 5, opacity: 0, rotate: -45 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 200, 
              damping: 12, 
              delay: 0.2 
            }}
          >
            <motion.h1 
              className="text-8xl md:text-9xl font-black text-white tracking-tighter italic drop-shadow-[0_0_60px_rgba(255,255,255,0.8)] select-none text-center leading-none"
              animate={{ 
                x: [-10, 10, -5, 5, 0], 
                y: [-10, 10, -5, 5, 0],
                scale: [1, 1.05, 0.95, 1]
              }}
              transition={{ 
                duration: 0.2, 
                repeat: Infinity,
                repeatType: "mirror" 
              }}
            >
              ALL
              <br/>
              DONE
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 100, scale: 0 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.8, type: "spring", bounce: 0.6 }}
              className="mt-12 text-5xl md:text-6xl font-black uppercase tracking-widest rotate-[-5deg] text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 drop-shadow-lg"
            >
              УУУ-ХУУ!!!
            </motion.p>
          </motion.div>

        </motion.div>
      )}
    </AnimatePresence>
  );
};