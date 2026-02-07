import { Card, CardContent, CardHeader, CardTitle } from '../../../src/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-600">Settings</p>
        <h1 className="font-display text-3xl font-semibold">Tenant Configuration</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Manage users, roles, modules, and billing settings.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Roles & Permissions</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-600 dark:text-slate-300">
          Define custom roles and permission matrices per module.
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Subscription</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-600 dark:text-slate-300">
          Current plan: Growth. Renewal: May 2.
        </CardContent>
      </Card>
    </div>
  );
}
