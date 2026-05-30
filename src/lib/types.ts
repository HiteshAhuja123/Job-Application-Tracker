export type ApplicationSource =
  | 'LinkedIn'
  | 'Naukri'
  | 'Referral'
  | 'Company Site'
  | 'Wellfound'
  | 'Instahyre'
  | 'Other';

export type LocationMode = 'Onsite' | 'Hybrid' | 'Remote';

export type ApplicationStatus =
  | 'To Apply'
  | 'Applied'
  | 'Recruiter Screen'
  | 'Online Test'
  | 'Tech Round 1'
  | 'Tech Round 2'
  | 'System Design'
  | 'HR / Manager'
  | 'Offer'
  | 'Rejected'
  | 'Ghosted'
  | 'Withdrawn';

export interface Application {
  id: string;
  user_id: string;
  company: string;
  role: string;
  source: ApplicationSource | null;
  location_city: string | null;
  location_mode: LocationMode | null;
  date_applied: string | null;       // ISO date string
  jd_link: string | null;
  resume_version: string | null;
  referral: string | null;
  status: ApplicationStatus;
  next_action: string | null;
  next_action_date: string | null;   // ISO date string
  expected_ctc_lpa: number | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export type ApplicationInsert = Omit<Application, 'id' | 'user_id' | 'created_at' | 'updated_at'>;
export type ApplicationUpdate = Partial<ApplicationInsert>;

export type ViewMode = 'list' | 'kanban' | 'dashboard';

export type SortField = 'next_action_date' | 'date_applied' | 'company' | 'created_at';
export type SortDirection = 'asc' | 'desc';

export interface FilterState {
  search: string;
  statuses: ApplicationStatus[];
  sources: ApplicationSource[];
  sortField: SortField;
  sortDirection: SortDirection;
}
