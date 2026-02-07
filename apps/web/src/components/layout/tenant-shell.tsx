'use client';

import Link from 'next/link';
import { Badge } from '../ui/badge';
import { ThemeToggle } from '../theme-toggle';
import { PermissionGate } from '../permission-gate';

export function TenantShell({ tenant, children }: { tenant: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[260px_1fr]">
      <aside className="border-r border-slate-200/70 bg-white/80 px-6 py-8 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-brand-600">Tenant</p>
            <h2 className="font-display text-xl font-semibold">{tenant}</h2>
          </div>
          <ThemeToggle />
        </div>
        <nav className="mt-8 space-y-2 text-sm">
          <Link className="block rounded-md px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-900" href={`/${tenant}`}>
            Overview
          </Link>
          <PermissionGate required={['hr.read']}>
            <Link className="block rounded-md px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-900" href={`/${tenant}/hr`}>
              HR + Payroll
            </Link>
          </PermissionGate>
          <PermissionGate required={['accounting.read']}>
            <Link className="block rounded-md px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-900" href={`/${tenant}/accounting`}>
              Accounting
            </Link>
          </PermissionGate>
          <PermissionGate required={['booking.read']}>
            <Link className="block rounded-md px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-900" href={`/${tenant}/booking`}>
              Booking
            </Link>
          </PermissionGate>
          <Link className="block rounded-md px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-900" href={`/${tenant}/settings`}>
            Settings
          </Link>
        </nav>
        <div className="mt-8">
          <Badge variant="outline">Plan: Growth</Badge>
        </div>
      </aside>
      <main className="px-8 py-10">{children}</main>
    </div>
  );
}
