'use client';

import Link from 'next/link';
import { Button } from '../src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../src/components/ui/card';
import { ThemeToggle } from '../src/components/theme-toggle';

const modules = [
  {
    title: 'HR + Payroll',
    description: 'Employee lifecycle, attendance, leave, and payroll automation.'
  },
  {
    title: 'Accounting',
    description: 'Chart of accounts, invoicing, expenses, and reporting.'
  },
  {
    title: 'Booking',
    description: 'Resources, availability, approvals, and payments.'
  }
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between px-8 py-6">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-brand-600">Multi-Client</p>
          <h1 className="font-display text-2xl font-semibold">SaaS Command Center</h1>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button variant="outline" size="sm" asChild>
            <Link href="/platform">Platform Console</Link>
          </Button>
        </div>
      </header>

      <main className="px-8 pb-16">
        <section className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <h2 className="font-display text-4xl leading-tight">
              Modular SaaS platform with tenant isolation and enterprise-ready controls.
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">
              Spin up secure workspaces for every client, attach subscription modules, and
              deliver HR, Accounting, and Booking experiences with a unified control plane.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/platform">Launch Platform Admin</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/acme">Open Sample Tenant</Link>
              </Button>
            </div>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Deployment Ready</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
              <p>Dockerized services, environment-based configuration, and cloud-ready scaling.</p>
              <ul className="space-y-2">
                <li>Multi-tenant routing with subdomain isolation</li>
                <li>RBAC and feature flags per plan</li>
                <li>Queue-backed jobs for payroll + email</li>
              </ul>
              <Button variant="secondary" size="sm" asChild>
                <Link href="/auth">Try Auth Flow</Link>
              </Button>
            </CardContent>
          </Card>
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          {modules.map((module) => (
            <Card key={module.title}>
              <CardHeader>
                <CardTitle>{module.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-600 dark:text-slate-300">
                {module.description}
              </CardContent>
            </Card>
          ))}
        </section>
      </main>
    </div>
  );
}
