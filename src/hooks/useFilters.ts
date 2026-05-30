'use client';

import { useMemo, useState } from 'react';
import { differenceInDays, parseISO } from 'date-fns';
import type { Application, ApplicationSource, ApplicationStatus, FilterState, SortField, SortDirection } from '@/lib/types';

const DEFAULT_FILTERS: FilterState = {
  search: '',
  statuses: [],
  sources: [],
  sortField: 'created_at',
  sortDirection: 'desc',
};

function needsAttention(app: Application): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (app.next_action_date) {
    const actionDate = parseISO(app.next_action_date);
    if (actionDate <= today) return true;
  }

  if (app.status === 'Applied' && app.date_applied) {
    const applied = parseISO(app.date_applied);
    if (differenceInDays(today, applied) >= 5) return true;
  }

  return false;
}

function applySort(apps: Application[], field: SortField, dir: SortDirection): Application[] {
  return [...apps].sort((a, b) => {
    const valA = a[field] ?? '';
    const valB = b[field] ?? '';
    const cmp = valA < valB ? -1 : valA > valB ? 1 : 0;
    return dir === 'asc' ? cmp : -cmp;
  });
}

export type { FilterState };

export interface UseFiltersReturn {
  filters: FilterState;
  setSearch: (s: string) => void;
  toggleStatus: (s: ApplicationStatus) => void;
  toggleSource: (s: ApplicationSource) => void;
  setSort: (field: SortField, dir?: SortDirection) => void;
  clearFilters: () => void;
  filtered: Application[];
  attentionItems: Application[];
  hasActiveFilters: boolean;
}

export function useFilters(applications: Application[]): UseFiltersReturn {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const setSearch = (search: string) => setFilters(f => ({ ...f, search }));

  const toggleStatus = (status: ApplicationStatus) =>
    setFilters(f => ({
      ...f,
      statuses: f.statuses.includes(status)
        ? f.statuses.filter(s => s !== status)
        : [...f.statuses, status],
    }));

  const toggleSource = (source: ApplicationSource) =>
    setFilters(f => ({
      ...f,
      sources: f.sources.includes(source)
        ? f.sources.filter(s => s !== source)
        : [...f.sources, source],
    }));

  const setSort = (field: SortField, dir?: SortDirection) =>
    setFilters(f => ({
      ...f,
      sortField: field,
      sortDirection: dir ?? (f.sortField === field && f.sortDirection === 'asc' ? 'desc' : 'asc'),
    }));

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  const filtered = useMemo(() => {
    let result = applications;

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        a =>
          a.company.toLowerCase().includes(q) ||
          a.role.toLowerCase().includes(q)
      );
    }

    if (filters.statuses.length) {
      result = result.filter(a => filters.statuses.includes(a.status));
    }

    if (filters.sources.length) {
      result = result.filter(a => a.source && filters.sources.includes(a.source));
    }

    return applySort(result, filters.sortField, filters.sortDirection);
  }, [applications, filters]);

  const attentionItems = useMemo(
    () => applications.filter(needsAttention),
    [applications]
  );

  const hasActiveFilters =
    !!filters.search.trim() ||
    filters.statuses.length > 0 ||
    filters.sources.length > 0;

  return {
    filters,
    setSearch,
    toggleStatus,
    toggleSource,
    setSort,
    clearFilters,
    filtered,
    attentionItems,
    hasActiveFilters,
  };
}
