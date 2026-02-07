import Link from 'next/link';
import { Badge } from '../../src/components/ui/badge';
import { Button } from '../../src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../../src/components/ui/card';

const stats = [
  { label: 'Tenants', value: '24' },
  { label: 'MRR', value: '$42,300' },
  { label: 'Active Modules', value: '72' }
];

export default function PlatformPage() {
  return (
    <div className="min-h-screen px-8 py-10">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-brand-600">Platform</p>
          <h1 className="font-display text-3xl font-semibold">Super Admin Console</h1>
        </div>
        <Button asChild>
          <Link href="/auth">Switch Account</Link>
        </Button>
      </div>

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <CardTitle>{stat.label}</CardTitle>
            </CardHeader>
            <CardContent className="text-2xl font-semibold">{stat.value}</CardContent>
          </Card>
        ))}
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Tenants</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Acme Corp</p>
                <p className="text-xs">acme.system.com</p>
              </div>
              <Badge variant="success">Active</Badge>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Northwind</p>
                <p className="text-xs">northwind.system.com</p>
              </div>
              <Badge variant="warning">Trial</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Health</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <p>API: Healthy</p>
            <p>Workers: 2 online</p>
            <p>Queue latency: 120ms</p>
            <Button variant="outline" size="sm" asChild>
              <Link href="/platform/tenants">Manage Tenants</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
