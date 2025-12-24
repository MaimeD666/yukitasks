import { useState, useEffect } from 'react';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  onSnapshot,
  where 
} from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { db, auth } from '../firebase'; // Импорт твоих настроек
import { format } from 'date-fns';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Чтобы не мигало пустотой

  // 1. Слушаем: кто вошел?
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setTasks([]); // Если вышел - очищаем
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // 2. Слушаем базу данных (только если юзер есть)
  useEffect(() => {
    if (!user) return;

    setLoading(true);
    // Ссылка на коллекцию: users -> [USER_ID] -> tasks
    // Так у каждого юзера свои задачи
    const q = query(collection(db, 'users', user.uid, 'tasks'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loadedTasks = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setTasks(loadedTasks);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  // --- CRUD ОПЕРАЦИИ ЧЕРЕЗ FIRESTORE ---

  const addTask = async (details) => {
    if (!user) return;
    await addDoc(collection(db, 'users', user.uid, 'tasks'), {
      title: details.title,
      desc: details.desc || '',
      time: details.time || null,
      date: format(selectedDate, 'yyyy-MM-dd'),
      completed: false,
      createdAt: Date.now()
    });
  };

  const toggleTask = async (id) => {
    if (!user) return;
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    
    const taskRef = doc(db, 'users', user.uid, 'tasks', id);
    await updateDoc(taskRef, { completed: !task.completed });
  };

  const removeTask = async (id) => {
    if (!user) return;
    const taskRef = doc(db, 'users', user.uid, 'tasks', id);
    await deleteDoc(taskRef);
  };

  // --- ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ (без изменений логики) ---

  const getDayTasks = () => {
    const targetDate = format(selectedDate, 'yyyy-MM-dd');
    return tasks
      .filter(t => t.date === targetDate)
      .sort((a, b) => {
        if (!a.time) return 1; 
        if (!b.time) return -1;
        return a.time.localeCompare(b.time);
      });
  };

  const getDayStatus = (dateObj) => {
    const dateStr = format(dateObj, 'yyyy-MM-dd');
    const dayTasks = tasks.filter(t => t.date === dateStr);
    if (dayTasks.length === 0) return 'empty';
    const completed = dayTasks.filter(t => t.completed).length;
    if (completed === 0) return 'failed';
    if (completed === dayTasks.length) return 'success';
    return 'progress';
  };

  return { 
    tasks, 
    loading, // Экспортируем статус загрузки
    user,    // Экспортируем юзера
    selectedDate, 
    setSelectedDate, 
    addTask, 
    toggleTask, 
    removeTask,
    getDayTasks, 
    getDayStatus 
  };
};