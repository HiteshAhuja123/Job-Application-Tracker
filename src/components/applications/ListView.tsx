'use client';

import { ApplicationCard } from './ApplicationCard';
import { ApplicationTable } from './ApplicationTable';
import { SearchFilterBar } from './SearchFilterBar';
import { NeedsAttentionBanner } from './NeedsAttentionBanner';
import { EmptyState } from './EmptyState';
import { Skeleton } from '@/components/ui/skeleton';
import { useFilters } from '@/hooks/useFilters';
import type { Application } from '@/lib/types';
import { STATUS_PROGRESSION } from '@/lib/constants';

interface ListViewProps {
  applications: Application[];
  loading: boolean;
  onOpen: (app: Application | null) => void;
  onUpdate: (id: string, payload: Partial<Application>) => Promise<boolean>;
  onDelete: (app: Application) => void;
}

function nextStatus(app: Application) {
  const idx = STATUS_PROGRESSION.indexOf(app.status);
  if (idx === -1 || idx >= STATUS_PROGRESSION.length - 1) return null;
  return STATUS_PROGRESSION[idx + 1];
}

function CardSkeletons() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="h-28 w-full rounded-2xl" />
      ))}
    </div>
  );
}

export function ListView({ applications, loading, onOpen, onUpdate, onDelete }: ListViewProps) {
  const {
    filters, filtered, attentionItems, hasActiveFilters,
    setSearch, toggleStatus, toggleSource, setSort, clearFilters,
  } = useFilters(applications);

  function handleAdvanceStatus(app: Application) {
    const next = nextStatus(app);
    if (next) onUpdate(app.id, { status: next });
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">
          Applications
          {!loading && (
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              {applications.length}
            </span>
          )}
        </h1>
      </div>

      {/* Needs-attention banner */}
      {!loading && attentionItems.length > 0 && (
        <NeedsAttentionBanner items={attentionItems} onOpen={onOpen} />
      )}

      {/* Search / filter bar */}
      <SearchFilterBar
        filters={filters}
        onSearch={setSearch}
        onToggleStatus={toggleStatus}
        onToggleSource={toggleSource}
        onSort={setSort}
        onClear={clearFilters}
        hasActiveFilters={hasActiveFilters}
        totalCount={applications.length}
        filteredCount={filtered.length}
      />

      {/* Content */}
      {loading ? (
        <CardSkeletons />
      ) : filtered.length === 0 ? (
        <EmptyState
          hasFilters={hasActiveFilters}
          onAdd={() => onOpen(null)}
          onClear={clearFilters}
        />
      ) : (
        <>
          {/* Mobile: card grid */}
          <div className="flex flex-col gap-3 md:hidden">
            {filtered.map((app) => (
              <ApplicationCard
                key={app.id}
                application={app}
                onOpen={onOpen}
                onAdvanceStatus={handleAdvanceStatus}
              />
            ))}
          </div>

          {/* Desktop: table */}
          <div className="hidden md:block">
            <ApplicationTable
              applications={filtered}
              sortField={filters.sortField}
              sortDirection={filters.sortDirection}
              onSort={setSort}
              onOpen={onOpen}
              onAdvanceStatus={handleAdvanceStatus}
              onDelete={onDelete}
            />
          </div>
        </>
      )}
    </div>
  );
}
