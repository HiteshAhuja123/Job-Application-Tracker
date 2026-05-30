'use client';

import { Droppable } from '@hello-pangea/dnd';
import { KanbanCard } from './KanbanCard';
import { STATUS_COLOR } from '@/lib/constants';
import type { Application, ApplicationStatus } from '@/lib/types';
import { cn } from '@/lib/utils';

interface KanbanColumnProps {
  status: ApplicationStatus;
  applications: Application[];
  onOpen: (app: Application) => void;
  onAdvanceStatus: (app: Application) => void;
}

export function KanbanColumn({ status, applications, onOpen, onAdvanceStatus }: KanbanColumnProps) {
  return (
    <div className="flex flex-col w-[272px] shrink-0">
      {/* Column header */}
      <div className="flex items-center gap-2 px-1 mb-2">
        <span className={cn('inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium', STATUS_COLOR[status])}>
          {status}
        </span>
        <span className="text-xs text-muted-foreground font-medium">
          {applications.length}
        </span>
      </div>

      {/* Droppable area */}
      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={cn(
              'flex flex-col gap-2 flex-1 min-h-[120px] rounded-xl p-2 transition-colors',
              snapshot.isDraggingOver
                ? 'bg-primary/5 ring-2 ring-primary/20'
                : 'bg-muted/30'
            )}
          >
            {applications.map((app, index) => (
              <KanbanCard
                key={app.id}
                application={app}
                index={index}
                onOpen={onOpen}
                onAdvanceStatus={onAdvanceStatus}
              />
            ))}
            {provided.placeholder}

            {applications.length === 0 && !snapshot.isDraggingOver && (
              <div className="flex items-center justify-center h-16 text-xs text-muted-foreground/50 italic">
                Drop here
              </div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
}
