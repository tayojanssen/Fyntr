import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Wallet, CreditCard, History, Settings, LogOut, Menu, X, TrendingUp, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export const Layout: React.FC = () => {
  const { logout, user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/analytics', icon: TrendingUp, label: 'Analytics' },
    { to: '/assets', icon: Wallet, label: 'Assets' },
    { to: '/debts', icon: CreditCard, label: 'Debts' },
    { to: '/snapshots', icon: History, label: 'History' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
      {/* Mobile Header */}
      <div className="md:hidden bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 p-4 flex justify-between items-center sticky top-0 z-40">
        <div className="flex items-center gap-2">
            <div className="bg-gradient-to-tr from-cyan-500 to-blue-600 p-1.5 rounded-lg shadow-md">
                <Wallet size={18} className="text-white" />
            </div>
            <h1 className="text-xl font-bold font-display tracking-tight text-slate-900 dark:text-white">Fyntr</h1>
        </div>
        <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="p-2 text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-white transition-colors">
                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-white transition-colors">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transform transition-transform duration-300 ease-out shadow-2xl md:shadow-none
        md:translate-x-0 md:static md:h-screen
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
            <div className="p-8">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                    <div className="bg-gradient-to-tr from-cyan-500 to-blue-600 p-2 rounded-xl shadow-lg shadow-cyan-500/20">
                        <Wallet size={24} className="text-white" />
                    </div>
                    <h1 className="text-2xl font-bold font-display tracking-tight text-slate-900 dark:text-white">Fyntr</h1>
                </div>
                {/* Desktop Theme Toggle */}
                <button 
                    onClick={toggleTheme} 
                    className="hidden md:block p-2 text-slate-400 hover:text-cyan-600 dark:hover:text-white transition-colors"
                    title="Toggle Theme"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>
            </div>
            <p className="text-[10px] text-slate-500 uppercase tracking-[0.2em] pl-1 font-semibold truncate">
                {user?.name || 'Private Wealth'}
            </p>
            </div>

            <nav className="flex-1 px-4 space-y-1 mt-2 overflow-y-auto">
            {navItems.map((item) => (
                <NavLink
                key={item.to}
                to={item.to}
                onClick={handleNavClick}
                className={({ isActive }) => `
                    flex items-center gap-3 px-5 py-3.5 rounded-xl text-sm font-medium transition-all duration-200 group relative overflow-hidden
                    ${isActive 
                    ? 'text-white bg-slate-900 dark:bg-slate-800 shadow-md' 
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                    }
                `}
                >
                {({ isActive }) => (
                    <>
                    <div className={`absolute left-0 top-0 bottom-0 w-1 bg-cyan-500 transition-opacity duration-200 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                    <item.icon size={20} className={`transition-transform duration-300 ${isActive ? 'scale-110 text-cyan-400' : 'group-hover:scale-110'}`} />
                    <span className="relative z-10">{item.label}</span>
                    </>
                )}
                </NavLink>
            ))}
            </nav>

            <div className="p-6 mt-auto border-t border-slate-200 dark:border-slate-800/50 bg-slate-50 dark:bg-transparent">
            <button 
                onClick={logout}
                className="flex items-center gap-3 px-5 py-3.5 w-full text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded-xl text-sm font-medium transition-all group"
            >
                <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
                Logout
            </button>
            
            <div className="mt-8 text-center opacity-40 hover:opacity-100 transition-opacity duration-500">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold font-display">Made by Tayo</p>
            </div>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-10 overflow-y-auto h-auto md:h-screen bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
        <div className="max-w-7xl mx-auto pb-20 md:pb-0 animate-fade-in">
          <Outlet />
        </div>
      </main>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};