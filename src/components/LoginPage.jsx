import { useState } from 'react';
import { motion } from 'framer-motion';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { Lock, ArrowRight, Loader2, AlertCircle } from 'lucide-react';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signInWithEmailAndPassword(auth, email, password);
      // Джа пустит автоматически, App.jsx отреагирует на смену юзера
    } catch (err) {
      console.error(err);
      setError('Неверный ключ, ман. Попробуй еще.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-dark text-txt flex items-center justify-center p-6 selection:bg-neutral-700">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="w-full max-w-sm"
      >
        {/* Лого / Иконка */}
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-neutral-900/50 rounded-3xl flex items-center justify-center border border-neutral-800 shadow-2xl shadow-black/50">
            <span className="text-4xl grayscale">🗻</span>
          </div>
        </div>

        <div className="bg-card border border-neutral-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          
          <h2 className="text-2xl font-bold text-white mb-2 text-center">Вход в систему</h2>
          <p className="text-muted text-center mb-8 text-sm uppercase tracking-wider">Только для своих</p>

          <form onSubmit={handleLogin} className="space-y-4">
            
            {/* Поле Email */}
            <div className="space-y-2">
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-neutral-900/50 border border-neutral-800 rounded-2xl px-4 py-4 text-white placeholder-neutral-600 outline-none focus:border-neutral-600 transition-colors"
                required
              />
            </div>

            {/* Поле Пароль */}
            <div className="space-y-2">
              <input
                type="password"
                placeholder="Пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-neutral-900/50 border border-neutral-800 rounded-2xl px-4 py-4 text-white placeholder-neutral-600 outline-none focus:border-neutral-600 transition-colors"
                required
              />
            </div>

            {/* Ошибка */}
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-red-400 text-sm bg-red-900/10 p-3 rounded-xl border border-red-900/20"
              >
                <AlertCircle size={16} />
                {error}
              </motion.div>
            )}

            {/* Кнопка */}
            <button
              disabled={loading}
              className="w-full bg-white text-black font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-neutral-200 active:scale-95 transition-all disabled:opacity-70 disabled:pointer-events-none mt-4"
            >
              {loading ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <>
                  <span>Войти</span>
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>
        </div>
        
        <p className="text-center text-neutral-600 text-xs mt-8">
          Powered by React & Firebase <br/> 
          Created with vibes 0_0
        </p>

      </motion.div>
    </div>
  );
};