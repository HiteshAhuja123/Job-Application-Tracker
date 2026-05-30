import { createClient } from './supabase/client';
import type { Application, ApplicationInsert, ApplicationUpdate } from './types';

function client() {
  return createClient();
}

export async function fetchApplications(): Promise<Application[]> {
  const { data, error } = await client()
    .from('applications')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return data as Application[];
}

export async function insertApplication(payload: ApplicationInsert): Promise<Application> {
  const { data, error } = await client()
    .from('applications')
    .insert(payload)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Application;
}

export async function updateApplication(id: string, payload: ApplicationUpdate): Promise<Application> {
  const { data, error } = await client()
    .from('applications')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data as Application;
}

export async function deleteApplication(id: string): Promise<void> {
  const { error } = await client()
    .from('applications')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
}
