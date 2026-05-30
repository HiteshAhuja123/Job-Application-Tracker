'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import type { Application } from '@/lib/types';

interface DeleteConfirmDialogProps {
  application: Application | null;
  onConfirm: (id: string) => Promise<boolean>;
  onClose: () => void;
}

export function DeleteConfirmDialog({ application, onConfirm, onClose }: DeleteConfirmDialogProps) {
  const [busy, setBusy] = useState(false);

  async function handleConfirm() {
    if (!application) return;
    setBusy(true);
    const ok = await onConfirm(application.id);
    setBusy(false);
    if (ok) onClose();
  }

  return (
    <Dialog open={!!application} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Delete application?</DialogTitle>
          <DialogDescription>
            Remove <strong>{application?.company}</strong> — {application?.role}?
            This cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={busy}>Cancel</Button>
          <Button variant="destructive" onClick={handleConfirm} disabled={busy}>
            {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Delete'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
