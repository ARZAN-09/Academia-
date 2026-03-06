import React from 'react';
import { cn } from '../../utils/cn';

export const Input = ({ label, error, icon: Icon, className, ...props }: any) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider ml-1">{label}</label>}
      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          className={cn(
            'w-full bg-zinc-900 border border-zinc-800 rounded-xl py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all',
            Icon ? 'pl-11 pr-4' : 'px-4',
            error && 'border-red-500 focus:ring-red-500/20 focus:border-red-500',
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-red-500 ml-1">{error}</p>}
    </div>
  );
};

export const Select = ({ label, error, className, children, ...props }: any) => {
  return (
    <div className="space-y-1.5 w-full">
      {label && <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider ml-1">{label}</label>}
      <select
        className={cn(
          'w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all appearance-none',
          error && 'border-red-500 focus:ring-red-500/20 focus:border-red-500',
          className
        )}
        {...props}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-500 ml-1">{error}</p>}
    </div>
  );
};
