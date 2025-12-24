import { useState } from 'react';
import { X, Clock, AlignLeft, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const CreateTaskModal = ({ isOpen, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [time, setTime] = useState('');

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({ title, desc, time });
    setTitle(''); setDesc(''); setTime('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Фон (фэйд ин/аут) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
            onClick={onClose} 
          />
          
          {/* Карточка (выезжает снизу) */}
          <div className="fixed inset-0 z-50 flex items-end justify-center pointer-events-none">
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-card w-full max-w-md rounded-t-3xl p-6 pointer-events-auto border-t border-neutral-800 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Новая задача</h3>
                <button onClick={onClose} className="p-2 bg-neutral-800 rounded-full text-muted"><X size={20}/></button>
              </div>

              <input 
                autoFocus
                placeholder="Что нужно сделать?" 
                className="w-full bg-transparent text-2xl font-medium outline-none placeholder-neutral-600 mb-6 text-white"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4 bg-dark/50 p-4 rounded-2xl border border-neutral-800">
                  <AlignLeft className="text-muted mt-1" size={20} />
                  <textarea 
                    placeholder="Заметка (опционально)" 
                    className="w-full bg-transparent outline-none resize-none h-20 text-sm text-txt"
                    value={desc}
                    onChange={e => setDesc(e.target.value)}
                  />
                </div>

                <div className="flex items-center gap-4 bg-dark/50 p-4 rounded-2xl border border-neutral-800">
                  <Clock className={time ? "text-green-400" : "text-muted"} size={20} />
                  <input 
                    type="time" 
                    className="bg-transparent outline-none text-txt w-full"
                    value={time}
                    onChange={e => setTime(e.target.value)}
                  />
                </div>
              </div>

              <button 
                onClick={handleSave}
                className="w-full bg-white text-black font-bold py-4 rounded-2xl flex items-center justify-center gap-2 active:scale-95 transition-transform"
              >
                <Check size={20} />
                Создать задачу
              </button>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};