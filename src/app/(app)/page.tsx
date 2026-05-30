'use client';

import { useState } from 'react';
import { BottomNav } from '@/components/layout/BottomNav';
import { FloatingAddButton } from '@/components/layout/FloatingAddButton';
import { ListView } from '@/components/applications/ListView';
import { KanbanBoard } from '@/components/applications/KanbanBoard';
import { ApplicationFormSheet } from '@/components/applications/ApplicationFormSheet';
import { DeleteConfirmDialog } from '@/components/applications/DeleteConfirmDialog';
import { useApplications } from '@/hooks/useApplications';
import type { Application, ApplicationInsert, ViewMode } from '@/lib/types';

export default function AppPage() {
  const [view, setView] = useState<ViewMode>('list');

  // Form state: undefined = closed, null = new, Application = edit
  const [formApp, setFormApp] = useState<Application | null | undefined>(undefined);
  const [deleteApp, setDeleteApp] = useState<Application | null>(null);

  const { applications, loading, create, update, remove } = useApplications();

  function openForm(app: Application | null) { setFormApp(app); }
  function closeForm() { setFormApp(undefined); }

  async function handleSubmit(payload: ApplicationInsert): Promise<boolean> {
    if (formApp === null) {
      return !!(await create(payload));
    } else if (formApp) {
      return update(formApp.id, payload);
    }
    return false;
  }

  async function handleDelete(id: string): Promise<boolean> {
    return remove(id);
  }

  return (
    <>
      {view === 'list' && (
        <ListView
          applications={applications}
          loading={loading}
          onOpen={openForm}
          onUpdate={update}
          onDelete={(app) => setDeleteApp(app)}
        />
      )}
      {view === 'kanban' && (
        <KanbanBoard
          applications={applications}
          onOpen={openForm}
          onUpdate={update}
        />
      )}
      {view === 'dashboard' && <div className="mx-auto max-w-5xl px-4 py-16 text-center"><p className="text-muted-foreground text-sm">Dashboard — coming soon</p></div>}

      <BottomNav view={view} onViewChange={setView} />
      <FloatingAddButton onClick={() => openForm(null)} />

      {/* Add / Edit form */}
      <ApplicationFormSheet
        open={formApp !== undefined}
        application={formApp ?? null}
        onClose={closeForm}
        onSubmit={handleSubmit}
        onDelete={handleDelete}
      />

      {/* Delete confirmation */}
      <DeleteConfirmDialog
        application={deleteApp}
        onConfirm={handleDelete}
        onClose={() => setDeleteApp(null)}
      />
    </>
  );
}
