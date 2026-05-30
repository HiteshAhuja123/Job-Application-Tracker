'use client';

import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FloatingAddButtonProps {
  onClick: () => void;
}

export function FloatingAddButton({ onClick }: FloatingAddButtonProps) {
  return (
    <Button
      onClick={onClick}
      size="icon"
      aria-label="Add application"
      className="fixed bottom-20 right-4 z-50 h-14 w-14 rounded-full shadow-lg shadow-primary/25 transition-transform active:scale-95 hover:scale-105"
    >
      <Plus className="w-6 h-6" />
    </Button>
  );
}
