import { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, startOfWeek, endOfWeek, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { ru } from 'date-fns/locale';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export const CalendarModal = ({ isOpen, onClose, selectedDate, onSelect, getDayStatus }) => {
  // Локальный стейт для просмотра месяцев (чтобы можно было листать, не меняя выбранную дату)
  const [viewDate, setViewDate] = useState(selectedDate);

  // Синхронизируем при открытии
  useEffect(() => {
    if (isOpen) setViewDate(selectedDate);
  }, [isOpen, selectedDate]);

  if (!isOpen) return null;

  const start = startOfWeek(startOfMonth(viewDate), { weekStartsOn: 1 });
  const end = endOfWeek(endOfMonth(viewDate), { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start, end });

  const nextMonth = () => setViewDate(addMonths(viewDate, 1));
  const prevMonth = () => setViewDate(subMonths(viewDate, 1));

  const getColorClass = (day) => {
    const status = getDayStatus(day);
    const isSelected = isSameDay(day, selectedDate);
    const isCurrentMonth = isSameMonth(day, viewDate);
    
    // База: Прямоугольник со скруглением (не круг!)
    let base = "w-full aspect-square flex flex-col items-center justify-center rounded-xl text-lg font-medium transition-all relative ";
    
    if (!isCurrentMonth) return base + "opacity-20 text-muted"; // Чужой месяц
    
    if (isSelected) return base + "bg-white text-black shadow-lg shadow-white/10 scale-105 z-10"; // Выбранный

    // Статусы
    switch (status) {
        case 'empty': return base + "bg-neutral-900 text-neutral-400 border border-neutral-800"; 
        case 'failed': return base + "bg-red-900/20 text-red-500 border border-red-900/30";
        case 'success': return base + "bg-green-900/20 text-green-400 border border-green-900/30";
        case 'progress': return base + "bg-yellow-900/20 text-yellow-400 border border-yellow-900/30";
        default: return base;
    }
  };

  return (
    <div className="fixed inset-0 bg-dark/95 backdrop-blur-xl z-50 flex flex-col animate-in fade-in zoom-in-95 duration-200">
      
      {/* Хедер календаря */}
      <div className="flex justify-between items-center p-6 pt-8">
        <h2 className="text-2xl font-bold capitalize text-white">
          {format(viewDate, 'LLLL yyyy', { locale: ru })}
        </h2>
        
        <div className="flex gap-2">
           {/* Навигация */}
          <button onClick={prevMonth} className="p-3 bg-neutral-800 rounded-xl active:bg-neutral-700 transition-colors"><ChevronLeft size={20}/></button>
          <button onClick={nextMonth} className="p-3 bg-neutral-800 rounded-xl active:bg-neutral-700 transition-colors"><ChevronRight size={20}/></button>
          <button onClick={onClose} className="p-3 bg-neutral-800 rounded-xl text-muted active:bg-neutral-700 ml-2"><X size={20}/></button>
        </div>
      </div>

      {/* Дни недели */}
      <div className="grid grid-cols-7 gap-2 px-4 mb-2">
        {['пн','вт','ср','чт','пт','сб','вс'].map(d => (
          <div key={d} className="text-muted text-xs uppercase text-center py-2 font-bold tracking-wider">{d}</div>
        ))}
      </div>
        
      {/* Сетка дней */}
      <div className="flex-1 overflow-y-auto px-4 pb-10">
        <div className="grid grid-cols-7 gap-2">
          {days.map(day => (
            <button 
              key={day.toString()} 
              onClick={() => { onSelect(day); onClose(); }}
              className={getColorClass(day)}
            >
              {format(day, 'd')}
              {/* Точка-индикатор задач (опционально, для красоты) */}
              {getDayStatus(day) !== 'empty' && !isSameDay(day, selectedDate) && isSameMonth(day, viewDate) && (
                 <div className="absolute bottom-2 w-1 h-1 rounded-full bg-current opacity-50" />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};