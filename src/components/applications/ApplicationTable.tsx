'use client';

import { StatusBadge } from './StatusBadge';
import { STATUS_PROGRESSION, TERMINAL_STATUSES } from '@/lib/constants';
import type { Application, SortField, SortDirection } from '@/lib/types';
import { cn } from '@/lib/utils';
import { format, parseISO } from 'date-fns';
import { ArrowUpDown, ArrowUp, ArrowDown, Pencil, Trash2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ApplicationTableProps {
  applications: Application[];
  sortField: SortField;
  sortDirection: SortDirection;
  onSort: (field: SortField) => void;
  onOpen: (app: Application) => void;
  onAdvanceStatus: (app: Application) => void;
  onDelete: (app: Application) => void;
}

function SortIcon({ field, sortField, sortDirection }: { field: SortField; sortField: SortField; sortDirection: SortDirection }) {
  if (sortField !== field) return <ArrowUpDown className="w-3.5 h-3.5 opacity-40" />;
  return sortDirection === 'asc'
    ? <ArrowUp className="w-3.5 h-3.5 text-primary" />
    : <ArrowDown className="w-3.5 h-3.5 text-primary" />;
}

function Th({ children, field, sortField, sortDirection, onSort, className }: {
  children: React.ReactNode;
  field?: SortField;
  sortField: SortField;
  sortDirection: SortDirection;
  onSort: (f: SortField) => void;
  className?: string;
}) {
  if (!field) return (
    <th className={cn('px-3 py-3 text-left text-xs font-medium text-muted-foreground', className)}>
      {children}
    </th>
  );
  return (
    <th className={cn('px-3 py-3 text-left text-xs font-medium text-muted-foreground', className)}>
      <button
        onClick={() => onSort(field)}
        className="flex items-center gap-1.5 hover:text-foreground transition-colors"
      >
        {children}
        <SortIcon field={field} sortField={sortField} sortDirection={sortDirection} />
      </button>
    </th>
  );
}

function nextStatus(app: Application) {
  const idx = STATUS_PROGRESSION.indexOf(app.status);
  if (idx === -1 || idx >= STATUS_PROGRESSION.length - 1) return null;
  return STATUS_PROGRESSION[idx + 1];
}

export function ApplicationTable({
  applications, sortField, sortDirection, onSort, onOpen, onAdvanceStatus, onDelete,
}: ApplicationTableProps) {
  const props = { sortField, sortDirection, onSort };

  return (
    <div className="rounded-xl border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/40 border-b">
            <tr>
              <Th field="company" {...props}>Company / Role</Th>
              <Th {...props}>Status</Th>
              <Th {...props}>Source</Th>
              <Th {...props}>Location</Th>
              <Th field="date_applied" {...props}>Applied</Th>
              <Th field="next_action_date" {...props}>Next action</Th>
              <Th {...props} className="text-right">Actions</Th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {applications.map((app) => {
              const next = nextStatus(app);
              const isTerminal = TERMINAL_STATUSES.includes(app.status);
              return (
                <tr
                  key={app.id}
                  className="hover:bg-muted/30 transition-colors cursor-pointer"
                  onClick={() => onOpen(app)}
                >
                  <td className="px-3 py-3 max-w-[200px]">
                    <p className="font-medium truncate">{app.company}</p>
                    <p className="text-xs text-muted-foreground truncate">{app.role}</p>
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    <StatusBadge status={app.status} size="sm" />
                  </td>
                  <td className="px-3 py-3 text-muted-foreground whitespace-nowrap text-xs">
                    {app.source ?? '—'}
                  </td>
                  <td className="px-3 py-3 text-muted-foreground whitespace-nowrap text-xs">
                    {[app.location_city, app.location_mode].filter(Boolean).join(' · ') || '—'}
                  </td>
                  <td className="px-3 py-3 text-muted-foreground whitespace-nowrap text-xs">
                    {app.date_applied ? format(parseISO(app.date_applied), 'd MMM yy') : '—'}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap text-xs">
                    {app.next_action_date ? (
                      <span className="text-muted-foreground">
                        {format(parseISO(app.next_action_date), 'd MMM yy')}
                      </span>
                    ) : '—'}
                    {app.next_action && (
                      <p className="text-[11px] text-muted-foreground/70 truncate max-w-[140px]">
                        {app.next_action}
                      </p>
                    )}
                  </td>
                  <td className="px-3 py-3" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1">
                      {!isTerminal && next && (
                        <button
                          onClick={() => onAdvanceStatus(app)}
                          title={`Move to ${next}`}
                          className="p-1.5 rounded-lg hover:bg-primary/10 text-primary transition-colors"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        onClick={() => onOpen(app)}
                        title="Edit"
                        className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(app)}
                        title="Delete"
                        className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
