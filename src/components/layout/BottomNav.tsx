'use client';

import { List, LayoutGrid, BarChart2 } from 'lucide-react';
import type { ViewMode } from '@/lib/types';
import { cn } from '@/lib/utils';

interface BottomNavProps {
  view: ViewMode;
  onViewChange: (v: ViewMode) => void;
}

const TABS: { id: ViewMode; label: string; Icon: React.FC<{ className?: string }> }[] = [
  { id: 'list',      label: 'List',      Icon: ({ className }) => <List className={className} /> },
  { id: 'kanban',    label: 'Board',     Icon: ({ className }) => <LayoutGrid className={className} /> },
  { id: 'dashboard', label: 'Dashboard', Icon: ({ className }) => <BarChart2 className={className} /> },
];

export function BottomNav({ view, onViewChange }: BottomNavProps) {
  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-0 inset-x-0 z-40 border-t bg-background/90 backdrop-blur-sm pb-safe"
    >
      <div className="mx-auto flex max-w-5xl">
        {TABS.map(({ id, label, Icon }) => {
          const active = view === id;
          return (
            <button
              key={id}
              onClick={() => onViewChange(id)}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex flex-1 flex-col items-center gap-0.5 py-2 text-xs font-medium transition-colors tap-target',
                active
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <Icon className={cn('w-5 h-5 transition-transform', active && 'scale-110')} />
              {label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
