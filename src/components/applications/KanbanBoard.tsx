'use client';

import { useCallback, useMemo } from 'react';
import { DragDropContext, type DropResult } from '@hello-pangea/dnd';
import { KanbanColumn } from './KanbanColumn';
import { APPLICATION_STATUSES, STATUS_PROGRESSION } from '@/lib/constants';
import type { Application, ApplicationStatus } from '@/lib/types';

interface KanbanBoardProps {
  applications: Application[];
  onOpen: (app: Application) => void;
  onUpdate: (id: string, payload: Partial<Application>) => Promise<boolean>;
}

export function KanbanBoard({ applications, onOpen, onUpdate }: KanbanBoardProps) {
  // Group applications by status
  const columns = useMemo(() => {
    const map = new Map<ApplicationStatus, Application[]>();
    APPLICATION_STATUSES.forEach(s => map.set(s, []));
    applications.forEach(app => {
      const col = map.get(app.status);
      if (col) col.push(app);
    });
    return map;
  }, [applications]);

  const handleDragEnd = useCallback((result: DropResult) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId) return;

    const newStatus = destination.droppableId as ApplicationStatus;
    onUpdate(draggableId, { status: newStatus });
  }, [onUpdate]);

  function handleAdvanceStatus(app: Application) {
    const idx = STATUS_PROGRESSION.indexOf(app.status);
    if (idx === -1 || idx >= STATUS_PROGRESSION.length - 1) return;
    onUpdate(app.id, { status: STATUS_PROGRESSION[idx + 1] });
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="flex gap-3 overflow-x-auto px-4 py-5 pb-6 h-[calc(100dvh-8rem)] overscroll-x-contain">
        {APPLICATION_STATUSES.map(status => (
          <KanbanColumn
            key={status}
            status={status}
            applications={columns.get(status) ?? []}
            onOpen={onOpen}
            onAdvanceStatus={handleAdvanceStatus}
          />
        ))}
      </div>
    </DragDropContext>
  );
}
