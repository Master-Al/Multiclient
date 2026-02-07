import { Card, CardContent, CardHeader, CardTitle } from '../../../src/components/ui/card';

export default function AccountingPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-600">Accounting</p>
        <h1 className="font-display text-3xl font-semibold">Financial Control</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Track invoices, journal entries, expenses, and reports.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Revenue</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">$128,400</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Expenses</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">$74,200</CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Net</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">$54,200</CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Recent Invoices</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-600 dark:text-slate-300">
          14 invoices issued this month. 3 overdue.
        </CardContent>
      </Card>
    </div>
  );
}
