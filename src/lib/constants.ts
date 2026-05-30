import type { ApplicationSource, ApplicationStatus, LocationMode } from './types';

export const APPLICATION_STATUSES: ApplicationStatus[] = [
  'To Apply',
  'Applied',
  'Recruiter Screen',
  'Online Test',
  'Tech Round 1',
  'Tech Round 2',
  'System Design',
  'HR / Manager',
  'Offer',
  'Rejected',
  'Ghosted',
  'Withdrawn',
];

// Linear progression for "advance to next stage" — terminal statuses excluded
export const STATUS_PROGRESSION: ApplicationStatus[] = [
  'To Apply',
  'Applied',
  'Recruiter Screen',
  'Online Test',
  'Tech Round 1',
  'Tech Round 2',
  'System Design',
  'HR / Manager',
  'Offer',
];

export const TERMINAL_STATUSES: ApplicationStatus[] = ['Rejected', 'Ghosted', 'Withdrawn'];

export const STATUS_COLOR: Record<ApplicationStatus, string> = {
  'To Apply':        'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  'Applied':         'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
  'Recruiter Screen':'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  'Online Test':     'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  'Tech Round 1':    'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  'Tech Round 2':    'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  'System Design':   'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  'HR / Manager':    'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  'Offer':           'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
  'Rejected':        'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
  'Ghosted':         'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
  'Withdrawn':       'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400',
};

export const APPLICATION_SOURCES: ApplicationSource[] = [
  'LinkedIn',
  'Naukri',
  'Referral',
  'Company Site',
  'Wellfound',
  'Instahyre',
  'Other',
];

export const LOCATION_MODES: LocationMode[] = ['Onsite', 'Hybrid', 'Remote'];

// CSV column headers — must match export/import logic
export const CSV_HEADERS = [
  'Company',
  'Role',
  'Status',
  'Source',
  'Location City',
  'Location Mode',
  'Date Applied',
  'JD Link',
  'Resume Version',
  'Referral',
  'Next Action',
  'Next Action Date',
  'Expected CTC (LPA)',
  'Notes',
];
