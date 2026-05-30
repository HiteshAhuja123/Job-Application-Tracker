'use client';

import { StatusBadge } from './StatusBadge';
import { STATUS_PROGRESSION, TERMINAL_STATUSES } from '@/lib/constants';
import type { Application } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format, parseISO, isToday, isPast } from 'date-fns';
import { MapPin, ArrowRight, CalendarClock, ExternalLink } from 'lucide-react';

interface ApplicationCardProps {
  application: Application;
  onOpen: (app: Application) => void;
  onAdvanceStatus: (app: Application) => void;
}

function nextStatus(app: Application) {
  const idx = STATUS_PROGRESSION.indexOf(app.status);
  if (idx === -1 || idx >= STATUS_PROGRESSION.length - 1) return null;
  return STATUS_PROGRESSION[idx + 1];
}

export function ApplicationCard({ application: app, onOpen, onAdvanceStatus }: ApplicationCardProps) {
  const next = nextStatus(app);
  const isTerminal = TERMINAL_STATUSES.includes(app.status);

  const actionDateOverdue =
    app.next_action_date &&
    isPast(parseISO(app.next_action_date)) &&
    !isToday(parseISO(app.next_action_date));

  const actionDateToday =
    app.next_action_date && isToday(parseISO(app.next_action_date));

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(app)}
      onKeyDown={(e) => e.key === 'Enter' && onOpen(app)}
      className="group relative rounded-2xl border bg-card p-4 shadow-sm transition-all hover:shadow-md hover:border-primary/20 active:scale-[0.99] cursor-pointer"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="min-w-0">
          <p className="font-semibold text-sm leading-tight truncate">{app.company}</p>
          <p className="text-sm text-muted-foreground truncate mt-0.5">{app.role}</p>
        </div>
        <StatusBadge status={app.status} className="shrink-0 mt-0.5" />
      </div>

      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground mb-3">
        {(app.location_city || app.location_mode) && (
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" />
            {[app.location_city, app.location_mode].filter(Boolean).join(' · ')}
          </span>
        )}
        {app.source && <span>{app.source}</span>}
        {app.date_applied && (
          <span>Applied {format(parseISO(app.date_applied), 'd MMM')}</span>
        )}
      </div>

      {/* Next action */}
      {(app.next_action || app.next_action_date) && (
        <div
          className={cn(
            'flex items-center gap-1.5 text-xs rounded-lg px-2.5 py-1.5 mb-3',
            actionDateOverdue
              ? 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'
              : actionDateToday
              ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400'
              : 'bg-muted text-muted-foreground'
          )}
        >
          <CalendarClock className="w-3 h-3 shrink-0" />
          <span className="truncate">{app.next_action}</span>
          {app.next_action_date && (
            <span className="ml-auto shrink-0 font-medium">
              {format(parseISO(app.next_action_date), 'd MMM')}
            </span>
          )}
        </div>
      )}

      {/* Footer: advance button */}
      {!isTerminal && next && (
        <button
          onClick={(e) => { e.stopPropagation(); onAdvanceStatus(app); }}
          className="flex items-center gap-1 text-xs text-primary font-medium hover:underline"
          aria-label={`Move to ${next}`}
        >
          <ArrowRight className="w-3.5 h-3.5" />
          Move to {next}
        </button>
      )}

      {app.jd_link && (
        <a
          href={app.jd_link}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Open JD"
        >
          <ExternalLink className="w-3.5 h-3.5 text-muted-foreground hover:text-primary" />
        </a>
      )}
    </div>
  );
}
