'use client';

import { Draggable } from '@hello-pangea/dnd';
import type { Application } from '@/lib/types';
import { STATUS_PROGRESSION, TERMINAL_STATUSES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { format, parseISO, isToday, isPast } from 'date-fns';
import { CalendarClock, ArrowRight, GripVertical } from 'lucide-react';

interface KanbanCardProps {
  application: Application;
  index: number;
  onOpen: (app: Application) => void;
  onAdvanceStatus: (app: Application) => void;
}

function nextStatus(app: Application) {
  const idx = STATUS_PROGRESSION.indexOf(app.status);
  if (idx === -1 || idx >= STATUS_PROGRESSION.length - 1) return null;
  return STATUS_PROGRESSION[idx + 1];
}

export function KanbanCard({ application: app, index, onOpen, onAdvanceStatus }: KanbanCardProps) {
  const next = nextStatus(app);
  const isTerminal = TERMINAL_STATUSES.includes(app.status);

  const actionOverdue =
    app.next_action_date &&
    isPast(parseISO(app.next_action_date)) &&
    !isToday(parseISO(app.next_action_date));

  const actionToday =
    app.next_action_date && isToday(parseISO(app.next_action_date));

  return (
    <Draggable draggableId={app.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={cn(
            'group rounded-xl border bg-card p-3 shadow-sm transition-shadow select-none',
            snapshot.isDragging && 'shadow-lg ring-2 ring-primary/30 rotate-1'
          )}
        >
          {/* Drag handle + title row */}
          <div className="flex items-start gap-2">
            <div
              {...provided.dragHandleProps}
              className="mt-0.5 shrink-0 text-muted-foreground/40 hover:text-muted-foreground cursor-grab active:cursor-grabbing"
              aria-label="Drag to reorder"
            >
              <GripVertical className="w-3.5 h-3.5" />
            </div>
            <button
              className="min-w-0 flex-1 text-left"
              onClick={() => onOpen(app)}
            >
              <p className="text-sm font-semibold leading-tight truncate">{app.company}</p>
              <p className="text-xs text-muted-foreground truncate mt-0.5">{app.role}</p>
            </button>
          </div>

          {/* Meta */}
          <div className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-[11px] text-muted-foreground pl-5">
            {app.source && <span>{app.source}</span>}
            {app.date_applied && (
              <span>{format(parseISO(app.date_applied), 'd MMM')}</span>
            )}
          </div>

          {/* Next action */}
          {(app.next_action || app.next_action_date) && (
            <div
              className={cn(
                'mt-2 ml-5 flex items-center gap-1 text-[11px] rounded-md px-2 py-1',
                actionOverdue
                  ? 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                  : actionToday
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

          {/* Advance button */}
          {!isTerminal && next && (
            <button
              onClick={(e) => { e.stopPropagation(); onAdvanceStatus(app); }}
              className="mt-2 ml-5 flex items-center gap-1 text-[11px] text-primary font-medium hover:underline"
            >
              <ArrowRight className="w-3 h-3" />
              {next}
            </button>
          )}
        </div>
      )}
    </Draggable>
  );
}
