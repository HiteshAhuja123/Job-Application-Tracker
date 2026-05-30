'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { APPLICATION_STATUSES, APPLICATION_SOURCES, LOCATION_MODES } from '@/lib/constants';
import type { Application, ApplicationInsert } from '@/lib/types';
import { Loader2, Trash2 } from 'lucide-react';

type FormValues = {
  company: string;
  role: string;
  source: string;
  location_city: string;
  location_mode: string;
  date_applied: string;
  jd_link: string;
  resume_version: string;
  referral: string;
  status: string;
  next_action: string;
  next_action_date: string;
  expected_ctc_lpa: string;
  notes: string;
};

const EMPTY: FormValues = {
  company: '', role: '', source: '', location_city: '', location_mode: '',
  date_applied: '', jd_link: '', resume_version: '', referral: '',
  status: 'To Apply', next_action: '', next_action_date: '',
  expected_ctc_lpa: '', notes: '',
};

function appToForm(app: Application): FormValues {
  return {
    company: app.company,
    role: app.role,
    source: app.source ?? '',
    location_city: app.location_city ?? '',
    location_mode: app.location_mode ?? '',
    date_applied: app.date_applied ?? '',
    jd_link: app.jd_link ?? '',
    resume_version: app.resume_version ?? '',
    referral: app.referral ?? '',
    status: app.status,
    next_action: app.next_action ?? '',
    next_action_date: app.next_action_date ?? '',
    expected_ctc_lpa: app.expected_ctc_lpa != null ? String(app.expected_ctc_lpa) : '',
    notes: app.notes ?? '',
  };
}

function formToPayload(v: FormValues): ApplicationInsert {
  return {
    company: v.company.trim(),
    role: v.role.trim(),
    source: (v.source as ApplicationInsert['source']) || null,
    location_city: v.location_city.trim() || null,
    location_mode: (v.location_mode as ApplicationInsert['location_mode']) || null,
    date_applied: v.date_applied || null,
    jd_link: v.jd_link.trim() || null,
    resume_version: v.resume_version.trim() || null,
    referral: v.referral.trim() || null,
    status: v.status as ApplicationInsert['status'],
    next_action: v.next_action.trim() || null,
    next_action_date: v.next_action_date || null,
    expected_ctc_lpa: v.expected_ctc_lpa ? parseFloat(v.expected_ctc_lpa) : null,
    notes: v.notes.trim() || null,
  };
}

interface ApplicationFormProps {
  application: Application | null;
  onSubmit: (payload: ApplicationInsert) => Promise<boolean>;
  onDelete?: () => void;
  onClose: () => void;
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
        {label}{required && <span className="text-destructive ml-0.5">*</span>}
      </Label>
      {children}
    </div>
  );
}

export function ApplicationForm({ application, onSubmit, onDelete, onClose }: ApplicationFormProps) {
  const [values, setValues] = useState<FormValues>(application ? appToForm(application) : EMPTY);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});

  useEffect(() => {
    setValues(application ? appToForm(application) : EMPTY);
    setErrors({});
  }, [application]);

  function set(key: keyof FormValues) {
    return (val: string | null) => setValues(v => ({ ...v, [key]: val ?? '' }));
  }

  function validate(): boolean {
    const errs: typeof errors = {};
    if (!values.company.trim()) errs.company = 'Required';
    if (!values.role.trim()) errs.role = 'Required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setBusy(true);
    const ok = await onSubmit(formToPayload(values));
    setBusy(false);
    if (ok) onClose();
  }

  const isEdit = !!application;

  return (
    <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
      {/* Scrollable body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
        {/* Core */}
        <div className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Core</p>
          <Field label="Company" required>
            <Input
              value={values.company}
              onChange={e => set('company')(e.target.value)}
              placeholder="Google"
              className={errors.company ? 'border-destructive' : ''}
            />
            {errors.company && <p className="text-xs text-destructive">{errors.company}</p>}
          </Field>
          <Field label="Role" required>
            <Input
              value={values.role}
              onChange={e => set('role')(e.target.value)}
              placeholder="Senior Software Engineer"
              className={errors.role ? 'border-destructive' : ''}
            />
            {errors.role && <p className="text-xs text-destructive">{errors.role}</p>}
          </Field>
          <Field label="Status">
            <Select value={values.status} onValueChange={set('status')}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {APPLICATION_STATUSES.map(s => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
        </div>

        <Separator />

        {/* Source & Location */}
        <div className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Source & Location</p>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Source">
              <Select value={values.source} onValueChange={set('source')}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {APPLICATION_SOURCES.map(s => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="Mode">
              <Select value={values.location_mode} onValueChange={set('location_mode')}>
                <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  {LOCATION_MODES.map(m => (
                    <SelectItem key={m} value={m}>{m}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <Field label="City / Location">
            <Input value={values.location_city} onChange={e => set('location_city')(e.target.value)} placeholder="Bangalore" />
          </Field>
          <Field label="Referral (who referred you)">
            <Input value={values.referral} onChange={e => set('referral')(e.target.value)} placeholder="Amit Kumar" />
          </Field>
        </div>

        <Separator />

        {/* Application details */}
        <div className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Application</p>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Date applied">
              <Input type="date" value={values.date_applied} onChange={e => set('date_applied')(e.target.value)} />
            </Field>
            <Field label="Expected CTC (LPA)">
              <Input
                type="number"
                min="0"
                step="0.5"
                value={values.expected_ctc_lpa}
                onChange={e => set('expected_ctc_lpa')(e.target.value)}
                placeholder="35"
              />
            </Field>
          </div>
          <Field label="JD Link">
            <Input type="url" value={values.jd_link} onChange={e => set('jd_link')(e.target.value)} placeholder="https://..." />
          </Field>
          <Field label="Resume version">
            <Input value={values.resume_version} onChange={e => set('resume_version')(e.target.value)} placeholder="v-fullstack" />
          </Field>
        </div>

        <Separator />

        {/* Next action */}
        <div className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Next action</p>
          <Field label="Action">
            <Input value={values.next_action} onChange={e => set('next_action')(e.target.value)} placeholder="Prepare system design" />
          </Field>
          <Field label="Due date">
            <Input type="date" value={values.next_action_date} onChange={e => set('next_action_date')(e.target.value)} />
          </Field>
        </div>

        <Separator />

        {/* Notes */}
        <div className="space-y-3">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">Notes</p>
          <Textarea
            value={values.notes}
            onChange={e => set('notes')(e.target.value)}
            placeholder="Interviewer names, questions asked, impressions…"
            rows={4}
            className="resize-none"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="border-t px-4 py-3 flex items-center gap-2 bg-background">
        {isEdit && onDelete && (
          <Button
            type="button"
            variant="destructive"
            size="icon"
            onClick={onDelete}
            aria-label="Delete application"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
        <Button type="button" variant="outline" className="flex-1" onClick={onClose} disabled={busy}>
          Cancel
        </Button>
        <Button type="submit" className="flex-1" disabled={busy}>
          {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : isEdit ? 'Save changes' : 'Add application'}
        </Button>
      </div>
    </form>
  );
}
