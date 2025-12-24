import { format, isSameDay } from 'date-fns';
import { ru } from 'date-fns/locale';
import { RotateCcw, Calendar as CalIcon } from 'lucide-react';

export const Header = ({ selectedDate, onDateClick, onReset }) => {
  const isToday = isSameDay(selectedDate, new Date());

  return (
    <div className="pt-8 pb-6 px-6 flex items-end justify-between transition-all duration-300">
      
      {/* Левая часть: Дата/Время */}
      <div onClick={onDateClick} className="flex flex-col cursor-pointer active:opacity-70 transition-opacity">
        {isToday ? (
          <>
            <h1 className="text-6xl font-medium tracking-tighter leading-none mb-2">
              {format(new Date(), 'HH:mm')}
            </h1>
            <div className="flex items-center gap-2 text-muted">
              <CalIcon size={16} />
              <p className="text-sm font-medium uppercase tracking-wider">
                {format(new Date(), 'd MMMM', { locale: ru })}
              </p>
            </div>
          </>
        ) : (
          <div className="animate-in slide-in-from-left-4 fade-in duration-300">
            <h2 className="text-4xl font-bold text-white mb-1">
              {format(selectedDate, 'd MMMM', { locale: ru })}
            </h2>
            <p className="text-muted text-sm uppercase tracking-wider">
              {format(selectedDate, 'EEEE', { locale: ru })}
            </p>
          </div>
        )}
      </div>

      {/* Правая часть: Кнопка "Домой" (появляется если не сегодня) */}
      {!isToday && (
        <button 
          onClick={onReset}
          className="h-12 w-12 bg-neutral-800 rounded-2xl flex items-center justify-center text-white active:scale-95 transition-all animate-in zoom-in duration-300 border border-neutral-700"
        >
          <RotateCcw size={20} />
        </button>
      )}
    </div>
  );
};