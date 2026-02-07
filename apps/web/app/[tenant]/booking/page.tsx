import { Badge } from '../../../src/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../../../src/components/ui/card';

export default function BookingPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-brand-600">Booking</p>
        <h1 className="font-display text-3xl font-semibold">Reservations</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Configure resources and manage customer bookings.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Today</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <p>22 bookings scheduled</p>
            <Badge variant="success">18 confirmed</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Pending Approvals</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-slate-600 dark:text-slate-300">
            4 requests waiting approval.
          </CardContent>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Resource Utilization</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-slate-600 dark:text-slate-300">
          78% average utilization this week.
        </CardContent>
      </Card>
    </div>
  );
}
