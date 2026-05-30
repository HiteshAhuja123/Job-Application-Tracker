'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { APPLICATION_STATUSES, APPLICATION_SOURCES } from '@/lib/constants';
import type { ApplicationSource, ApplicationStatus, FilterState, SortField } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Search, SlidersHorizontal, X, ArrowUpDown } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';

interface SearchFilterBarProps {
  filters: FilterState;
  onSearch: (s: string) => void;
  onToggleStatus: (s: ApplicationStatus) => void;
  onToggleSource: (s: ApplicationSource) => void;
  onSort: (field: SortField) => void;
  onClear: () => void;
  hasActiveFilters: boolean;
  totalCount: number;
  filteredCount: number;
}

const SORT_OPTIONS: { label: string; field: SortField }[] = [
  { label: 'Next action date', field: 'next_action_date' },
  { label: 'Date applied', field: 'date_applied' },
  { label: 'Company', field: 'company' },
  { label: 'Recently added', field: 'created_at' },
];

export function SearchFilterBar({
  filters, onSearch, onToggleStatus, onToggleSource, onSort, onClear,
  hasActiveFilters, totalCount, filteredCount,
}: SearchFilterBarProps) {
  return (
    <div className="space-y-3">
      {/* Search + controls row */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search company or role…"
            value={filters.search}
            onChange={(e) => onSearch(e.target.value)}
            className="pl-9 h-10"
          />
          {filters.search && (
            <button
              onClick={() => onSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Status filter */}
        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(
              buttonVariants({ variant: 'outline', size: 'default' }),
              'h-10 gap-1.5 shrink-0',
              filters.statuses.length > 0 && 'border-primary text-primary'
            )}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="hidden sm:inline">Status</span>
            {filters.statuses.length > 0 && (
              <span className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground font-bold">
                {filters.statuses.length}
              </span>
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52 max-h-72 overflow-y-auto">
            {APPLICATION_STATUSES.map((s) => (
              <DropdownMenuItem
                key={s}
                onClick={() => onToggleStatus(s)}
                className="flex items-center gap-2"
              >
                <span className={cn(
                  'flex h-4 w-4 shrink-0 items-center justify-center rounded border',
                  filters.statuses.includes(s) && 'bg-primary border-primary text-primary-foreground'
                )}>
                  {filters.statuses.includes(s) && <span className="text-[10px] font-bold">✓</span>}
                </span>
                {s}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Source filter */}
        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(
              buttonVariants({ variant: 'outline', size: 'default' }),
              'h-10 shrink-0 hidden sm:flex',
              filters.sources.length > 0 && 'border-primary text-primary'
            )}
          >
            <span>Source</span>
            {filters.sources.length > 0 && (
              <span className="ml-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground font-bold">
                {filters.sources.length}
              </span>
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            {APPLICATION_SOURCES.map((s) => (
              <DropdownMenuItem
                key={s}
                onClick={() => onToggleSource(s)}
                className="flex items-center gap-2"
              >
                <span className={cn(
                  'flex h-4 w-4 shrink-0 items-center justify-center rounded border',
                  filters.sources.includes(s) && 'bg-primary border-primary text-primary-foreground'
                )}>
                  {filters.sources.includes(s) && <span className="text-[10px] font-bold">✓</span>}
                </span>
                {s}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Sort */}
        <DropdownMenu>
          <DropdownMenuTrigger
            className={cn(
              buttonVariants({ variant: 'outline', size: 'default' }),
              'h-10 shrink-0 hidden sm:flex gap-1.5'
            )}
          >
            <ArrowUpDown className="w-4 h-4" />
            <span className="hidden md:inline">Sort</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            {SORT_OPTIONS.map(({ label, field }) => (
              <DropdownMenuItem
                key={field}
                onClick={() => onSort(field)}
                className={cn(filters.sortField === field && 'text-primary font-medium')}
              >
                {label}
                {filters.sortField === field && (
                  <span className="ml-auto text-xs text-muted-foreground">
                    {filters.sortDirection === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Active filter chips + count */}
      {(hasActiveFilters || filteredCount !== totalCount) && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-muted-foreground">
            {filteredCount} of {totalCount}
          </span>
          {filters.statuses.map((s) => (
            <Badge
              key={s}
              variant="secondary"
              className="gap-1 cursor-pointer hover:bg-destructive/10 text-xs"
              onClick={() => onToggleStatus(s)}
            >
              {s} <X className="w-3 h-3" />
            </Badge>
          ))}
          {filters.sources.map((s) => (
            <Badge
              key={s}
              variant="secondary"
              className="gap-1 cursor-pointer hover:bg-destructive/10 text-xs"
              onClick={() => onToggleSource(s)}
            >
              {s} <X className="w-3 h-3" />
            </Badge>
          ))}
          {hasActiveFilters && (
            <button onClick={onClear} className="text-xs text-muted-foreground hover:text-foreground underline-offset-2 hover:underline">
              Clear all
            </button>
          )}
        </div>
      )}
    </div>
  );
}
