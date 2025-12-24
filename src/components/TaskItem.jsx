import { Clock, Info, Check } from 'lucide-react';

export const TaskItem = ({ task, onToggle, onOpenDetails }) => {
  return (
    <div 
      className={`
        mx-2 mb-3 p-4 rounded-2xl border transition-all select-none relative group duration-300
        ${task.completed 
          ? 'bg-neutral-900/50 border-neutral-800/50' // Выполнено: уходит в тень, матовый
          : 'bg-card border-neutral-800' // Активно: обычная карточка
        }
      `}
    >
      <div className="flex items-center gap-4">
        
        {/* Чекбокс: Матовый, спокойный */}
        <div 
          onClick={() => onToggle(task.id)}
          className={`
            w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center transition-all cursor-pointer border
            ${task.completed 
              ? 'bg-emerald-700/80 border-transparent text-white/90' // Матовый изумруд
              : 'bg-neutral-800/50 border-neutral-700 text-transparent hover:border-neutral-500'
            }
          `}
        >
          <Check size={20} strokeWidth={3} />
        </div>

        {/* Контент */}
        <div className="flex-1 min-w-0" onClick={() => onToggle(task.id)}>
          <div className={`text-lg font-medium truncate transition-colors duration-300 ${task.completed ? 'text-neutral-500' : 'text-txt'}`}>
            {task.title}
          </div>
          
          {/* Плашка времени */}
          {task.time && (
            <div className={`
              inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-md text-xs font-medium tracking-wide
              ${task.completed ? 'text-neutral-600 bg-transparent p-0' : 'text-blue-200/70 bg-blue-900/20'}
            `}>
              <Clock size={12} />
              {task.time}
            </div>
          )}
        </div>

        {/* Кнопка подробностей: Минимализм */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onOpenDetails(task);
          }}
          className="p-3 text-neutral-600 hover:text-neutral-300 rounded-xl transition-colors active:scale-95"
        >
          <Info size={20} />
        </button>

      </div>
    </div>
  );
};