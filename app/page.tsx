'use client';

import { formatDistanceToNow, isBefore } from 'date-fns';
import { AppShell } from '@/components/layout/app-shell';
import { Card } from '@/components/ui/card';
import { useAppStore } from '@/store/use-app-store';

export default function DashboardPage() {
  const { projects, tasks, notes, activities } = useAppStore();
  const activeProjects = projects.filter((p) => p.status === 'active');
  const overdueTasks = tasks.filter((t) => t.dueDate && isBefore(new Date(t.dueDate), new Date()) && t.status !== 'completed');
  const recentlyCompleted = tasks.filter((t) => t.status === 'completed').slice(0, 5);

  return (
    <AppShell>
      <div className="space-y-4">
        <div className="grid gap-4 md:grid-cols-4">
          <Card><p className="text-xs text-slate-500">Active Projects</p><p className="mt-1 text-2xl font-semibold">{activeProjects.length}</p></Card>
          <Card><p className="text-xs text-slate-500">Pending Tasks</p><p className="mt-1 text-2xl font-semibold">{tasks.filter((t) => t.status !== 'completed').length}</p></Card>
          <Card><p className="text-xs text-slate-500">Overdue</p><p className="mt-1 text-2xl font-semibold text-rose-500">{overdueTasks.length}</p></Card>
          <Card><p className="text-xs text-slate-500">Recent Updates</p><p className="mt-1 text-2xl font-semibold">{activities.slice(0, 7).length}</p></Card>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <Card>
            <h2 className="mb-3 font-semibold">Recently completed</h2>
            <div className="space-y-2 text-sm">
              {recentlyCompleted.length === 0 && <p className="text-slate-500">No completed tasks yet.</p>}
              {recentlyCompleted.map((task) => (
                <div key={task.id} className="rounded-lg bg-muted p-3">
                  <p className="font-medium">{task.title}</p>
                  <p className="text-xs text-slate-500">Completed {task.completedAt ? formatDistanceToNow(new Date(task.completedAt)) : 'recently'} ago</p>
                </div>
              ))}
            </div>
          </Card>
          <Card>
            <h2 className="mb-3 font-semibold">What I worked on recently</h2>
            <div className="space-y-2 text-sm">
              {activities.slice(0, 6).map((activity) => (
                <div key={activity.id} className="rounded-lg border p-3">
                  <p className="font-medium">{activity.details}</p>
                  <p className="text-xs text-slate-500">{formatDistanceToNow(new Date(activity.createdAt))} ago</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card>
          <h2 className="mb-3 font-semibold">Recent notes / updates</h2>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {notes.slice(0, 6).map((note) => (
              <article key={note.id} className="rounded-lg border p-3">
                <p className="font-medium">{note.title}</p>
                <p className="mt-1 line-clamp-3 text-xs text-slate-500 whitespace-pre-wrap">{note.content}</p>
              </article>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
