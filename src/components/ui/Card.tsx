import React from 'react';
import { cn } from '../../utils/cn';

export const Card = ({ children, className, ...props }: any) => {
  return (
    <div
      className={cn(
        'bg-zinc-900/50 border border-zinc-800 rounded-2xl p-4 backdrop-blur-sm',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn('mb-4', className)}>{children}</div>
);

export const CardTitle = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <h3 className={cn('text-lg font-semibold text-zinc-100', className)}>{children}</h3>
);

export const CardDescription = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <p className={cn('text-sm text-zinc-400', className)}>{children}</p>
);
