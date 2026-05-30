'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import {
  fetchApplications,
  insertApplication,
  updateApplication,
  deleteApplication,
} from '@/lib/db';
import type { Application, ApplicationInsert, ApplicationUpdate } from '@/lib/types';
import { DEV_BYPASS } from '@/lib/dev';
import { MOCK_APPLICATIONS } from '@/lib/mockData';

interface UseApplicationsReturn {
  applications: Application[];
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
  create: (payload: ApplicationInsert) => Promise<Application | null>;
  update: (id: string, payload: ApplicationUpdate) => Promise<boolean>;
  remove: (id: string) => Promise<boolean>;
}

export function useApplications(): UseApplicationsReturn {
  const [applications, setApplications] = useState<Application[]>(
    DEV_BYPASS ? MOCK_APPLICATIONS : []
  );
  const [loading, setLoading] = useState(!DEV_BYPASS);
  const [error, setError] = useState<string | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  const refresh = useCallback(async () => {
    if (DEV_BYPASS) return; // mock data is already in state
    if (mounted.current) setLoading(true);
    try {
      const data = await fetchApplications();
      if (mounted.current) { setApplications(data); setError(null); }
    } catch (err) {
      if (mounted.current) setError((err as Error).message);
    } finally {
      if (mounted.current) setLoading(false);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const create = useCallback(async (payload: ApplicationInsert): Promise<Application | null> => {
    const tempId = `temp-${Date.now()}`;
    const optimistic: Application = {
      ...payload,
      id: tempId,
      user_id: 'dev-user',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setApplications(prev => [optimistic, ...prev]);

    if (DEV_BYPASS) {
      toast.success('Application added (dev mode)');
      return optimistic;
    }

    try {
      const created = await insertApplication(payload);
      if (mounted.current) {
        setApplications(prev => prev.map(a => a.id === tempId ? created : a));
      }
      toast.success('Application added');
      return created;
    } catch (err) {
      if (mounted.current) setApplications(prev => prev.filter(a => a.id !== tempId));
      toast.error((err as Error).message);
      return null;
    }
  }, []);

  const update = useCallback(async (id: string, payload: ApplicationUpdate): Promise<boolean> => {
    const prev = applications.find(a => a.id === id);
    setApplications(apps =>
      apps.map(a => a.id === id ? { ...a, ...payload, updated_at: new Date().toISOString() } : a)
    );

    if (DEV_BYPASS) return true;

    try {
      const updated = await updateApplication(id, payload);
      if (mounted.current) {
        setApplications(apps => apps.map(a => a.id === id ? updated : a));
      }
      return true;
    } catch (err) {
      if (mounted.current && prev) {
        setApplications(apps => apps.map(a => a.id === id ? prev : a));
      }
      toast.error((err as Error).message);
      return false;
    }
  }, [applications]);

  const remove = useCallback(async (id: string): Promise<boolean> => {
    const prev = applications.find(a => a.id === id);
    setApplications(apps => apps.filter(a => a.id !== id));

    if (DEV_BYPASS) {
      toast.success('Application deleted (dev mode)');
      return true;
    }

    try {
      await deleteApplication(id);
      toast.success('Application deleted');
      return true;
    } catch (err) {
      if (mounted.current && prev) {
        setApplications(apps => [prev, ...apps.filter(a => a.id !== prev.id)]);
      }
      toast.error((err as Error).message);
      return false;
    }
  }, [applications]);

  return { applications, loading, error, refresh, create, update, remove };
}
