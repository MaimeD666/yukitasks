import { X, Clock, AlignLeft, Calendar, CheckCircle2, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

export const TaskDetailsModal = ({ task, isOpen, onClose, onDelete }) => {
  if (!task) return null;

  const createdDate = new Date(task.id);

  const handleDelete = () => {
    onDelete(task.id);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-dark/80 z-50 backdrop-blur-sm"
            onClick={onClose} 
          />
          
          <div className="fixed inset-0 z-50 flex items-end justify-center pointer-events-none">
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-card w-full max-w-md rounded-t-3xl p-8 pointer-events-auto border-t border-neutral-800 shadow-2xl flex flex-col max-h-[90vh]"
            >
              {/* Хедер */}
              <div className="flex justify-between items-start mb-6 flex-shrink-0">
                <div className={`p-3 rounded-2xl transition-colors ${task.completed ? 'bg-emerald-900/20 text-emerald-600' : 'bg-neutral-800 text-muted'}`}>
                  <CheckCircle2 size={24} />
                </div>
                <button onClick={onClose} className="p-2 bg-neutral-800/50 rounded-full text-muted hover:text-white transition-colors"><X size={20}/></button>
              </div>

              {/* Скролл-контейнер для контента */}
              <div className="overflow-y-auto no-scrollbar flex-1">
                <h2 className={`text-2xl font-bold mb-8 leading-snug break-words ${task.completed ? 'text-neutral-400 line-through decoration-neutral-600' : 'text-white'}`}>
                  {task.title}
                </h2>

                <div className="space-y-4">
                  {task.time && (
                    <div className="flex items-center gap-4 p-4 bg-neutral-900/50 rounded-2xl border border-neutral-800/50">
                      <Clock className="text-neutral-400 flex-shrink-0" size={20} />
                      <div>
                        <p className="text-xs text-muted uppercase tracking-wider font-semibold">Время выполнения</p>
                        <p className="text-lg text-neutral-200">{task.time}</p>
                      </div>
                    </div>
                  )}

                  {task.desc && (
                    <div className="flex items-start gap-4 p-4 bg-neutral-900/50 rounded-2xl border border-neutral-800/50">
                      <AlignLeft className="text-neutral-400 mt-1 flex-shrink-0" size={20} />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-muted uppercase tracking-wider font-semibold mb-1">Заметка</p>
                        <p className="text-neutral-300 whitespace-pre-wrap leading-relaxed break-words">
                          {task.desc}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-4 p-4 rounded-2xl opacity-40 grayscale">
                    <Calendar className="text-muted flex-shrink-0" size={20} />
                    <div>
                      <p className="text-xs text-muted uppercase tracking-wider">Создано</p>
                      <p className="text-sm text-muted">
                        {format(createdDate, 'd MMMM HH:mm', { locale: ru })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Кнопка удаления (прижата к низу) */}
              <button 
                onClick={handleDelete}
                className="mt-8 w-full p-4 rounded-2xl bg-red-900/10 text-red-400 border border-red-900/20 flex items-center justify-center gap-2 hover:bg-red-900/20 active:scale-95 transition-all flex-shrink-0"
              >
                <Trash2 size={20} />
                <span>Удалить задачу</span>
              </button>

            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};