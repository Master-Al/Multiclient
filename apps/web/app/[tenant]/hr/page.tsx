import { Badge } from '../../../src/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../../../src/components/ui/card';

export default function HrPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-600">HR + Payroll</p>
        <h1 className="font-display text-3xl font-semibold">Workforce Hub</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Manage employees, attendance, leave, and payroll approvals.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Payroll Run</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
            <p>Next run scheduled: Feb 28</p>
            <Badge variant="warning">Pending approvals</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Leave Requests</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600 dark:text-slate-300">
            4 pending requests awaiting manager review.
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Employee Directory</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-600 dark:text-slate-300">
          128 active employees across 6 departments.
        </CardContent>
      </Card>
    </div>
  );
}
