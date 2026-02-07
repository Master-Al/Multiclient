import { Card, CardContent, CardHeader, CardTitle } from '../../../src/components/ui/card';

export default function TenantsPage() {
  return (
    <div className="min-h-screen px-8 py-10">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-600">Platform</p>
        <h1 className="font-display text-3xl font-semibold">Tenant Management</h1>
      </div>
      <Card className="mt-8">
        <CardHeader>
          <CardTitle>Tenants</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-600 dark:text-slate-300">
          Manage tenant provisioning, subscriptions, and workspace status.
        </CardContent>
      </Card>
    </div>
  );
}
