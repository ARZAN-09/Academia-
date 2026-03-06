import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Calendar, CheckSquare, Wallet, FileText, User, Clock } from 'lucide-react';
import { cn } from '../utils/cn';
import { format } from 'date-fns';

export const BottomNav = () => {
  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Home' },
    { to: '/schedule', icon: Calendar, label: 'Schedule' },
    { to: '/tasks', icon: CheckSquare, label: 'Tasks' },
    { to: '/expenses', icon: Wallet, label: 'Wallet' },
    { to: '/notes', icon: FileText, label: 'Notes' },
    { to: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-zinc-950/80 backdrop-blur-xl border-t border-zinc-800 px-4 pt-2 pb-safe z-40">
      <div className="max-w-md mx-auto flex items-center justify-between pb-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex flex-col items-center gap-1 p-2 rounded-xl transition-all',
                isActive ? 'text-indigo-500' : 'text-zinc-500'
              )
            }
          >
            <Icon className="w-6 h-6" />
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black text-zinc-100 pb-24 selection:bg-indigo-500/30">
      <div className="max-w-md mx-auto px-4 pt-6">
        <header className="flex items-center justify-between mb-8 px-1">
          <div className="flex flex-col">
            <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest">
              {format(currentTime, 'EEEE, MMMM do')}
            </span>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-indigo-500" />
              <span className="text-lg font-bold tracking-tight">
                {format(currentTime, 'HH:mm:ss')}
              </span>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center">
            <User className="w-5 h-5 text-indigo-400" />
          </div>
        </header>
        {children}
      </div>
      <BottomNav />
    </div>
  );
};
