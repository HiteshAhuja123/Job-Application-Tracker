'use client';

import { useEffect, useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { ApplicationForm } from './ApplicationForm';
import type { Application, ApplicationInsert } from '@/lib/types';

interface ApplicationFormSheetProps {
  open: boolean;
  application: Application | null;
  onClose: () => void;
  onSubmit: (payload: ApplicationInsert) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
}

function useIsMobile() {
  const [mobile, setMobile] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    setMobile(!mq.matches);
    const handler = (e: MediaQueryListEvent) => setMobile(!e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return mobile;
}

export function ApplicationFormSheet({
  open, application, onClose, onSubmit, onDelete,
}: ApplicationFormSheetProps) {
  const isMobile = useIsMobile();
  const isEdit = !!application;

  async function handleDelete() {
    if (!application) return;
    const ok = await onDelete(application.id);
    if (ok) onClose();
  }

  return (
    <Sheet open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <SheetContent
        side={isMobile ? 'bottom' : 'right'}
        showCloseButton={false}
        className={
          isMobile
            // Fixed height so flex children (scrollable body + sticky footer) work correctly
            ? 'h-[92dvh] rounded-t-2xl p-0 flex flex-col'
            : 'h-full w-full sm:max-w-md p-0 flex flex-col'
        }
      >
        <SheetHeader className="px-4 pt-4 pb-2 shrink-0">
          {isMobile && (
            <div className="w-10 h-1 rounded-full bg-muted-foreground/20 mx-auto mb-2" />
          )}
          <SheetTitle>
            {isEdit ? `${application!.company} — ${application!.role}` : 'New application'}
          </SheetTitle>
        </SheetHeader>

        {/* Form fills remaining space; footer is pinned inside the form */}
        <ApplicationForm
          application={application}
          onSubmit={onSubmit}
          onDelete={isEdit ? handleDelete : undefined}
          onClose={onClose}
        />
      </SheetContent>
    </Sheet>
  );
}
