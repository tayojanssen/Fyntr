import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Wallet, ArrowRight, User, Mail, Lock } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const { login, signup } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const success = login(email, password);
      if (!success) setError('Invalid email or password');
    } else {
      if (!name) return setError('Name is required');
      const success = signup(email, password, name);
      if (!success) setError('Email already exists');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020617] text-slate-900 dark:text-slate-200 flex items-center justify-center p-4 relative overflow-hidden transition-colors duration-300">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-500/10 dark:bg-cyan-900/20 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 dark:bg-violet-900/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="bg-white dark:bg-slate-900/40 backdrop-blur-xl border border-slate-200 dark:border-slate-800/50 p-8 md:p-10 rounded-3xl shadow-2xl max-w-sm w-full text-center relative z-10 transition-colors">
        <div className="mx-auto w-16 h-16 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/30 transform hover:scale-105 transition-transform duration-500">
          <Wallet className="text-white drop-shadow-md" size={32} />
        </div>
        
        <h1 className="text-3xl font-bold font-display text-slate-900 dark:text-white mb-2 tracking-tight">Fyntr</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-8 text-sm font-medium tracking-wide uppercase">
            {isLogin ? 'Welcome Back' : 'Create Account'}
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {!isLogin && (
            <div className="relative group">
              <User className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" size={18} />
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 pl-12 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all dark:text-white text-slate-900 placeholder:text-slate-400"
                placeholder="Full Name"
                required
              />
            </div>
          )}
          
          <div className="relative group">
            <Mail className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" size={18} />
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 pl-12 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all dark:text-white text-slate-900 placeholder:text-slate-400"
              placeholder="Email Address"
              required
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-3.5 text-slate-400 group-focus-within:text-cyan-500 transition-colors" size={18} />
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-950/50 border border-slate-200 dark:border-slate-800 pl-12 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-cyan-500/50 outline-none transition-all dark:text-white text-slate-900 placeholder:text-slate-400"
              placeholder="Password"
              required
            />
          </div>

          {error && <p className="text-red-500 text-sm text-center font-medium">{error}</p>}

          <button className="w-full mt-4 bg-slate-900 dark:bg-gradient-to-r dark:from-cyan-600 dark:to-blue-600 hover:opacity-90 text-white py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 group">
            {isLogin ? 'Sign In' : 'Get Started'}
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800/50">
            <button 
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-white transition-colors font-medium"
            >
                {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </button>
        </div>
      </div>
    </div>
  );
};