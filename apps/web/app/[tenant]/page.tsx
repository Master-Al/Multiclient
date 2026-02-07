import { Card, CardContent, CardHeader, CardTitle } from '../../src/components/ui/card';

const widgets = [
  { label: 'Employees', value: '128', note: 'Active' },
  { label: 'Open Invoices', value: '34', note: 'Accounting' },
  { label: 'Bookings Today', value: '22', note: 'Reservations' }
];

export default function TenantOverview() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-600">Workspace</p>
        <h1 className="font-display text-3xl font-semibold">Tenant Overview</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Cross-module health, revenue, and usage signals.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {widgets.map((widget) => (
          <Card key={widget.label}>
            <CardHeader>
              <CardTitle>{widget.label}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold">{widget.value}</div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{widget.note}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Activity Feed</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-600 dark:text-slate-300">
          <ul className="space-y-2">
            <li>Payroll draft generated for January</li>
            <li>Invoice #2483 sent to Frontier Labs</li>
            <li>Room A booking approved</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
