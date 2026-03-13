'use client';

import { format } from 'date-fns';
import { AppShell } from '@/components/layout/app-shell';
import { Card } from '@/components/ui/card';
import { useAppStore } from '@/store/use-app-store';

export default function TimelinePage() {
  const activities = useAppStore((s) => s.activities);

  return (
    <AppShell>
      <Card>
        <h2 className="mb-3 font-semibold">Activity timeline / worklog</h2>
        <div className="space-y-2">
          {activities.map((activity) => (
            <article key={activity.id} className="rounded-lg border p-3">
              <p className="font-medium">{activity.details}</p>
              <p className="text-xs text-slate-500">{format(new Date(activity.createdAt), 'PPpp')}</p>
            </article>
          ))}
        </div>
      </Card>
    </AppShell>
  );
}
