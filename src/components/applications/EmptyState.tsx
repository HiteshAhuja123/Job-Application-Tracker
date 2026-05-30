import { BriefcaseIcon, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface EmptyStateProps {
  hasFilters: boolean;
  onAdd: () => void;
  onClear: () => void;
}

export function EmptyState({ hasFilters, onAdd, onClear }: EmptyStateProps) {
  if (hasFilters) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-center">
        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
          <SearchX className="w-6 h-6 text-muted-foreground" />
        </div>
        <p className="font-medium text-sm">No applications match your filters</p>
        <p className="text-xs text-muted-foreground">Try adjusting your search or filters</p>
        <Button variant="outline" size="sm" onClick={onClear}>Clear filters</Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
        <BriefcaseIcon className="w-8 h-8 text-primary" />
      </div>
      <div className="space-y-1">
        <p className="font-semibold">No applications yet</p>
        <p className="text-sm text-muted-foreground max-w-xs">
          Start tracking your job search. Tap + to add your first application.
        </p>
      </div>
      <Button onClick={onAdd}>Add first application</Button>
    </div>
  );
}
