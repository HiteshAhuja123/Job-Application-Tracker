'use client';

import { useState } from 'react';
import { StatusBadge } from './StatusBadge';
import type { Application } from '@/lib/types';
import { format, parseISO, isToday, isPast } from 'date-fns';
import { Bell, ChevronDown, ChevronUp, X } from 'lucide-react';

interface NeedsAttentionBannerProps {
  items: Application[];
  onOpen: (app: Application) => void;
}

function reason(app: Application): string {
  if (app.next_action_date) {
    const d = parseISO(app.next_action_date);
    if (isPast(d) && !isToday(d)) return 'Overdue';
    if (isToday(d)) return 'Due today';
  }
  if (app.status === 'Applied') return 'No update 5+ days';
  return 'Needs attention';
}

export function NeedsAttentionBanner({ items, onOpen }: NeedsAttentionBannerProps) {
  const [expanded, setExpanded] = useState(true);
  const [dismissed, setDismissed] = useState(false);

  if (!items.length || dismissed) return null;

  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50 dark:border-amber-800/40 dark:bg-amber-900/10 overflow-hidden">
      {/* Header row — div so dismiss button isn't nested inside the toggle button */}
      <div className="flex items-center px-4 py-3 gap-2">
        <Bell className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
        <button
          className="flex flex-1 items-center gap-2 text-left"
          onClick={() => setExpanded(e => !e)}
        >
          <span className="text-sm font-medium text-amber-800 dark:text-amber-300 flex-1">
            {items.length} item{items.length > 1 ? 's' : ''} need{items.length === 1 ? 's' : ''} attention
          </span>
          {expanded
            ? <ChevronUp className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            : <ChevronDown className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          }
        </button>
        <button
          onClick={() => setDismissed(true)}
          className="p-1 rounded hover:bg-amber-100 dark:hover:bg-amber-800/30 text-amber-600 dark:text-amber-400 shrink-0"
          aria-label="Dismiss"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {expanded && (
        <div className="border-t border-amber-200 dark:border-amber-800/40 divide-y divide-amber-100 dark:divide-amber-800/20">
          {items.map((app) => (
            <button
              key={app.id}
              onClick={() => onOpen(app)}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-amber-100/60 dark:hover:bg-amber-800/20 transition-colors"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium truncate">{app.company}</p>
                <p className="text-xs text-muted-foreground truncate">{app.role}</p>
              </div>
              <StatusBadge status={app.status} size="sm" />
              <span className="text-xs text-amber-700 dark:text-amber-400 whitespace-nowrap shrink-0">
                {reason(app)}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
