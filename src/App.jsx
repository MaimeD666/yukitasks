import { useState } from 'react';
import { addDays, subDays, format } from 'date-fns';
import { Plus, Loader2 } from 'lucide-react';
import { useDrag } from '@use-gesture/react';
import { motion, AnimatePresence } from 'framer-motion';

import { Header } from './components/Header';
import { TaskItem } from './components/TaskItem';
import { CreateTaskModal } from './components/CreateTaskModal';
import { CalendarModal } from './components/CalendarModal';
import { TaskDetailsModal } from './components/TaskDetailsModal';
import { CelebrationOverlay } from './components/CelebrationOverlay';
import { SuperCompletionOverlay } from './components/SuperCompletionOverlay';
import { LoginPage } from './components/LoginPage';
import { useTasks } from './hooks/useTasks';

function App() {
  const { 
    selectedDate, setSelectedDate, 
    addTask, toggleTask, removeTask, 
    getDayTasks, getDayStatus,
    user, loading 
  } = useTasks();

  const [isCreateOpen, setCreateOpen] = useState(false);
  const [isCalendarOpen, setCalendarOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [direction, setDirection] = useState(0);

  // Стейты анимаций
  const [celebrationGif, setCelebrationGif] = useState(null);
  const [isSuperCelebrationOpen, setSuperCelebrationOpen] = useState(false);

  // Получаем задачи (даже если пусто, это безопасный массив)
  const tasksForDay = getDayTasks();

  const handleToggleTask = async (id) => {
    toggleTask(id);
    const task = tasksForDay.find(t => t.id === id);
    
    if (task && !task.completed) {
      try {
        const response = await fetch("https://nekos.best/api/v2/happy");
        const data = await response.json();
        if (data.results && data.results[0]) {
          setCelebrationGif(data.results[0].url);
        }
      } catch (error) {
        console.error("No gif :(", error);
      }
    }
  };

  const handleCelebrationClose = () => {
    setCelebrationGif(null);
    const allDone = tasksForDay.length > 0 && tasksForDay.every(t => t.completed);

    if (allDone) {
      setTimeout(() => setSuperCelebrationOpen(true), 200);
    }
  };

  const changeDay = (newDirection) => {
    setDirection(newDirection);
    setTimeout(() => {
      if (newDirection === 1) setSelectedDate(curr => addDays(curr, 1));
      else setSelectedDate(curr => subDays(curr, 1));
    }, 10);
  };

  // --- ВАЖНО: Хуки вызываются ЗДЕСЬ, до return ---
  const bind = useDrag(({ swipe: [swipeX, swipeY], tap }) => {
    if (tap) return;
    if (swipeY === -1 && !isCreateOpen && !selectedTask) {
      setCreateOpen(true);
    }
    if (swipeX === -1) changeDay(1);
    if (swipeX === 1) changeDay(-1);
  }, {
    filterTaps: true,
    swipe: { distance: 50, velocity: 0.4 }
  });

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0, transition: { duration: 0.2 } })
  };

  // --- ТЕПЕРЬ МОЖНО ДЕЛАТЬ ПРОВЕРКИ ---

  // 1. Загрузка
  if (loading) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center text-white">
        <Loader2 size={48} className="animate-spin text-neutral-600" />
      </div>
    );
  }

  // 2. Логин
  if (!user) {
    return <LoginPage />;
  }

  // 3. Основной контент
  return (
    <div className="min-h-screen bg-dark text-txt flex justify-center font-sans overflow-hidden touch-none selection:bg-neutral-700">
      
      <div {...bind()} className="w-full max-w-md flex flex-col h-screen relative">
        
        <Header 
          selectedDate={selectedDate} 
          onDateClick={() => setCalendarOpen(true)}
          onReset={() => {
            const today = new Date();
            setDirection(today < selectedDate ? -1 : 1);
            setSelectedDate(today);
          }}
        />

        <div className="flex-1 overflow-hidden px-2 pt-2 relative">
          <AnimatePresence initial={false} custom={direction} mode='popLayout'>
            <motion.div
              key={format(selectedDate, 'yyyy-MM-dd')}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ type: "spring", stiffness: 260, damping: 25 }}
              className="flex flex-col w-full h-full"
            >
              {tasksForDay.length === 0 ? (
                <div className="h-[60vh] flex flex-col items-center justify-center text-muted opacity-50 select-none pointer-events-none">
                  <span className="text-6xl mb-4 grayscale">🗻</span>
                  <p className="font-medium tracking-wide">Пустота</p>
                </div>
              ) : (
                tasksForDay.map(task => (
                  <TaskItem 
                    key={task.id} 
                    task={task} 
                    onToggle={() => handleToggleTask(task.id)}
                    onOpenDetails={setSelectedTask}
                  />
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute bottom-8 right-6 z-40">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            onClick={() => setCreateOpen(true)}
            className="w-16 h-16 bg-card border border-neutral-700 rounded-2xl flex items-center justify-center text-white shadow-2xl shadow-black/50 group"
          >
            <Plus size={28} className="group-hover:rotate-90 transition-transform duration-300" />
          </motion.button>
        </div>

        {/* --- МОДАЛКИ И ЭФФЕКТЫ --- */}
        
        <CelebrationOverlay 
          gifUrl={celebrationGif} 
          onClose={handleCelebrationClose} 
        />

        <SuperCompletionOverlay 
          isOpen={isSuperCelebrationOpen}
          onClose={() => setSuperCelebrationOpen(false)}
        />

        <CreateTaskModal 
          isOpen={isCreateOpen} 
          onClose={() => setCreateOpen(false)} 
          onSave={addTask} 
        />
        
        <TaskDetailsModal 
          isOpen={!!selectedTask}
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onDelete={removeTask}
        />
        
        <CalendarModal 
          isOpen={isCalendarOpen} 
          onClose={() => setCalendarOpen(false)}
          selectedDate={selectedDate}
          onSelect={setSelectedDate}
          getDayStatus={getDayStatus}
        />

      </div>
    </div>
  );
}

export default App;